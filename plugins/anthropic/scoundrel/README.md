# Scoundrel Dungeon Card Game

Scoundrel is a solo roguelike card game where a deck of playing cards becomes a dungeon. Claude is your dungeon master. Deal your own cards or let Claude shuffle a virtual deck. You choose what to fight, what to carry and when to flee. Claude gives each monster a personality and tracks your health, weapon, progress and score.

## Start playing

Say **“Let’s play Scoundrel. You deal.”** With a physical deck, say **“Let’s play Scoundrel. I’ll deal.”** For a first run, try **“Teach me as we play. You deal.”** In Claude Code you can also type `/scoundrel:play`.

Survive 44 cards with 20 health. Each room has four cards. Resolve three in any order and carry the fourth into the next room. Spades and clubs are monsters, diamonds are weapons and hearts are potions. [Read the full rules](https://github.com/sy-zygy/scoundrel-card-game#how-to-play-scoundrel).

## What it runs

The plugin contains one skill and one Python script, `table.py`, which shuffles the deck and keeps the score. It needs Python 3 with SQLite, which Claude’s code execution provides. The script uses only the Python standard library and makes no network calls. It saves each run in its own folder inside the system’s temporary directory and reads nothing else. Saves are temporary, so finish a run in the chat where you started it.

## Credits

Sy Zygy created this independent adaptation. Zach Gage and Kurt Bieg designed the original Scoundrel card game in 2011. [Read the designers’ rules (PDF)](https://www.stfj.net/art/2011/Scoundrel.pdf). Released under the MIT License.
