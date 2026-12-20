"""Check the watch links using disposable HTML, never a real film."""
from base64 import b64decode
from contextlib import redirect_stderr
from io import StringIO
from pathlib import Path
import json
import re
import xml.etree.ElementTree as ET
import sys
from tempfile import TemporaryDirectory
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import gallery  # noqa: E402


# A one-pixel PNG for checking file discovery, without image dependencies.
PNG = b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk"
                "+A8AAQUBAScY42YAAAAASUVORK5CYII=")


class GalleryTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.folder = self.root / "adventures"
        self.folder.mkdir()
        self.readme = self.root / "README.md"
        self.home = self.root / "index.html"
        self.readme.write_text("Permanent screening room link.\n", encoding="utf-8")
        self.home.write_text(
            f"header\n{gallery.META_START}\n{gallery.META_END}\n"
            f"{gallery.START}\n{gallery.END}\nfooter\n", encoding="utf-8")

    def data(self):
        html = self.home.read_text(encoding="utf-8")
        raw = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        return json.loads(raw.group(1))

    def urls(self):
        tree = ET.parse(self.root / "sitemap.xml")
        return [el.text for el in tree.findall(".//{*}loc")]

    def test_empty_add_watch_remove(self):
        gallery.render(self.root)
        self.assertNotIn('class="watch"', self.home.read_text(encoding="utf-8"))
        self.assertEqual(self.urls(), [gallery.PAGES])
        self.assertEqual(self.data()["mainEntity"]["numberOfItems"], 0)
        story = self.folder / "night.html"
        story.write_text('<head><title>Night &amp; Day</title>'
                         '<meta name="description" content="&lt;strong&gt;Stars">'
                         '</head><body><title>Ignore</title></body>', encoding="utf-8")
        with self.assertRaises(SystemExit):
            gallery.render(self.root, check=True)
        gallery.render(self.root)
        gallery.render(self.root, check=True)
        main = self.readme.read_text(encoding="utf-8")
        page = self.home.read_text(encoding="utf-8")
        self.assertEqual(main, "Permanent screening room link.\n")
        self.assertIn(gallery.PAGES + "adventures/night.html", self.urls())
        self.assertIn('href="adventures/night.html"', page)
        self.assertIn("Night &amp; Day", page)
        self.assertIn("&lt;strong&gt;Stars", page)
        self.assertNotIn("Ignore", page)
        self.assertTrue(page.startswith("header\n") and page.endswith("footer\n"))
        story.unlink()
        gallery.render(self.root)
        for name in ("README.md", "index.html", "llms.txt", "sitemap.xml"):
            self.assertNotIn("night.html", (self.root / name).read_text(encoding="utf-8"))

    def test_title_and_filename(self):
        for name in ("bad name.html", "no-title.html"):
            story = self.folder / name
            story.write_text("<body>no title</body>", encoding="utf-8")
            with self.assertRaises(ValueError):
                gallery.render(self.root)
            story.unlink()

    def project(self, slug="night-run"):
        folder = self.folder / slug
        folder.mkdir()
        (folder / "index.html").write_text(
            '<head><title>Night &amp; Day</title>'
            '<meta name="description" content="A leap at dawn.">'
            '<meta name="screenshot-alt" content="A knight &quot;jumps&quot; over a rat.">'
            '</head><body>Story</body>', encoding="utf-8")
        (folder / "screenshot.png").write_bytes(PNG)
        return folder

    def test_folder_links_and_screenshot(self):
        self.project()
        gallery.render(self.root)
        gallery.render(self.root, check=True)
        page = self.home.read_text(encoding="utf-8")
        main = self.readme.read_text(encoding="utf-8")
        slug = "adventures/night-run"
        path = slug + "/index.html"
        self.assertEqual(main, "Permanent screening room link.\n")
        self.assertIn(gallery.PAGES + path, self.urls())
        self.assertIn(f'src="{slug}/screenshot.png"', page)
        self.assertIn('alt="A knight &quot;jumps&quot; over a rat."', page)
        self.assertIn('A leap at dawn.', page)
        self.assertIn(f'class="watch" href="{path}"', page)
        self.assertIn(f'href="{path}" download="night-run.html"', page)
        self.assertIn(f'href="{gallery.REPO}/tree/main/{slug}"', page)
        self.assertIn('Night &amp; Day', page)
        catalog = (self.root / "llms.txt").read_text(encoding="utf-8")
        self.assertIn(f"[Night & Day]({gallery.PAGES}{path})", catalog)
        self.assertIn(f"{gallery.REPO}/tree/main/{slug}", catalog)

    def test_newest_release_first_across_gallery_and_indexes(self):
        older = self.project("arena")
        newer = self.project("pixel-art")
        for folder, stamp in [(older, "2026-12-20T17:26:16Z"), (newer, "2026-12-20T17:28:29Z")]:
            (folder / "gallery.json").write_text(json.dumps({"publishedAt": stamp}))
        gallery.render(self.root)
        (older / "index.html").write_text("<title>Edited</title>")
        gallery.render(self.root)
        paths = [f"adventures/{name}/index.html" for name in ("pixel-art", "arena")]
        urls = [gallery.PAGES + path for path in paths]
        html = self.home.read_text()
        self.assertEqual(re.findall(r'class="watch" href="([^"]+)"', html), paths)
        self.assertIn(f'property="og:image" content="{gallery.PAGES}adventures/pixel-art/screenshot.png"', html)
        items = self.data()["mainEntity"]["itemListElement"]
        self.assertEqual([x["item"]["url"] for x in items], urls)
        self.assertEqual(items[0]["item"]["datePublished"], "2026-12-20T17:28:29Z")
        self.assertEqual(self.urls(), [gallery.PAGES] + urls)
        catalog = (self.root / "llms.txt").read_text()
        self.assertLess(catalog.index(urls[0]), catalog.index(urls[1]))

    def test_first_build_records_release_once_and_check_is_read_only(self):
        info = self.project() / "gallery.json"
        original = '{"style":"Pixel art","durationSeconds":42,"credit":"Artist"}'
        info.write_text(original)
        (self.folder / "legacy.html").write_text("<title>Legacy</title>")
        legacy = self.folder / "legacy.gallery.json"
        with self.assertRaisesRegex(SystemExit, "night-run/gallery.json"):
            gallery.render(self.root, check=True)
        self.assertEqual(info.read_text(), original)
        self.assertFalse(legacy.exists())
        gallery.render(self.root)
        saved = json.loads(info.read_text())
        stamp = saved.pop("publishedAt")
        self.assertEqual(saved, json.loads(original))
        self.assertEqual(json.loads(legacy.read_text())["publishedAt"], stamp)
        self.assertEqual(self.data()["mainEntity"]["itemListElement"][0]["item"]["name"], "Legacy")
        gallery.render(self.root, check=True)
        # A new release appears above older entries even if its name sorts last.
        for path in (info, legacy):
            path.write_text('{"publishedAt":"2001-01-01T00:00:00Z"}')
        self.project("zebra")
        gallery.render(self.root)
        self.assertTrue(self.urls()[1].endswith("zebra/index.html"))
        self.assertEqual(json.loads(info.read_text())["publishedAt"], "2001-01-01T00:00:00Z")

    def test_bad_publication_time_does_not_write_partial_output(self):
        unstamped = self.project("a") / "gallery.json"
        info = self.project("b") / "gallery.json"
        for invalid in (None, 123, "yesterday", "2026-02-30T12:00:00Z", "2026-1-1T01:00:00Z"):
            info.write_text(json.dumps({"publishedAt": invalid}))
            with self.assertRaisesRegex(ValueError, "publishedAt"):
                gallery.render(self.root)
            self.assertFalse(unstamped.exists())

    def test_legacy_and_projects_ignore_source_and_drafts(self):
        film = self.project()
        for path in [film / "src", film / "assets", self.folder / "draft" / "src"]:
            path.mkdir(parents=True)
            (path / "index.html").write_text("<title>Private draft</title>", encoding="utf-8")
        (film / "preview.html").write_text("<title>Unused</title>", encoding="utf-8")
        (self.folder / "dusk.html").write_text("<title>Dusk</title>", encoding="utf-8")
        (self.folder / "dusk.png").write_bytes(PNG)
        page = gallery.gallery(self.root)["index.html"]
        self.assertEqual(page.count('<article '), 2)
        self.assertNotIn('Private draft', page)
        self.assertNotIn('Unused', page)
        self.assertIn('src="adventures/dusk.png"', page)
        self.assertIn(f'{gallery.REPO}/blob/main/adventures/dusk.html', page)
        self.assertIn('href="adventures/dusk.html"', page)

    def test_screenshot_added_after_publication(self):
        image = self.project() / "screenshot.png"
        image.unlink()
        warning = StringIO()
        with redirect_stderr(warning):
            gallery.render(self.root)
        self.assertIn("screenshot.png", warning.getvalue())
        before = self.home.read_text(encoding="utf-8")
        self.assertNotIn("<img", before)
        self.assertNotIn("og:image", before)
        self.assertIn('class="watch"', before)
        image.write_bytes(PNG)
        with self.assertRaises(SystemExit):
            gallery.render(self.root, check=True)
        gallery.render(self.root)
        self.assertIn('night-run/screenshot.png', self.home.read_text(encoding="utf-8"))

    def test_reject_mistyped_screenshot_and_duplicate_layout(self):
        film = self.project()
        (film / "screenshot.png").write_bytes(b"not a PNG")
        with self.assertRaisesRegex(ValueError, "PNG"):
            gallery.render(self.root)
        (film / "screenshot.png").write_bytes(PNG)
        (self.folder / "night-run.html").write_text("<title>Copy</title>", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "Duplicate adventure"):
            gallery.render(self.root)

    def test_reject_bad_folder_and_symlink(self):
        film = self.project("Bad Name")
        with self.assertRaises(ValueError):
            gallery.render(self.root)
        film = film.rename(self.folder / "fixed")
        image = film / "screenshot.png"
        image.unlink()
        image.symlink_to(self.readme)
        with self.assertRaisesRegex(ValueError, "regular PNG"):
            gallery.render(self.root)

    def test_metadata_matches_list_and_sitemap(self):
        folder = self.project()
        info = folder / "gallery.json"
        info.write_text('{"style":"Pixel art","durationSeconds":153}', encoding="utf-8")
        (self.folder / "dawn.html").write_text("<title>Dawn</title>", encoding="utf-8")
        gallery.render(self.root)
        data = self.data()
        self.assertEqual(data["@type"], "CollectionPage")
        self.assertEqual(data["url"], gallery.PAGES)
        listings = data["mainEntity"]
        self.assertEqual(listings["numberOfItems"], 2)
        first, second = listings["itemListElement"]
        self.assertEqual([first["position"], second["position"]], [1, 2])
        movie = second["item"]
        self.assertEqual(movie["name"], "Night & Day")
        self.assertEqual(movie["duration"], "PT2M33S")
        self.assertEqual(movie["image"], gallery.PAGES + "adventures/night-run/screenshot.png")
        self.assertEqual(self.urls(), [gallery.PAGES, first["item"]["url"], movie["url"]])
        home = self.home.read_text(encoding="utf-8")
        self.assertIn(f'rel="canonical" href="{gallery.PAGES}"', home)
        self.assertIn(f'property="og:image" content="{movie["image"]}"', home)
        self.assertIn("Pixel art · 2 min 33 sec", home)
        self.assertIn("Pixel art · 2 min 33 sec", (self.root / "llms.txt").read_text())
        self.assertNotIn("image", first["item"])
        info.write_text('{"durationSeconds":-1}', encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "durationSeconds"):
            gallery.render(self.root)

    def test_script_like_metadata_stays_text(self):
        page = self.project() / "index.html"
        page.write_text("<title>&lt;/script&gt;&lt;script&gt;Test&lt;/script&gt;</title>",
                        encoding="utf-8")
        gallery.render(self.root)
        html = self.home.read_text(encoding="utf-8")
        self.assertEqual(html.count("</script>"), 1)
        item = self.data()["mainEntity"]["itemListElement"][0]["item"]
        self.assertEqual(item["name"], "</script><script>Test</script>")

    def test_missing_or_stale_indexes_are_detected_without_writing(self):
        self.project()
        self.readme.unlink()
        gallery.render(self.root)
        self.assertFalse(self.readme.exists())
        for name in ("sitemap.xml", "llms.txt"):
            path = self.root / name
            path.unlink()
            with self.assertRaisesRegex(SystemExit, name):
                gallery.render(self.root, check=True)
            self.assertFalse(path.exists())
            gallery.render(self.root)
            path.write_text("stale", encoding="utf-8")
            with self.assertRaisesRegex(SystemExit, name):
                gallery.render(self.root, check=True)
            self.assertEqual(path.read_text(), "stale")
            gallery.render(self.root)
        self.assertFalse(self.readme.exists())
