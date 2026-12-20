"""Build the directory upload from an explicit file list. No dependencies."""
from json import dumps, loads
from pathlib import Path
from struct import unpack
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import re

ROOT = Path(__file__).resolve().parents[1]
NAME = "scoundrel-narrator"
PLUGIN = ROOT / "plugins" / "openai" / NAME
SKILL = f"skills/{NAME}"
CODEX = ".codex-plugin/plugin.json"
SOURCE_FILES = ("plugin.json", f"{SKILL}/SKILL.md", f"{SKILL}/agents/openai.yaml",
                f"{SKILL}/scripts/table.py", "assets/icon.png")
FILES = (CODEX, *SOURCE_FILES)


def check(ok, message):
    if not ok:
        raise ValueError(message)


def codex_manifest(portable):
    """Derive the Codex form without maintaining two copies of the listing."""
    codex = {k: v for k, v in portable.items() if k not in ("$schema", "extensions")}
    extensions = dict(portable["extensions"])
    settings = dict(extensions["com.openai"])
    codex["interface"] = settings.pop("interface")
    codex["skills"] = "./skills"
    extensions["com.openai"] = settings
    codex["extensions"] = extensions
    return codex


def validate(files):
    check(set(files) == set(FILES), "Expected both manifests and exactly one packaged skill")
    manifest = loads(files["plugin.json"])
    check(manifest["name"] == NAME, "Plugin name mismatch")
    check(manifest["$schema"] == "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
          "Wrong schema")
    check(re.fullmatch(r"(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)", manifest["version"]),
          "Expected a numeric major.minor.patch version")
    settings = manifest["extensions"]["com.openai"]
    check("apps" not in manifest and "apps" not in settings, "Unexpected app binding")
    codex = loads(files[CODEX])
    check(codex == codex_manifest(manifest), "The two plugin manifests disagree")
    check(codex["skills"] == "./skills" and f"{SKILL}/SKILL.md" in files, "Skill path mismatch")
    ui = settings["interface"]
    for field, limit in (("displayName", 30), ("shortDescription", 30), ("longDescription", 4000)):
        check(ui[field].strip() and len(ui[field]) <= limit, "Invalid " + field)
    check(ui["category"] == "Entertainment", "Check the category")
    starters = ui["defaultPrompt"]
    check(isinstance(starters, list) and 1 <= len(starters) <= 3, "Expect 1–3 starters")
    check(len(set(" ".join(p.split()) for p in starters)) == len(starters), "Repeated starter")
    check(all(p.strip() and len(p) <= 128 and "\n" not in p and "@" not in p for p in starters),
          "Invalid starter")
    for key in ("composerIcon", "logo"):
        check(ui[key] == "./assets/icon.png", "Missing icon")
    icon = files["assets/icon.png"]
    check(len(icon) >= 24 and icon[:8] == b"\x89PNG\r\n\x1a\n", "Expected a PNG icon")
    check(len(icon) <= 1024**2, "The plugin icon must be at most 1 MiB")
    width, height = unpack(">II", icon[16:24])
    check(256 <= width == height <= 1024, "The plugin icon must be square, 256 to 1024 pixels per side")
    instructions = files[f"{SKILL}/SKILL.md"].decode()
    check(instructions.startswith(f"---\nname: {NAME}\ndescription: ") and "\n---\n" in instructions,
          "Check skill metadata")
    check(f"${NAME}" in files[f"{SKILL}/agents/openai.yaml"].decode(), "Missing prompt mention")
    compile(files[f"{SKILL}/scripts/table.py"], "table.py", "exec")
    return manifest["version"]


def main():
    files = {}
    for name in SOURCE_FILES:
        path = PLUGIN / name
        check(path.is_file() and path.resolve() == path, f"Missing file or symlink at {name}")
        files[name] = path.read_bytes()
    codex = codex_manifest(loads(files["plugin.json"]))
    files[CODEX] = (dumps(codex, indent=2, ensure_ascii=False) + "\n").encode("utf-8")
    version = validate(files)
    out = ROOT / "dist" / f"scoundrel-upload-{version}.zip"
    out.parent.mkdir(exist_ok=True)
    with ZipFile(out, "w") as archive:
        directories = set()
        for name in FILES:
            for parent in reversed(Path(name).parents):
                if parent == Path(".") or parent in directories:
                    continue
                folder = ZipInfo(parent.as_posix() + "/", (2026, 1, 1, 0, 0, 0))
                folder.create_system = 3
                folder.external_attr = (0o040755 << 16) | 0x10
                archive.writestr(folder, b"")
                directories.add(parent)
            entry = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(out) as archive:
        check([entry.filename for entry in archive.infolist() if not entry.is_dir()] == list(FILES),
              "Unexpected contents")
        check(archive.testzip() is None, "Archive integrity error")
        packed = {k: archive.read(k) for k in FILES}
        check(packed == files, "Source mismatch")
        validate(packed)
    print(out.relative_to(ROOT))


if __name__ == "__main__":
    main()
