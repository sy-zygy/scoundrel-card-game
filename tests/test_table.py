"""Offline regression tests. Each case gets its own temporary save directory."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "plugins/openai/scoundrel-narrator/skills/scoundrel-narrator"
sys.path.insert(0, str(SKILL / "scripts"))
import table  # noqa: E402


class TableTests(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.work = work.name
        temporary = patch.object(tempfile, "tempdir", self.work)
        temporary.start()
        self.addCleanup(temporary.stop)
        self.t = table.run("new", "physical")

    def act(self, words, *, stop=False):
        self.t = table.run(self.t["token"], *words.split())
        self.assertEqual("stopped" in self.t, stop, words + " " + self.t.get("stopped", ""))
        return self.t

    def reject(self, words):
        before = self.act("show")
        self.act(words, stop=True)
        self.assertEqual(before, self.act("show"))

    def test_pack(self):
        self.assertEqual(len(table.PACK), 44)
        self.assertEqual(len(set(table.PACK)), 44)
        self.assertEqual(sum(map(table.monster, table.PACK)), 26)
        self.assertEqual(sum(table.value(c) for c in table.PACK if table.monster(c)), 208)
        self.assertEqual([table.value(c) for c in ("JS", "QC", "KS", "AC")], [11, 12, 13, 14])

    def test_meter_at_every_step(self):
        bars = []
        for n in range(45):
            data = table.progress(n)
            line = data["progress"]
            self.assertEqual((data["percent"], data["remaining"]), (round(n * 100 / 44), 44 - n))
            self.assertIn(f'{data["percent"]}%', line)
            self.assertIn(f"{44 - n} card" + (" left" if n == 43 else "s left"), line)
            bars.append(line.split("`")[1])
        self.assertTrue(all(len(bar) == 10 for bar in bars))
        self.assertEqual(len(set(bars)), 45)
        self.assertEqual((bars[0], bars[22], bars[44]), ("░"*10, "█"*5+"░"*5, "█"*10))

    def test_progress_counts_only_resolved_cards(self):
        for t in (self.t, self.act("deal 5D JS"), self.act("deal JC 7H")):
            self.assertEqual((t["percent"], t["remaining"]), (0, 44))
            self.assertIn(t["progress"], t["board"])
        t = self.act("play 5D B:JS B:JC", stop=True)
        self.assertEqual((t["percent"], t["remaining"]), (5, 42))
        self.reject("flee")
        t = self.act("play 7H")
        self.assertEqual((t["percent"], t["remaining"], t["need"]), (7, 41, 3))
        for cmd in ("deal 3D AS 5C", "show", "flee", "undo", "undo"):
            self.assertEqual(self.act(cmd)["progress"], t["progress"])
        self.assertEqual(self.act("undo")["remaining"], 42)

    def test_named_row_and_carry(self):
        self.assertEqual(set(table.NAMES), set(table.PACK))
        self.assertEqual(self.t["names"], {})
        self.assertEqual(self.t["board"].splitlines()[-2], "| — | — | — | — |")
        self.act("deal 2S 5D KS 4H")
        token = self.t["token"]
        t = table.run(token, "name", "2S=Rat", "5D=Sabre", "KS=Ash King", "4H=Rose Tonic")
        self.assertEqual(t["token"], token)
        self.assertEqual(t["board"].splitlines()[-4:], [
            "| 2♠ | 5♦ | K♠ | 4♥ |", "| :---: | :---: | :---: | :---: |",
            "| Rat | Sabre | Ash King | Rose Tonic |", "| Hit 2 | Blade 5 | Hit 13 | +4 HP |"])
        self.assertEqual(self.act("show"), t)
        self.act("play 5D B:KS 4H")
        self.assertEqual(self.t["board"].splitlines()[-2], "| Rat | — | — | — |")
        self.assertEqual(self.t["names"], {"2S": "Rat"})
        self.act("deal 3C 7S 8H")
        self.assertEqual(self.t["names"]["2S"], "Rat")
        self.act("undo")
        self.act("undo")
        self.assertEqual(self.t["names"], {"2S": "Rat", "4H": "Rose Tonic"})

    def test_equipped_label_follows_custom_names_swaps_and_undo(self):
        self.act("deal 5D 10S 2C 7D")
        self.t = table.run(self.t["token"], "name", "5D=Moon Blade", "7D=Rusty Axe")
        self.assertIsNone(self.t["blade_name"])
        self.assertIn("Unarmed · Flee", self.t["board"])
        self.assertIn("Moon Blade", self.t["board"].splitlines()[-2])
        fresh = self.act("play 5D")
        self.assertEqual(fresh["blade_name"], "Moon Blade")
        self.assertNotIn("5D", fresh["names"])
        self.assertIn("5♦ Moon Blade · fresh · Flee", fresh["board"])
        self.assertEqual(self.act("show")["board"], fresh["board"])
        self.assertIn("5♦ Moon Blade · max 9", self.act("play B:10S")["board"])
        self.assertIn("5♦ Moon Blade · spent", self.act("play B:2C")["board"])
        self.act("deal 4C 8S 10H")
        self.assertIn("5♦ Moon Blade · spent", self.act("flee")["board"])
        self.act("undo")
        swapped = self.act("play 7D")
        self.assertIn("7♦ Rusty Axe · fresh", swapped["board"])
        self.assertNotIn("Moon Blade", swapped["board"])
        self.assertIn("5♦ Moon Blade · spent", self.act("undo")["board"])

    def test_virtual_equipped_label_on_transition_and_refresh(self):
        with patch.object(table.secrets.SystemRandom, "shuffle",
                          side_effect=lambda cards: cards.sort(key=lambda c: c[-1] != "D")):
            self.t = table.run("new", "virtual")
        self.act("name 4D=Stiletto")
        self.act("play 2D 3D 4D")
        self.assertIn("4♦ Stiletto · fresh", self.act("show")["board"])
        self.assertIn("4♦ Stiletto · fresh", self.act("flee")["board"])
        self.act("undo")
        self.assertIn("3♦ Dirk · fresh", self.act("undo")["board"])
        self.act("undo")
        self.assertIn("Unarmed · Flee", self.act("undo")["board"])

    def test_renaming_is_cosmetic_and_atomic(self):
        self.act("deal 2C 2S 8H 9H")
        for args in ("name", "name 2C=Wolf KS=King", "name 2C=Wolf 2C=Boar",
                     "name 2C=", "name 2C=Rat|Bat", "name 2C=**Rat**", "name 2C=Rat_1"):
            self.reject(args)
        old = self.t["token"]
        self.act("play 8H")
        stale = table.run(old, "name", "2C=Beast")
        self.assertIn("stopped", stale)
        self.assertEqual(self.t["names"], stale["names"])
        self.assertIn("Spent", self.t["board"])
        self.act("name 2C=Bat 2S=Rat")
        self.assertEqual(self.t["played"], 1)
        self.assertEqual(self.act("undo")["played"], 0)
        self.assertEqual((self.t["names"]["2C"], self.t["names"]["2S"]), ("Bat", "Rat"))

    def test_virtual_flee_and_restore_keep_names(self):
        with patch.object(table.secrets.SystemRandom, "shuffle", return_value=None):
            self.t = table.run("new", "virtual")
        original = self.act("name 2C=Leech 3C=Spider 4C=Crawler 5C=Boar")
        t = self.act("flee")
        self.assertEqual((t["remaining"], t["deck_count"], t["percent"]), (44, 40, 0))
        self.assertEqual(set(t["names"]), set(t["cards"]))
        self.assertFalse(set(t["names"]) & set(original["names"]))
        self.assertNotIn("Leech", t["board"])
        self.assertEqual(self.act("undo")["board"], original["board"])

    def test_legacy_save_refresh(self):
        db = table.sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.execute("CREATE TABLE turns(rev INTEGER PRIMARY KEY, parent INTEGER, snapshot TEXT)")
        s = table.new("physical")
        table.deal(s, ["2S", "5D", "KS", "4H"])
        rev = table.store(db, s, None)
        db.execute("PRAGMA query_only = ON")
        first = table.update(db, "show", (), rev)
        self.assertEqual(first, table.update(db, "show", (), rev))
        self.assertEqual(first[1]["remaining"], 44)
        db.execute("PRAGMA query_only = OFF")
        table.update(db, "name", ["2S=Adder"], rev)
        self.assertEqual(table.update(db, "show", (), rev)[1]["names"]["2S"], "Adder")

    def test_legacy_save_has_equipped_default_label(self):
        db = table.sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.execute("CREATE TABLE turns(rev INTEGER PRIMARY KEY, parent INTEGER, snapshot TEXT)")
        s = table.new("physical")
        table.deal(s, ["2S", "5D", "KS", "4H"])
        table.play(s, "5D")
        rev = table.store(db, s, None)
        db.execute("PRAGMA query_only = ON")
        self.assertIn("5♦ Sabre · fresh", table.update(db, "show", (), rev)[1]["board"])

    def test_partial_physical_and_errors(self):
        self.assertEqual(self.t["need"], 4)
        self.assertFalse(self.t["can_flee"])
        self.assertTrue(self.t["flee_after_deal"])
        for batch in ["deal", "deal AH", "deal 9S 9S", "deal 5d 10H 4C AD", "deal 2C 3C 4C 5C 6C"]:
            self.reject(batch)
        self.act("deal 9s 5s")
        self.assertEqual(self.t["need"], 2)
        self.assertEqual(self.t["board"].count("🂠"), 2)
        self.reject("play H:9S")
        self.reject("flee")
        self.reject("deal 5S AC")
        self.act("deal AC 3D")
        self.assertTrue(self.t["can_flee"])
        self.assertEqual(self.t["cards"], ["9S", "5S", "AC", "3D"])
        self.reject("deal 2D")

    def test_same_rank_invalid_prefix_committed(self):
        self.act("deal 5D JS JC 7H")
        t = self.act("play 5D B:JS B:JC", stop=True)
        self.assertEqual((t["hp"], t["cap"], t["blade"], t["left"]), (14, 10, "5D", 1))
        self.assertEqual([e["card"] for e in t["events"]], ["5D", "JS"])
        self.assertEqual(t["board"].count("🟥"), 14)
        self.assertEqual(t["board"].count("⬛"), 6)
        self.assertIn("max 10", t["board"])
        self.assertFalse(t["can_flee"])
        self.reject("flee")
        self.act("play 7H")
        self.assertEqual((self.t["carry"], self.t["need"], self.t["hp"]), ("JC", 3, 20))
        self.reject("deal JC JS 3D 5C")
        self.act("deal JC 3D AS 5C")
        self.assertEqual(self.t["cards"], ["JC", "3D", "AS", "5C"])
        self.assertTrue(self.t["can_flee"])

    def test_ties_and_two(self):
        self.t = table.run("new", "physical", "ties")
        self.act("deal 9D 2S 2C 10H")
        t = self.act("play 9D B:2S B:2C")
        self.assertEqual((t["rule"], t["cap"], t["hp"], t["slain"]), ("ties", 2, 20, 2))
        self.assertIn("max 2", t["board"])

    def test_spent_bare_hands_and_replacement(self):
        self.act("deal 9D 2S 2C 6D")
        self.act("play 9D B:2S")
        self.assertIn("spent", self.t["board"])
        self.reject("play B:2C")
        self.act("play H:2C")
        self.assertEqual((self.t["hp"], self.t["cap"]), (18, 1))
        self.act("deal 9C 8S 10D")
        self.act("play 6D")
        self.assertIsNone(self.t["cap"])
        self.assertEqual(self.t["left"], 2)
        t = self.act("play B:9C B:8S")
        self.assertEqual((t["hp"], t["cap"], t["blade"]), (13, 7, "6D"))

    def test_potion_full_waste_and_carry(self):
        self.act("deal 2H 5C 10H 8H")
        self.act("play 2H H:5C")
        self.assertIn("Spent", self.t["board"])
        t = self.act("play 10H")
        self.assertTrue(t["events"][0]["wasted"])
        self.assertEqual(t["hp"], 15)
        self.act("deal 5D 7S 4C")
        t = self.act("play 8H")
        self.assertEqual((t["hp"], t["events"][0]["healed"]), (20, 5))

    def test_malformed_commands_do_nothing(self):
        self.act("deal 2D 9C 7S 3H")
        for command in ["play", "play 9C", "play B:9C", "play H:2D", "play :2D",
                        "play 7H", "undo x", "show x", "flee x", "unknown"]:
            self.reject(command)
        for token in ("", "../x", "0" * 20 + ":" + "8" * 5000, "0" * 20 + ":2"):
            with self.assertRaises(table.Invalid):
                table.run(token, "show")

    def test_flee_includes_carry_and_preserves_blade(self):
        self.act("deal 5D 10S 6C 7H")
        self.act("play 5D B:10S H:6C")
        self.act("deal 8D 4D QD", stop=True)
        self.act("deal 8D 4D QC")
        t = self.act("flee")
        self.assertEqual((t["hp"], t["cap"], t["blade"], t["need"]), (9, 9, "5D", 4))
        self.assertFalse(t["flee_after_deal"])
        self.assertIsNone(t["carry"])
        self.reject("deal 2S 3S 7H")
        self.reject("deal QC")
        self.act("deal 2S 3S 4S 5S")
        self.reject("flee")
        self.act("play B:5S B:4S B:3S")
        self.assertTrue(self.t["flee_after_deal"])

    def test_two_returned_groups_and_a_split_batch(self):
        s = {"mode": "physical", "need": 4, "carry": None, "cards": [],
             "pile": ["5C", "2C", "2S", "3H", "8H", "8S", "7C"],
             "returned": [["2S", "3H"], ["8H", "8S", "7C"]]}
        before = json.dumps(s)
        for batch in [["8H"], ["2C", "3H"], ["2C", "5C", "2S", "8H"]]:
            with self.assertRaises(table.Invalid):
                table.deal(s, batch)
            self.assertEqual(json.dumps(s), before)
        table.deal(s, ["2C", "5C", "3H"])
        table.deal(s, ["2S"])
        self.assertEqual(s["returned"], [["8H", "8S", "7C"]])

    def test_fatal_damage_stops_before_heal_and_scores(self):
        self.act("deal AS KC 8H QS")
        t = self.act("play H:AS H:KC 8H", stop=True)
        self.assertEqual((t["status"], t["hp"], t["slain"], t["score"]), ("lost", 0, 2, -181))
        self.assertEqual(t["cards"], ["8H", "QS"])
        self.assertEqual(t["left"], 0)
        self.assertEqual((t["percent"], t["remaining"]), (5, 42))
        self.reject("play 8H")
        self.act("undo")
        self.assertEqual((self.t["status"], self.t["hp"]), ("active", 6))

    def test_new_room_stops_batch_and_undo_keeps_pile(self):
        with patch.object(table.secrets.SystemRandom, "shuffle",
                          side_effect=lambda cards: cards.sort(key=lambda c: c[-1] != "D")) as shuffle:
            self.t = table.run("new", "virtual")
            self.reject("deal 5C")
            self.act("play 2D 3D 4D 5D", stop=True)
            nxt = self.act("show")
            self.assertEqual(nxt["cards"], ["5D", "6D", "7D", "8D"])
            self.act("undo")
            self.assertEqual((self.t["left"], self.t["blade"]), (1, "3D"))
            self.act("play 4D")
            self.assertEqual(self.t["cards"], nxt["cards"])
            self.act("flee")
            self.assertEqual(self.t["cards"], ["9D", "10D", "2C", "3C"])
            self.reject("flee")
            self.act("undo")
            self.assertEqual(self.t["cards"], nxt["cards"])
            self.act("flee")
            self.assertEqual(self.t["cards"], ["9D", "10D", "2C", "3C"])
            shuffle.assert_called_once()

    def test_undo_deal_and_stale_reference(self):
        token = self.t["token"]
        self.reject("undo")
        self.act("deal 5S 2D")
        self.act("deal 10S 7H")
        stale = table.run(token, "play", "H:5S")
        self.assertIn("stopped", stale)
        self.assertEqual(stale["token"], self.t["token"])
        self.assertEqual(table.run(token, "show"), self.act("show"))
        self.act("undo")
        self.assertEqual(self.t["cards"], ["5S", "2D"])
        self.act("deal 10C 7H")
        self.act("undo")
        self.act("undo")
        self.assertEqual(self.t["need"], 4)

    def test_no_hidden_cards_in_results(self):
        with patch.object(table.secrets.SystemRandom, "shuffle", return_value=None):
            self.t = table.run("new", "virtual")
        exposed = self.act("show")
        self.assertEqual(exposed["deck_count"], 40)
        self.assertFalse({"snapshot", "pile", "used", "parent", "returned"} & exposed.keys())
        for c in table.PACK[4:]:
            self.assertNotIn(f'"{c}"', json.dumps(exposed))
            self.assertNotIn(table.label(c), exposed["board"])

    def test_two_cli_processes_can_resume(self):
        def cli(*args):
            p = subprocess.run([sys.executable, str(SKILL / "scripts/table.py"), *args],
                               cwd=self.work, capture_output=True, text=True, check=True,
                               env=dict(os.environ, TMPDIR=self.work))
            return json.loads(p.stdout)
        first = cli("new", "virtual")
        again = cli(first["token"], "show")
        self.assertEqual(first, again)
        self.assertEqual(len(set(first["cards"])), 4)
        self.assertNotEqual(first["token"], self.t["token"])

    def test_board_prints_on_a_windows_code_page(self):
        p = subprocess.run([sys.executable, str(SKILL / "scripts/table.py"), "new", "virtual"],
                           cwd=self.work, capture_output=True, check=True,
                           env=dict(os.environ, TMPDIR=self.work, PYTHONIOENCODING="cp1252"))
        self.assertIn("🟥", json.loads(p.stdout.decode("utf-8"))["board"])

    def test_winning_physical_and_virtual_runs(self):
        ranks = "A K Q J 10 9 8 7 6 5 4 3 2".split()
        # Leave the fourth opening card face up until the very end.
        start = (["10D"] + [r + "C" for r in ranks] + ["10H", "9D"] +
                 [r + "S" for r in ranks] + ["9H", "7H"])
        for mode in ("physical", "virtual"):
            for last, score in [("8H", 28), ("8D", 20)]:
                with self.subTest(mode=mode, last=last):
                    order = start + sorted(set(table.PACK) - set(start) - {last}) + [last]
                    deck = order[:3] + [last] + order[3:-1]
                    with patch.object(table.secrets.SystemRandom, "shuffle",
                                      side_effect=lambda cards: cards.__setitem__(slice(None), deck)):
                        self.t = table.run("new", mode)
                    for i in range(0, 44, 3):
                        next_cards = order[i:min(i + 3, 43)]
                        if mode == "physical":
                            self.act("deal " + " ".join(deck[:4] if not i else next_cards))
                        self.assertEqual(self.t["cards"], next_cards + [last] if not i else [last] + next_cards)
                        if i == 42:
                            self.assertEqual((self.t["left"], self.t["deck_count"]), (2, 0))
                            self.assertEqual((self.t["percent"], self.t["remaining"]), (95, 2))
                            self.reject("flee")
                        self.act("play " + " ".join(("B:" if table.monster(c) else "") + c for c in next_cards))
                    self.assertEqual((self.t["status"], self.t["left"]), ("active", 1))
                    self.assertIn("1 card left", self.t["board"])
                    t = self.act("play " + last)
                    self.assertEqual((t["percent"], t["remaining"]), (100, 0))
                    self.assertEqual((t["status"], t["room"], t["hp"], t["slain"], t["score"]),
                                     ("won", 15, 20, 26, score))
                    self.assertEqual(t["cards"], [])

    def test_virtual_order_after_flee(self):
        s = table.new("virtual")
        expected = s["pile"] + s["cards"]
        db = table.sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.execute("CREATE TABLE turns(rev INTEGER PRIMARY KEY, parent INTEGER, snapshot TEXT)")
        rev, _ = table.update(db, "flee", [], table.store(db, s, None))
        raw, = db.execute("SELECT snapshot FROM turns WHERE rev=?", (rev,)).fetchone()
        after = json.loads(raw)
        self.assertEqual(after["cards"] + after["pile"], expected)


if __name__ == "__main__":
    unittest.main()
