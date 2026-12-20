"""Assemble the single-file edition with the Python standard library."""
from base64 import b64encode
import json
from pathlib import Path

from direction import setup
from timeline import make


SRC = Path(__file__).resolve().parent
ASSETS = SRC.parent / "assets"
SCRIPTS = (
    "pixels", "arena", "creatures", "hero", "hud", "film", "props",
    "cast", "rooms", "boards", "effects", "interludes", "movie", "player",
)


def embed(path):
    return b64encode(path.read_bytes()).decode("ascii")


def build():
    footwork = (SRC / "footwork.json").read_text(encoding="utf-8")
    production = json.dumps(setup(make()), ensure_ascii=False, separators=(",", ":"))
    scripts = "\n".join((SRC / f"{name}.js").read_text(encoding="utf-8") for name in SCRIPTS)
    js = (
        f"const footwork = {footwork};\n"
        f"const production={production};const duration=production.duration;\n"
        f"{scripts}"
    )
    html = (SRC / "player.html").read_text(encoding="utf-8")
    fonts = ASSETS / "fonts"
    html = html.replace("/* JS_DATA */", js)
    html = html.replace("CINZEL_LICENSE", (fonts / "Cinzel-LICENSE.txt").read_text(encoding="utf-8"))
    html = html.replace("FONT_DATA", embed(fonts / "cinzel.woff2"))
    html = html.replace("AUDIO_DATA", embed(ASSETS / "audio/movie.mp3"))
    output = SRC.parent / "index.html"
    output.write_bytes(html.encode("utf-8"))
    print(f"Built {output.name} ({output.stat().st_size:,} bytes)")


if __name__ == "__main__":
    build()
