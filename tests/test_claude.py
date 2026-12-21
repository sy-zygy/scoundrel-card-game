"""Offline checks for the Claude package. The shared engine is covered by test_table.py."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import package_claude as package  # noqa: E402

HELPER = package.PLUGIN / package.SKILL / "scripts/table.py"
OPENAI = ROOT / "plugins/openai/scoundrel-narrator/skills/scoundrel-narrator"


class ClaudeTests(unittest.TestCase):
    def test_both_platforms_share_one_engine(self):
        """Packages must be self-contained, so the engine is copied."""
        self.assertEqual(HELPER.read_bytes(), (OPENAI / "scripts/table.py").read_bytes(),
                         "Copy the engine change to the other platform.")

    def test_both_platforms_share_one_rulebook(self):
        def rules(skill):
            text = skill.read_text(encoding="utf-8")
            return text[text.index("## Referee the cards"):text.index("## Make the dungeon feel alive")]
        self.assertEqual(rules(package.PLUGIN / package.SKILL / "SKILL.md"), rules(OPENAI / "SKILL.md"))

    def test_package_is_valid_and_names_no_other_platform(self):
        files = {name: (package.PLUGIN / name).read_bytes() for name in package.FILES}
        package.validate(files)
        shipped = {p.relative_to(package.PLUGIN).as_posix() for p in package.PLUGIN.rglob("*")
                   if p.is_file() and "__pycache__" not in p.parts}
        self.assertEqual(shipped, set(package.FILES), "A marketplace install ships the whole folder.")
        for name, data in files.items():
            if not name.endswith(".png"):
                for word in ("chatgpt", "openai", "codex"):
                    self.assertNotIn(word, data.decode("utf-8").lower(), name)


if __name__ == "__main__":
    unittest.main()
