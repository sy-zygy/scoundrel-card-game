"""Build the Claude upload from an explicit file list. No dependencies."""
from json import loads
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import re

ROOT = Path(__file__).resolve().parents[1]
NAME = "scoundrel"
PLUGIN = ROOT / "plugins" / "anthropic" / NAME
MARKETPLACE = ROOT / ".claude-plugin" / "marketplace.json"
MANIFEST = ".claude-plugin/plugin.json"
SKILL = "skills/play"
FILES = (MANIFEST, "README.md", "LICENSE", f"{SKILL}/SKILL.md", f"{SKILL}/scripts/table.py", "assets/icon.png")


def check(ok, message):
    if not ok:
        raise ValueError(message)


def validate(files):
    check(set(files) == set(FILES), "Expected one manifest, README, license, skill and icon")
    manifest = loads(files[MANIFEST])
    check(manifest["name"] == NAME, "Plugin name mismatch")
    check(re.fullmatch(r"(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)", manifest["version"]),
          "Expected a numeric major.minor.patch version")
    check(manifest["license"] == "MIT" and files["LICENSE"] == (ROOT / "LICENSE").read_bytes(), "License mismatch")
    check(manifest["icon"] == "./assets/icon.png", "Missing icon")
    check(len(files["README.md"].decode().split()) >= 40, "The README is the listing text. Expand it.")
    head = re.match(r"---\nname: (.+)\ndescription: (.+)\n---\n", files[f"{SKILL}/SKILL.md"].decode())
    # Claude reads allowed-tools as a request for extra access and asks before opening the skill.
    check(head, "Expected only a name and description in the skill metadata")
    check(head[1] == Path(SKILL).name, "The skill name must match its folder")
    check(len(head[2]) <= 1024, "The skill description must be at most 1024 characters")
    compile(files[f"{SKILL}/scripts/table.py"], "table.py", "exec")
    return manifest["version"]


def main():
    entry, = loads(MARKETPLACE.read_text(encoding="utf-8"))["plugins"]
    check(entry["name"] == NAME and (ROOT / entry["source"]).resolve() == PLUGIN, "Marketplace mismatch")
    files = {}
    for name in FILES:
        path = PLUGIN / name
        check(path.is_file() and path.resolve() == path, f"Missing file or symlink at {name}")
        files[name] = path.read_bytes()
    version = validate(files)
    out = ROOT / "dist" / f"scoundrel-claude-{version}.zip"
    out.parent.mkdir(exist_ok=True)
    with ZipFile(out, "w") as archive:
        for name in FILES:
            entry = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(out) as archive:
        check(archive.namelist() == list(FILES) and archive.testzip() is None, "Archive integrity error")
        check({k: archive.read(k) for k in FILES} == files, "Source mismatch")
    print(out.relative_to(ROOT))


if __name__ == "__main__":
    main()
