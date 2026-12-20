"""Check the watch links using disposable HTML, never a real film."""
from base64 import b64decode
from contextlib import redirect_stderr
from io import StringIO
from pathlib import Path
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
        for page in self.readme, self.home:
            page.write_text(f"header\n{gallery.START}\n{gallery.END}\nfooter\n", encoding="utf-8")

    def test_empty_add_watch_remove(self):
        gallery.render(self.root)
        self.assertNotIn("Watch", self.home.read_text(encoding="utf-8"))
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
        self.assertIn(gallery.PAGES + "adventures/night.html", main)
        self.assertIn('href="adventures/night.html"', page)
        self.assertIn("Night &amp; Day", page)
        self.assertIn("&lt;strong&gt;Stars", page)
        self.assertNotIn("Ignore", main)
        self.assertTrue(main.startswith("header\n") and main.endswith("footer\n"))
        story.unlink()
        gallery.render(self.root)
        self.assertNotIn("night.html", self.readme.read_text(encoding="utf-8"))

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
        self.assertIn(f'href="{gallery.PAGES}{path}"', main)
        self.assertIn(f'src="{slug}/screenshot.png"', page)
        self.assertIn('alt="A knight &quot;jumps&quot; over a rat."', page)
        self.assertIn('A leap at dawn.', page)
        self.assertIn(f'class="watch" href="{path}"', page)
        self.assertIn(f'href="{path}" download="night-run.html"', page)
        for listing in page, main:
            self.assertIn(f'href="{gallery.REPO}/tree/main/{slug}"', listing)
            self.assertIn('Night &amp; Day', listing)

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
