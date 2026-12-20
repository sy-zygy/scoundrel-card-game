"""Replay identical games through both dealers and compare every public turn.

Run from the repository root with python3 tests/replay.py 1000.
Only the tests control shuffle order. The shipped helper always shuffles privately.
"""
from collections import Counter
import random
import sqlite3
import sys
from unittest.mock import patch

from test_table import table


class Session:
    def __init__(self, mode, ties):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE turns(rev INTEGER PRIMARY KEY, parent INTEGER, snapshot TEXT)")
        self.rev = table.store(self.db, table.new(mode, ties), None)

    def move(self, cmd, *args):
        self.rev, state = table.update(self.db, cmd, args, self.rev)
        if "stopped" in state:
            raise AssertionError((cmd, args, state["stopped"]))
        return state


def scripted(rng):
    """Vary monster suits and red cards in a known winning line with a flee."""
    left, right = [], []
    for rank in reversed(table.RANKS):
        pair = [rank + "C", rank + "S"]
        rng.shuffle(pair)
        left.append(pair[0])
        right.append(pair[1])
    start = ["10D", *left, "10H", "9D", *right, "9H", "7H"]
    red = sorted(set(table.PACK) - set(start))
    rng.shuffle(red)
    order = start + red
    deck = order[:3] + [order[-1]] + order[3:-1]
    # Flee the opening four. They must return together at the bottom.
    deck = deck[-4:] + deck[:-4]
    actions = [("flee",)] + [("play", ("B:" if table.monster(c) else "") + c) for c in order]
    return deck, iter(actions)


def replay(seed, totals):
    rng = random.Random(seed)
    deck = table.PACK.copy()
    actions = None
    if seed % 10 < 2:
        deck, actions = scripted(rng)
    else:
        rng.shuffle(deck)
    with patch.object(table.secrets.SystemRandom, "shuffle",
                      side_effect=lambda cards: cards.__setitem__(slice(None), deck)):
        virtual = Session("virtual", seed % 2 == 1)
    physical = Session("physical", seed % 2 == 1)
    try:
        # Use the same cast for each pair without changing the gameplay RNG.
        cast_rng = random.Random(seed)
        names = {c: cast_rng.choice(choices) for c, choices in table.NAMES.items()}
        for session in (virtual, physical):
            table.save_names(session.db, names)
        v = virtual.move("show")
        p = physical.move("show")
        done = 0
        seen, fled = {}, set()
        while True:
            if v.get("events") != p.get("events"):
                raise AssertionError((seed, "events", v, p))
            if p["need"]:
                drawn = v["cards"][-p["need"]:]
                # Alternate single-card calls and whole batches.
                while drawn:
                    n = rng.randint(1, len(drawn))
                    p = physical.move("deal", *drawn[:n])
                    if p["remaining"] != 44 - done or set(p["names"]) != set(p["cards"]):
                        raise AssertionError((seed, "pending physical draws"))
                    drawn = drawn[n:]
            for field in v.keys() | p.keys():
                if field not in ("mode", "events") and v.get(field) != p.get(field):
                    raise AssertionError((seed, field, v, p))
            totals["positions"] += 1
            if (v["remaining"] != 44 - done or v["remaining"] != v["deck_count"] + len(v["cards"])
                    or v["percent"] != round(done * 100 / 44)):
                raise AssertionError((seed, "progress", done, v))
            if v["names"] != {c: names[c] for c in v["cards"]}:
                raise AssertionError((seed, "visible names", v))
            if v["blade_name"] != names.get(v["blade"]):
                raise AssertionError((seed, "equipped name", v))
            for c, name in v["names"].items():
                if seen.setdefault(c, name) != name:
                    raise AssertionError((seed, "name changed", c))
                if c in fled:
                    totals["cards_returned"] += 1
                    fled.remove(c)
            if v["status"] == "active":
                lines = v["board"].splitlines()
                weapon = v["blade"]
                equipped = f"{table.label(weapon)} {names[weapon]}" if weapon else "Unarmed"
                if not lines[4].startswith(equipped + " · "):
                    raise AssertionError((seed, "equipped label", lines[4]))
                if (v["progress"] not in v["board"]
                        or lines[-2] != "| " + " | ".join(names[c] for c in v["cards"]) + " |"):
                    raise AssertionError((seed, "board", v))
            if v["status"] != "active":
                if actions and (v["status"] != "won" or next(actions, None) is not None):
                    raise AssertionError((seed, "scripted run ended early"))
                totals[v["status"]] += 1
                return
            if actions:
                args = next(actions)
            elif v["can_flee"] and rng.random() < 0.35:
                args = ("flee",)
            else:
                card = rng.choice(v["cards"])
                if table.monster(card):
                    legal = v["blade"] and (v["cap"] is None or table.value(card) <= v["cap"])
                    card = ("B:" if legal and rng.random() < 0.9 else "H:") + card
                args = ("play", card)
            if args == ("flee",):
                totals["flights"] += 1
                fled.update(v["cards"])
            else:
                done += 1
            v = virtual.move(*args)
            p = physical.move(*args)
    finally:
        virtual.db.close()
        physical.db.close()


if __name__ == "__main__":
    result = Counter()
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    for i in range(count):
        replay(i, result)
    print(f"{count} paired games matched", dict(result))
