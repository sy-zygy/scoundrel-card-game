"""Private deck and turn ledger for the narrator. Emit only the public table."""
import json
from pathlib import Path
import re
import secrets
import sqlite3
import sys
import tempfile

RANKS = "2 3 4 5 6 7 8 9 10 J Q K A".split()
VALUES = {rank: i for i, rank in enumerate(RANKS, 2)}
PACK = [r + s for s in "CSDH" for r in (RANKS if s in "CS" else RANKS[:9])]

# A run's names are cosmetic, independent of both the deal and the undo history.
# Short nouns keep four columns readable on a phone.
ROLES = {
    "S": ("Rat|Viper", "Imp|Goblin", "Harpy|Wasp", "Ghoul|Shade", "Hound|Wolf",
          "Wight|Hag", "Troll|Brute", "Wraith|Banshee", "Ogre|Cyclops",
          "Knight|Headsman", "Pale Queen|Ice Queen", "Ash King|King", "Dragon|Hydra"),
    "C": ("Bat|Leech", "Spider|Mite", "Kobold|Crawler", "Jackal|Boar", "Fiend|Husk",
          "Gorgon|Siren", "Gargoyle|Specter", "Minotaur|Chimera", "Golem|Giant",
          "Warden|Reaver", "Red Queen|Witch Queen", "Bone King|Mad King", "Wyrm|Kraken"),
    "D": ("Shiv", "Dirk", "Dagger", "Sabre", "Rapier", "Cutlass", "Scimitar", "Falchion", "Greatsword"),
    "H": ("Tonic", "Cordial", "Brew", "Potion", "Elixir", "Draught", "Nectar", "Remedy", "Ambrosia"),
}
NAMES = {rank + suit: options.split("|") for suit, rows in ROLES.items()
         for rank, options in zip(RANKS, rows)}
DEFAULTS = {card: choices[0] for card, choices in NAMES.items()}


class Invalid(ValueError):
    pass


def require(ok, message):
    if not ok:
        raise Invalid(message)


def value(card):
    return VALUES[card[:-1]]


def monster(card):
    return card[-1] in "CS"


def new(mode, ties=False):
    require(mode in ("virtual", "physical"), "Select virtual or physical.")
    pile = PACK.copy()
    if mode == "virtual":
        secrets.SystemRandom().shuffle(pile)
    s = dict(mode=mode, ties=ties, hp=20, blade=None, cap=None, pile=pile,
             cards=[], used=[], room=0, status="active", returned=[])
    advance(s, fled=False)
    return s


def advance(s, fled):
    """Keep the carry. Only virtual deals consume the pile here."""
    draw = min(4 - len(s["cards"]), len(s["pile"]))
    s.update(room=s["room"] + 1, played=0, potion=False, last_flee=fled,
             carry=next(iter(s["cards"]), None), need=draw)
    if s["mode"] == "virtual":
        s["cards"].extend(s["pile"][:draw])
        del s["pile"][:draw]
        s["need"] = 0


def can_flee(s):
    return (s["status"] == "active" and len(s["cards"]) == 4
            and not s["last_flee"] and s["played"] == 0)


def deal(s, cards):
    require(s["mode"] == "physical", "The virtual deck deals automatically.")
    require(s["need"] and cards, "No physical cards requested or supplied.")
    if s["carry"] in cards:
        cards.remove(s["carry"])
    require(0 < len(cards) <= s["need"], "Check the number of new cards.")
    require(len(set(cards)) == len(cards) and all(c in s["pile"] for c in cards),
            "Check the ranks and suits for a duplicate, resolved or invalid card.")
    # The player knows the order within a returned room. We know only
    # that it went behind all earlier cards. Check the entire batch first.
    groups = [group.copy() for group in s.get("returned", [])]
    pending = {c for group in groups for c in group}
    unseen = len(s["pile"]) - len(pending)
    for card in cards:
        if unseen:
            require(card not in pending, "That fled card is still at the bottom. Check the deal.")
            unseen -= 1
        else:
            require(card in groups[0], "Check the order of the returned rooms.")
            groups[0].remove(card)
            if not groups[0]:
                groups.pop(0)
    s["returned"] = groups
    for card in cards:
        s["pile"].remove(card)
        s["cards"].append(card)
        s["need"] -= 1


def play(s, move):
    method, _, card = move.rpartition(":")
    require(move == card or method in ("H", "B"), "Check the move format.")
    require(card in s["cards"], "That card is not on the table.")
    rank = value(card)
    before = s["hp"]
    if monster(card):
        require(method in ("B", "H"), "Specify blade or bare hands.")
        damage = rank
        if method == "B":
            require(s["blade"], "No blade equipped.")
            require(s["cap"] is None or rank <= s["cap"], "Target exceeds the blade limit.")
            damage = max(0, rank - value(s["blade"]))
            s["cap"] = rank if s["ties"] else rank - 1
        s["hp"] = max(0, before - damage)
        event = dict(card=card, method=method, damage=damage)
    else:
        require(not method, "Use the card directly.")
        if card.endswith("D"):
            s.update(blade=card, cap=None)
            event = dict(card=card, equipped=True)
        else:
            if not s["potion"]:
                s["hp"] = min(20, before + rank)
            event = dict(card=card, healed=s["hp"] - before, wasted=s["potion"])
            s["potion"] = True
    s["cards"].remove(card)
    s["used"].append(card)
    s["played"] += 1
    event["hp"] = s["hp"]
    if s["hp"] == 0:
        s["status"] = "lost"
    elif not s["pile"] and not s["cards"]:
        s["status"] = "won"
    elif s["played"] == 3 and s["pile"]:
        advance(s, fled=False)
    return event


def label(card):
    return card[:-1] + {"S": "♠", "C": "♣", "D": "♦", "H": "♥"}[card[-1]]


def save_names(db, names):
    db.execute("CREATE TABLE IF NOT EXISTS card_names(card TEXT PRIMARY KEY, name TEXT NOT NULL)")
    db.executemany("INSERT OR REPLACE INTO card_names VALUES (?, ?)", names.items())


def read_names(db):
    # Old runs have only the turns table. A refresh must remain read-only.
    if not db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='card_names'").fetchone():
        return DEFAULTS
    return {**DEFAULTS, **dict(db.execute("SELECT card, name FROM card_names"))}


def name_cards(db, cards, args):
    """Accept only short names for face-up cards, as one atomic batch."""
    require(args, "Supply a visible card and its name.")
    edits = {}
    for pair in args:
        card, _, name = pair.partition("=")
        card = card.upper()
        require(card in cards and card not in edits, "Name each visible card at most once.")
        require(1 <= len(name) <= 18 and name[0].isalpha() and name[-1].isalpha()
                and all(ch.isalpha() or ch in " '-’" for ch in name)
                and len(name.split()) <= 3 and "  " not in name, "Use a short plain name.")
        edits[card] = name
    save_names(db, edits)


def progress(done):
    """Count resolved cards. Eighth blocks distinguish even the last two plays."""
    remaining = len(PACK) - done
    full, part = divmod(round(80 * done / len(PACK)), 8)
    meter = "█" * full + ("▏▎▍▌▋▊▉"[part - 1] if part else "")
    count = "card" if remaining == 1 else "cards"
    percent = round(100 * done / len(PACK))
    line = f'**Dungeon** `{meter.ljust(10, "░")}` **{percent}%** · {remaining} {count} left'
    return dict(remaining=remaining, percent=percent, progress=line)


def board(t):
    """Render only public values. Card figures are printed values, not forecasts."""
    blade = "Unarmed"
    if t["blade"]:
        cap = t["cap"]
        limit = "fresh" if cap is None else ("spent" if cap < 2 else f"max {cap}")
        blade = f'{label(t["blade"])} {t["blade_name"]} · {limit}'
    flight = "yes" if t["can_flee"] else "no"
    if t.get("flee_after_deal"):
        flight = "after deal"
    hp = t["hp"]
    bar = "🟥" * hp + "⬛" * (20 - hp)
    lines = [f'**Room {t["room"]} · {hp}/20 HP**  ', bar[:10] + "  ", bar[10:] + "  ",
             t["progress"] + "  ",
             f'{blade} · Flee {flight} · Plays left {t["left"]}']
    headers, names, effects = [], [], []
    for c in t["cards"]:
        headers.append(label(c))
        names.append(t["names"][c])
        if monster(c):
            effects.append(f'Hit {value(c)}')
        elif c.endswith("D"):
            effects.append(f'Blade {value(c)}')
        else:
            effects.append("Spent" if t["potion"] else f'+{value(c)} HP')
    headers += ["🂠"] * t["need"]
    names += ["—"] * t["need"]
    effects += ["—"] * t["need"]
    if headers:
        lines.append("")
        for row in (headers, [":---:"] * len(headers), names, effects):
            lines.append("| " + " | ".join(row) + " |")
    return "\n".join(lines)


def public(s, names=DEFAULTS):
    """Allowlist fields. Never return hidden ranks, shuffle inputs or snapshots."""
    result = {k: s[k] for k in ("mode", "status", "room", "hp", "blade", "cap",
                                "potion", "played", "need")}
    result["cards"] = s["cards"].copy()
    result["names"] = {c: names[c] for c in s["cards"]}
    result["blade_name"] = names[s["blade"]] if s["blade"] else None
    result["rule"] = "ties" if s["ties"] else "hard"
    result["can_flee"] = can_flee(s)
    if s["need"]:
        result["flee_after_deal"] = len(s["cards"]) + s["need"] == 4 and not s["last_flee"]
    result["carry"] = s["carry"] if s["carry"] in s["cards"] else None
    result["left"] = min(3 - s["played"], len(s["cards"]) + s["need"]) if s["status"] == "active" else 0
    result["deck_count"] = len(s["pile"])
    result.update(progress(len(s["used"])))
    result["slain"] = sum(map(monster, s["used"]))
    if s["status"] == "won":
        last = s["used"][-1]
        result["score"] = s["hp"] + (value(last) if s["hp"] == 20 and last.endswith("H") else 0)
    elif s["status"] == "lost":
        result["score"] = -sum(value(c) for c in s["pile"] + s["cards"] if monster(c))
    if s["status"] == "active":
        result["board"] = board(result)
    return result


def store(db, s, parent):
    require(sorted(s["pile"] + s["used"] + s["cards"]) == sorted(PACK),
            "Card count mismatch. Stop and check the table.")
    return db.execute("INSERT INTO turns(parent, snapshot) VALUES (?, ?)",
                      (parent, json.dumps(s))).lastrowid


def update(db, command, args, expected):
    row = db.execute("SELECT rev, parent, snapshot FROM turns ORDER BY rev DESC LIMIT 1").fetchone()
    rev, parent, raw = row
    s = json.loads(raw)
    names = read_names(db)
    events = []
    try:
        if command in ("undo", "show"):
            require(not args, "This command takes no extra arguments.")
        if command == "show":
            return rev, public(s, names)
        require(expected == rev, "Stale turn. No change. Use this current table.")
        if command == "undo":
            require(parent is not None, "No previous action.")
            prev, raw = db.execute("SELECT parent, snapshot FROM turns WHERE rev=?", (parent,)).fetchone()
            s = json.loads(raw)
            return store(db, s, prev), public(s, names)
        require(s["status"] == "active", "Run finished.")
        if command == "name":
            name_cards(db, s["cards"], args)
            return rev, public(s, read_names(db))
        if command == "deal":
            deal(s, [a.upper() for a in args])
            rev = store(db, s, rev)
        elif command == "flee":
            require(not args and can_flee(s), "Cannot flee this room now.")
            if s["mode"] == "physical":
                s.setdefault("returned", []).append(s["cards"].copy())
            s["pile"].extend(s["cards"])
            s["cards"].clear()
            advance(s, fled=True)
            rev = store(db, s, rev)
        elif command == "play":
            require(not s["need"], "Finish the physical deal first.")
            require(args, "Specify a move.")
            room = s["room"]
            for move in args:
                require(s["status"] == "active" and s["room"] == room, "Stopped at the end of the room or run.")
                events.append(play(s, move.upper()))
                rev = store(db, s, rev)
        else:
            raise Invalid("Expected show, name, deal, play, flee or undo.")
    except Invalid as err:
        # Leave any valid prefix in place, never silently change a player's move.
        return rev, dict(public(s, names), events=events, stopped=str(err))
    return rev, dict(public(s, names), events=events)


def run(token, command, *args):
    creating = token == "new"
    if creating:
        require(args in ((), ("ties",)), "Optional rule is ties.")
        s = new(command, ties=bool(args))
        key = secrets.token_hex(10)
    else:
        require(re.fullmatch(r"[0-9a-f]{20}:[0-9]{1,18}", token), "Missing or invalid run reference.")
        key, expected = token.split(":")
    directory = Path(tempfile.gettempdir()) / ("narrator-" + key)
    path = directory / "table.db"
    if creating:
        directory.mkdir(mode=0o700)
    else:
        require(path.is_file(), "Saved run unavailable. Do not recreate a hidden deck.")
    db = sqlite3.connect(path, timeout=5)
    try:
        with db:
            db.execute("BEGIN IMMEDIATE")
            if creating:
                db.execute("CREATE TABLE turns(rev INTEGER PRIMARY KEY, parent INTEGER, snapshot TEXT)")
                names = {c: secrets.choice(choices) for c, choices in NAMES.items()}
                save_names(db, names)
                rev, result = store(db, s, None), public(s, names)
            else:
                rev, result = update(db, command, args, int(expected))
        return dict(result, token=f"{key}:{rev}")
    finally:
        db.close()


if __name__ == "__main__":
    # Windows pipes default to a legacy code page that cannot print suits or squares.
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        require(len(sys.argv) >= 3, "Expected new MODE or TOKEN COMMAND.")
        print(json.dumps(run(*sys.argv[1:]), ensure_ascii=False))
    except Invalid as error:
        print(json.dumps({"error": str(error)}))
        sys.exit(2)
    except (OSError, sqlite3.Error):
        print(json.dumps({"error": "Cannot access the run. Recheck the environment before continuing."}))
        sys.exit(1)
