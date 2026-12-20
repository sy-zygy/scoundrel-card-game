"""Build direct links to standalone films without running any film code."""
import argparse
from html import escape
from html.parser import HTMLParser
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = "https://sy-zygy.github.io/scoundrel-card-game/"
START = "<!-- gallery:start -->"
END = "<!-- gallery:end -->"


class FilmHead(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.title = ""
        self.description = ""
        self.done = False

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            meta = dict(attrs)
            if (meta.get("name") or "").lower() == "description":
                self.description = meta.get("content") or ""
        elif tag == "body":
            self.done = True

    def handle_data(self, data):
        if self.in_title and not self.done:
            self.title += data

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "head":
            self.done = True


def films(root):
    for page in sorted((root / "adventures").iterdir()):
        if page.suffix.lower() != ".html":
            continue
        if (page.is_symlink() or not page.is_file() or
                not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*\.html", page.name)):
            raise ValueError(f"Use a standalone file named like midnight-run.html: {page}")
        head = FilmHead()
        with page.open(encoding="utf-8-sig") as source:
            while not head.done:
                chunk = source.read(8192)
                if not chunk:
                    break
                head.feed(chunk)
        title = " ".join(head.title.split())
        if not title:
            raise ValueError(f"Add a <title> to {page}")
        yield page.relative_to(root).as_posix(), escape(title, quote=False), escape(
            " ".join(head.description.split()), quote=False)


def gallery(root):
    links, cards = [], []
    for path, title, description in films(root):
        links.append(f'<a href="{PAGES}{path}"><strong>Watch · {title}</strong></a>')
        summary = f'<span class="summary">{description}</span>' if description else ""
        cards.append(f'<a class="film" href="{path}"><span><strong>{title}</strong>'
                     f'{summary}</span><span class="watch">Watch ▶</span></a>')
    if not links:
        links.append("The first short hasn’t been released yet.")
        cards.append('<div class="empty"><span aria-hidden="true">♠</span><div>'
                     '<h3>No adventures released yet</h3>'
                     '<p>Until the first screening, the dungeon is yours to explore.</p>'
                     '</div></div>')
    return {"README.md": "\n\n".join(links), "index.html": "\n".join(cards)}


def render(root, check=False):
    changes = {}
    for name, listing in gallery(root).items():
        path = root / name
        current = path.read_text(encoding="utf-8")
        if current.count(START) != 1 or current.count(END) != 1 or current.index(START) > current.index(END):
            raise ValueError(f"Expected one pair of gallery markers in {name}")
        updated = current.split(START)[0] + START + "\n" + listing + "\n" + END + current.split(END)[1]
        if current != updated:
            changes[path] = updated
    if check and changes:
        raise SystemExit("Outdated gallery. Run python3 tools/gallery.py")
    for path, updated in changes.items():
        path.write_text(updated, encoding="utf-8")
        print("Updated", path.relative_to(root))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if the published links are stale.")
    render(ROOT, parser.parse_args().check)
