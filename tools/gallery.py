"""Build the screening room and its search metadata without executing film code."""
import argparse
from dataclasses import dataclass
from datetime import datetime, timezone
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = "https://sy-zygy.github.io/scoundrel-card-game/"
REPO = "https://github.com/sy-zygy/scoundrel-card-game"
START = "<!-- gallery:start -->"
END = "<!-- gallery:end -->"
META_START = "<!-- metadata:start -->"
META_END = "<!-- metadata:end -->"
TITLE = "Scoundrel Dungeon Card Game | Animated Adventures"
DESCRIPTION = (
    "Watch animated playthroughs of Scoundrel, the solo dungeon card game. "
    "Explore the 3D and pixel art editions in your browser or download them for free."
)
UTC_FORMAT = "%Y-%m-%dT%H:%M:%SZ"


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
    published_at: str
    style: str = ""
    seconds: int = 0

    @property
    def url(self):
        return PAGES + self.page

    @property
    def edition(self):
        minutes, seconds = divmod(self.seconds, 60)
        parts = []
        if minutes:
            parts.append(f"{minutes} min")
        if seconds:
            parts.append(f"{seconds} sec")
        return " · ".join(filter(None, (self.style, " ".join(parts))))


def edition_info(path):
    """Publication details stay separate from the downloadable film."""
    if path.is_symlink() or (path.exists() and not path.is_file()):
        raise ValueError(f"Expected a regular file at {path}")
    if not path.exists():
        return {}
    info = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(info, dict):
        raise ValueError(f"Expected an object in {path}")
    style, seconds = info.get("style", ""), info.get("durationSeconds", 0)
    if not isinstance(style, str) or type(seconds) is not int or seconds < 0:
        raise ValueError(f"Use text for style and whole seconds for durationSeconds in {path}")
    if "publishedAt" in info:
        stamp = info["publishedAt"]
        try:
            if datetime.strptime(stamp, UTC_FORMAT).strftime(UTC_FORMAT) != stamp:
                raise ValueError
        except (TypeError, ValueError):
            raise ValueError(f"Use YYYY-MM-DDTHH:MM:SSZ for publishedAt in {path}") from None
    return info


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


def films(root, updates):
    """Only a top-level HTML file or a project's own index.html is a film."""
    seen = set()
    now = datetime.now(timezone.utc).strftime(UTC_FORMAT)
    for entry in sorted((root / "adventures").iterdir()):
        if entry.is_symlink():
            raise ValueError(f"Use regular files and folders in adventures/: {entry}")
        if entry.is_dir():
            page = entry / "index.html"
            if not page.exists() and not page.is_symlink():
                continue
            slug = entry.name
            image = entry / "screenshot.png"
            details = entry / "gallery.json"
            source = f"{REPO}/tree/main/{entry.relative_to(root).as_posix()}"
        elif entry.suffix.lower() == ".html":
            page = entry
            slug = entry.stem
            image = entry.with_suffix(".png")
            details = entry.with_suffix(".gallery.json")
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
        info = edition_info(details)
        # Stage first publication with the indexes so --check never writes files.
        if "publishedAt" not in info:
            info["publishedAt"] = now
            updates[details.relative_to(root).as_posix()] = json.dumps(
                info, ensure_ascii=False, indent=2) + "\n"
        style = " ".join(info.get("style", "").split())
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
                   screenshot, " ".join(head.alt.split()), info["publishedAt"],
                   style, info.get("durationSeconds", 0))


def film_card(film):
    title = escape(film.title)
    parts = [f'<article class="film" id="film-{film.slug}">']
    if film.screenshot:
        parts.append(f'  <img class="still" src="{film.screenshot}" alt="{escape(film.alt)}"'
                     ' loading="lazy" decoding="async">')
    parts.append('  <div class="details">')
    parts.append(f'    <h3>{title}</h3>')
    if film.edition:
        parts.append(f'    <p class="edition">{escape(film.edition)}</p>')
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


def structured_data(catalog):
    items = []
    for position, film in enumerate(catalog, 1):
        movie = {
            "@type": "Movie", "name": film.title, "url": film.url,
            "datePublished": film.published_at,
            "genre": "Animation", "isAccessibleForFree": True,
        }
        if film.description:
            movie["description"] = film.description
        if film.screenshot:
            movie["image"] = PAGES + film.screenshot
        if film.seconds:
            minutes, seconds = divmod(film.seconds, 60)
            movie["duration"] = f"PT{minutes}M{seconds}S"
        items.append({"@type": "ListItem", "position": position, "item": movie})
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "url": PAGES, "name": TITLE, "description": DESCRIPTION,
        "author": {"@type": "Person", "name": "Sy Zygy"},
        "inLanguage": "en", "isAccessibleForFree": True,
        "mainEntity": {
            "@type": "ItemList", "name": "Scoundrel animated adventures",
            "numberOfItems": len(items), "itemListElement": items,
        },
    }


def metadata(catalog):
    # A literal closing script tag in a title must stay inside the JSON string.
    data = json.dumps(structured_data(catalog), ensure_ascii=False, indent=2).replace("<", "\\u003c")
    title, description = escape(TITLE), escape(DESCRIPTION)
    cover = next((film for film in catalog if film.screenshot), None)
    tags = [
        f"<title>{title}</title>",
        f'<meta name="description" content="{description}">',
        '<meta name="author" content="Sy Zygy">',
        '<meta name="robots" content="index, follow, max-image-preview:large">',
        f'<link rel="canonical" href="{PAGES}">',
        f'<link rel="alternate" type="text/plain" title="Scoundrel text catalog" href="{PAGES}llms.txt">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Scoundrel Dungeon Card Game">',
        f'<meta property="og:url" content="{PAGES}">',
        f'<meta property="og:title" content="{title}">',
        f'<meta property="og:description" content="{description}">',
        f'<meta name="twitter:title" content="{title}">',
        f'<meta name="twitter:description" content="{description}">',
    ]
    if cover:
        image, alt = PAGES + cover.screenshot, escape(cover.alt or cover.title)
        tags.extend([
            f'<meta property="og:image" content="{image}">',
            f'<meta property="og:image:alt" content="{alt}">',
            '<meta name="twitter:card" content="summary_large_image">',
            f'<meta name="twitter:image" content="{image}">',
            f'<meta name="twitter:image:alt" content="{alt}">',
        ])
    tags.append(f'<script type="application/ld+json">\n{data}\n</script>')
    return "\n".join(tags)


def sitemap(catalog):
    urls = [PAGES] + [film.url for film in catalog]
    return "\n".join([
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        *(f'  <url><loc>{escape(url)}</loc></url>' for url in urls),
        '</urlset>', '',
    ])


def text_catalog(catalog):
    """A readable, lightweight alternative to downloading the self-contained films."""
    lines = [
        "# Scoundrel Dungeon Card Game — Animated Adventures", "",
        "> Animated shorts by Sy Zygy based on real games of Scoundrel, a solo roguelike card game.",
        "", f"[Screening room]({PAGES})", "",
        "Watch in a browser or download a self-contained HTML file to play offline. "
        "No account or plugin is required to watch.", "", "## Films", "",
    ]
    for film in catalog:
        label = film.title.replace("[", "\\[").replace("]", "\\]")
        details = " · ".join(filter(None, (film.edition, film.description)))
        lines.append(f"- [{label}]({film.url})" + (f" — {details}" if details else ""))
        lines.append(f"  [Source]({film.source})")
    lines.extend([
        "", "## Game and project", "",
        f"- [How to play Scoundrel]({REPO}#how-to-play-scoundrel)",
        f"- [The Berserker’s Run, complete playthrough]({REPO}/blob/main/examples/berserkers-run.md)",
        f"- [Install the ChatGPT or Claude plugin]({REPO}#how-to-install-the-scoundrel-plugin)", "",
    ])
    return "\n".join(lines)


def replace_block(page, start, end, value):
    if page.count(start) != 1 or page.count(end) != 1 or page.index(start) > page.index(end):
        raise ValueError(f"Expected one pair of {start} and {end} in index.html")
    return page.split(start)[0] + start + "\n" + value + "\n" + end + page.split(end)[1]


def gallery(root):
    updates = {}
    # UTC timestamps sort chronologically. Keep discovery order for ties.
    catalog = sorted(films(root, updates), key=lambda film: film.published_at, reverse=True)
    cards = [film_card(film) for film in catalog]
    if not cards:
        cards.append('<div class="empty"><span aria-hidden="true">♠</span><div>'
                     '<h3>No adventures released yet</h3>'
                     '<p>Until the first screening, the dungeon is yours to explore.</p>'
                     '</div></div>')
    home = (root / "index.html").read_text(encoding="utf-8")
    home = replace_block(home, META_START, META_END, metadata(catalog))
    home = replace_block(home, START, END, "\n".join(cards))
    return {**updates, "index.html": home, "sitemap.xml": sitemap(catalog),
            "llms.txt": text_catalog(catalog)}


def render(root, check=False):
    changes = {}
    for name, updated in gallery(root).items():
        path = root / name
        if not path.exists() or path.read_text(encoding="utf-8") != updated:
            changes[path] = updated
    if check and changes:
        stale = ", ".join(str(path.relative_to(root)) for path in changes)
        raise SystemExit(f"Outdated {stale}. Run python3 tools/gallery.py")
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
