<p align="center">
  <img src="plugins/openai/scoundrel-narrator/assets/icon.png" width="96" alt="A spade framing a dungeon door">
</p>

# Scoundrel Dungeon Card Game

**Scoundrel** is a solo roguelike card game where a deck of playing cards becomes a dungeon. Deal your own cards or let an AI dungeon master shuffle a virtual deck. You choose what to fight, what to carry and when to flee. The narrator gives each monster a personality and tracks your health, weapon, progress and score.

[Quick Start](#quick-start) · [Animated adventures](https://sy-zygy.github.io/scoundrel-card-game/) · [Install a plugin](#how-to-install-the-scoundrel-plugin) · [How to play](#how-to-play-scoundrel) · [Example Gameplay](#example-gameplay) · [Contributing](CONTRIBUTING.md)

> The king of spades draws a finger across the edge of his sword. Somewhere behind him, a rat tries the same thing with a spoon.

## Quick Start

### ChatGPT

1. [Install the Scoundrel plugin](#how-to-install-the-scoundrel-plugin).
2. Start a new voice conversation.
3. Say **“Let’s play Scoundrel. You deal.”**

> For the most immersive experience, we recommend **Rowan** as your dungeon master’s voice.

### Claude

1. [Install the Scoundrel plugin](#anthropic).
2. Start a new chat.
3. Say **“Let’s play Scoundrel. You deal.”**

### Useful things to say

| Say | What happens |
| --- | --- |
| “Refresh the room.” | Show the current board again without spending a turn. |
| “Can I flee?” | Check the rule without fleeing. |
| “Just the numbers.” | Keep the board and shorten the narration. |
| “Bring back the story.” | Resume the dungeon master’s narration. |

## Animated adventures

Watch animated shorts based on real playthroughs in the [Scoundrel screening room](https://sy-zygy.github.io/scoundrel-card-game/). Play them in your browser, download a standalone HTML file for offline viewing or explore the project files on GitHub. No account or plugin is needed to watch.

[Organize project files](adventures/README.md#organize-an-adventure) · [Capture a screenshot](adventures/README.md#capture-a-screenshot) · [Publish an adventure](adventures/README.md#publish-a-short)

## How to install the Scoundrel plugin

### OpenAI

**[Download the ChatGPT plugin · v0.2.5 ZIP](https://github.com/sy-zygy/scoundrel-card-game/raw/refs/heads/main/downloads/scoundrel-upload-0.2.5.zip)** · [Install in Codex](plugins/openai/README.md#install-from-source) · [Source code](plugins/openai/scoundrel-narrator/)

1. Download `scoundrel-upload-0.2.5.zip` from the link above and leave it zipped. GitHub’s **Code → Download ZIP** contains the whole repository.
2. In [ChatGPT on the web](https://chatgpt.com/), open **Plugins → Add ZIP file**, choose the file and complete the installation if prompted.
3. Start a new chat and say or type **“Let’s play Scoundrel. You deal.”** For a [physical deck](#playing-with-a-physical-deck), say **“I’ll deal”** instead.

If the plugin doesn’t start automatically, type **@** or select **+** and choose **Scoundrel Dungeon Card Game** by **Sy Zygy**.

For your first run, try **“Teach me as we play. You deal.”** With a physical deck, try ChatGPT’s live voice mode so you can call out moves while keeping your hands on the cards.

**Missing the upload option?** Availability depends on your account and workspace permissions. See [OpenAI’s plugin guide](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt). To update a ZIP installation, import the new version.

### Anthropic

**[Download the Claude plugin · v0.1.0 ZIP](https://github.com/sy-zygy/scoundrel-card-game/raw/refs/heads/main/downloads/scoundrel-claude-0.1.0.zip)** · [Install from source](plugins/anthropic/README.md#install-from-source) · [Source code](plugins/anthropic/scoundrel/)

**In the Claude app**

1. Download `scoundrel-claude-0.1.0.zip` from the link above and leave it zipped.
2. In [Claude on the web](https://claude.ai/customize/plugins) or the desktop app, open **Customize → Plugins → Add → Upload plugin** and choose the file.
3. Start a new chat and say **“Let’s play Scoundrel. You deal.”** For a [physical deck](#playing-with-a-physical-deck), say **“I’ll deal”** instead.

The game needs code execution. If the plugin doesn’t start, check that it’s on under **Settings → Capabilities**.

**In Claude Code**

```
/plugin install scoundrel --marketplace sy-zygy/scoundrel-card-game
```

Say **“Let’s play Scoundrel. You deal.”** or type `/scoundrel:play`. If Claude Code asks before each move, see [permission prompts](plugins/anthropic/README.md#permission-prompts-in-claude-code).

## How to play Scoundrel

Survive **44 cards** with **20 starting health**. Each room has four cards. Resolve three in any order, carry the fourth into the next room and draw up to three more. Clear every remaining card in the last room to escape.

| Suit | In the dungeon | How it works |
| --- | --- | --- |
| ♠ Spades and ♣ clubs | Monsters | Lose the monster’s rank in HP bare-handed, or reduce the damage by your weapon’s value, down to zero. J, Q, K and A count as 11, 12, 13 and 14. |
| ♦ Diamonds | Weapons | Equip the new blade and discard the old one. A fresh blade can strike any monster. |
| ♥ Hearts | Potions | Recover the card’s value up to 20 HP. Only the first potion you take in a room heals you. |

**Why does attack order matter?** In hard mode, the default, each monster you strike with the same weapon must be weaker than the last. Hit a king first and you can still strike a rat. Hit the rat first and you may find yourself boxing a king. Fighting bare-handed leaves the weapon’s limit unchanged. Say **“Allow ties”** at the start to permit equal ranks.

**Can I flee?** You can return an untouched four-card room to the bottom of the deck and draw four new cards. You can’t flee twice in a row. Fleeing leaves dungeon progress unchanged.

### Playing with a physical deck

Remove jokers, both red aces and all red jacks, queens and kings. Shuffle the remaining 44 cards. Say **“Let’s play Scoundrel. I’ll deal.”** Read out the first four cards in order. After each room, leave the fourth card face up and call out only the new draws.

### Example turn

**Room 1 · 20/20 HP**  
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥  
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥  
**Dungeon** `░░░░░░░░░░` **0%** · 44 cards left  
Unarmed · Flee yes · Plays left 3

| 2♠ | 5♦ | K♠ | 4♥ |
| :---: | :---: | :---: | :---: |
| Rat | Sabre | Mad King | Tonic |
| Hit 2 | Blade 5 | Hit 13 | +4 HP |

> “Take the sabre, strike the king with it, then drink the tonic.”

The sabre cuts the king’s damage from 13 to 8. The tonic restores 4 HP. The rat follows you into the next room, still holding the spoon. You deal three more cards.

**Room 2 · 16/20 HP**  
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥  
🟥🟥🟥🟥🟥🟥⬛⬛⬛⬛  
**Dungeon** `▋░░░░░░░░░` **7%** · 41 cards left  
5♦ Sabre · max 12 · Flee yes · Plays left 3

| 2♠ | 8♣ | 7♥ | 3♦ |
| :---: | :---: | :---: | :---: |
| Rat | Gargoyle | Draught | Dirk |
| Hit 2 | Hit 8 | +7 HP | Blade 3 |

“Max 12” means the sabre can strike a queen or lower next. The 41 cards left include the four in front of you.

## Example Gameplay

In Room 7 of *The Berserker’s Run*, the Scoundrel has 3 HP, a fresh Greatsword and no way to flee.

> **Narrator:** Ten of spades: a Cyclops hoists a stone bench over his head. King of clubs: the Mad King, thirteen. He aims a crossbow at your chest. “Hold still. I’m trying to miss the big fellow.” Four of diamonds: a Dagger on the flagstones. Five of spades: a Shade peels off the wall behind you, claws out.
>
> **Scoundrel:** *He braces the Greatsword in both hands.* “So be it.” *He charges the Cyclops, strikes, then pivots in the same motion, sweeping his blade upward at the Shade.*
>
> **Narrator:** Your Greatsword takes the Cyclops across the knees. The stone bench finishes him off. You pivot, sweeping the blade upward, and split the Shade from hem to hood. Both halves dissolve into smoke. “Well,” says the Mad King, “that does simplify the shot.”

**[View Full Gameplay](examples/berserkers-run.md)** · All 20 rooms in the cinematic edition

## Frequently asked questions

**Which AI platforms are supported?** [OpenAI](#openai) and [Anthropic](#anthropic). You can play in ChatGPT, the Codex CLI, the Claude app or Claude Code.

**Can I use a virtual deck without Python?** The virtual dealer needs a chat environment that can run Python 3 with SQLite and keep its files between turns. If that’s unavailable, you can still deal a physical deck and confirm the table as you go.

**Can I continue in a new chat?** Stay in the same chat for a run. The helper stores the shuffle and game state in temporary files on the system running Python. It makes no network calls. A new session or a cleared environment can lose the save.

**How is the score calculated?** Escape and your remaining HP is your score. Finish on a heart at full health and add its printed value. If you die, your score is the negative sum of all surviving monsters, including those on the table. The monster that dealt the fatal blow counts as defeated.

## Credits

**Sy Zygy** created this independent adaptation. **Zach Gage and Kurt Bieg** designed the original Scoundrel card game in 2011. [Read the designers’ rules (PDF)](https://www.stfj.net/art/2011/Scoundrel.pdf).

## License

The plugins, game engine, tools and documentation are available under the [MIT License](LICENSE). The license doesn’t cover the animated films in [`adventures/`](adventures/), including their artwork, audio and scripts.
