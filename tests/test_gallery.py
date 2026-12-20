"""Check the watch links using disposable HTML, never a real film."""
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import gallery  # noqa: E402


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
