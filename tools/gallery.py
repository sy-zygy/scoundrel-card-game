"""Build the screening room and README without executing any film code."""
import argparse
from dataclasses import dataclass
from html import escape
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = "https://sy-zygy.github.io/scoundrel-card-game/"
REPO = "https://github.com/sy-zygy/scoundrel-card-game"
START = "<!-- gallery:start -->"
END = "<!-- gallery:end -->"


class FilmHead(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.title = ""
        self.description = ""
        self.alt = ""
        self.done = False

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            meta = dict(attrs)
            name = (meta.get("name") or "").lower()
            if name == "description":
                self.description = meta.get("content") or ""
            elif name == "screenshot-alt":
                self.alt = meta.get("content") or ""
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


@dataclass(frozen=True)
class Film:
    slug: str
    page: str
    source: str
    title: str
    description: str
    screenshot: str
    alt: str


def film_head(page):
    head = FilmHead()
    with page.open(encoding="utf-8-sig") as source:
        while not head.done:
            chunk = source.read(8192)
            if not chunk:
                break
            head.feed(chunk)
    if not head.title.strip():
        raise ValueError(f"Add a <title> to {page}")
    return head


def films(root):
    """Only a top-level HTML file or a project's own index.html is a film."""
    seen = set()
    for entry in sorted((root / "adventures").iterdir()):
        if entry.is_symlink():
            raise ValueError(f"Use regular files and folders in adventures/: {entry}")
        if entry.is_dir():
            page = entry / "index.html"
            if not page.exists() and not page.is_symlink():
                continue
            slug = entry.name
            image = entry / "screenshot.png"
            source = f"{REPO}/tree/main/{entry.relative_to(root).as_posix()}"
        elif entry.suffix.lower() == ".html":
            page = entry
            slug = entry.stem
            image = entry.with_suffix(".png")
            source = f"{REPO}/blob/main/{entry.relative_to(root).as_posix()}"
        else:
            continue
        if (not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug)
                or page.suffix != ".html" or page.is_symlink() or not page.is_file()):
            raise ValueError(f"Use a path like midnight-run/index.html or midnight-run.html: {page}")
        if slug in seen:
            raise ValueError(f"Duplicate adventure '{slug}'. Keep one published HTML entry per name.")
        seen.add(slug)
        head = film_head(page)
        screenshot = ""
        if image.is_symlink() or (image.exists() and not image.is_file()):
            raise ValueError(f"Expected a regular PNG file at {image}")
        if image.is_file():
            with image.open("rb") as png:
                if png.read(16) != b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR":
                    raise ValueError(f"Export a PNG screenshot at {image}")
            screenshot = image.relative_to(root).as_posix()
        elif entry.is_dir():
            print(f"No screenshot for {slug}. Add {image.relative_to(root)} for a preview.", file=sys.stderr)
        yield Film(slug, page.relative_to(root).as_posix(), source,
                   " ".join(head.title.split()), " ".join(head.description.split()),
                   screenshot, " ".join(head.alt.split()))


def film_card(film):
    title = escape(film.title)
    parts = [f'<article class="film" id="film-{film.slug}">']
    if film.screenshot:
        parts.append(f'  <img class="still" src="{film.screenshot}" alt="{escape(film.alt)}"'
                     ' loading="lazy" decoding="async">')
    parts.append('  <div class="details">')
    parts.append(f'    <h3>{title}</h3>')
    if film.description:
        parts.append(f'    <p class="summary">{escape(film.description)}</p>')
    parts.extend([
        '    <div class="actions">',
        f'      <a class="watch" href="{film.page}" aria-label="Watch {title}">'
        '<span aria-hidden="true">▶</span> Watch</a>',
        f'      <a href="{film.page}" download="{film.slug}.html" '
        f'aria-label="Download HTML for {title}">Download HTML</a>',
        f'      <a href="{film.source}" aria-label="View source for {title}">View source</a>',
        '    </div>',
        '  </div>',
        '</article>',
    ])
    return "\n".join(parts)


def gallery(root):
    links, cards = [], []
    for film in films(root):
        links.append(f'<a href="{PAGES}{film.page}"><strong>Watch · {escape(film.title)}</strong></a>'
                     f' · <a href="{film.source}">View source</a>')
        cards.append(film_card(film))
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
    parser.add_argument("--check", action="store_true", help="Fail if the published gallery is stale.")
    args = parser.parse_args()
    try:
        render(ROOT, args.check)
    except ValueError as error:
        parser.error(str(error))
