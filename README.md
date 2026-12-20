<p align="center">
  <img src="plugins/openai/scoundrel-narrator/assets/icon.png" width="96" alt="A spade framing a dungeon door">
</p>

# Scoundrel Dungeon Card Game for ChatGPT

Play **Scoundrel**, a solo roguelike card game, with ChatGPT as your dungeon master. Deal a real deck of playing cards or ask for a virtual one. You make the decisions. The narrator gives each monster a personality and tracks your health, weapon, dungeon progress and score.

**[Download the ChatGPT plugin · v0.2.4](https://github.com/sy-zygy/scoundrel-card-game/raw/refs/heads/main/downloads/scoundrel-upload-0.2.4.zip)** · [How to play](#how-to-play-scoundrel) · [Animated adventures](https://sy-zygy.github.io/scoundrel-card-game/) · [Source](plugins/openai/scoundrel-narrator/)

> The king of spades draws a finger across the edge of his sword. Somewhere behind him, a rat tries the same thing with a spoon.

## How to install the Scoundrel plugin

1. Download [scoundrel-upload-0.2.4.zip](https://github.com/sy-zygy/scoundrel-card-game/raw/refs/heads/main/downloads/scoundrel-upload-0.2.4.zip) and leave it zipped. GitHub’s **Code → Download ZIP** contains the whole repository.
2. Open [ChatGPT on the web](https://chatgpt.com/), go to **Plugins → Add ZIP file** and choose the downloaded file. Complete the installation if prompted.
3. In a new chat, type **@** or select **+** and choose **Scoundrel Dungeon Card Game** by **Sy Zygy**.
4. Say or type **“Let’s play Scoundrel. You deal.”**

For a first game, try **“Teach me as we play. You deal.”** For a tabletop session, try live voice with a physical deck. You can keep your hands on the cards and call out each move.

**Missing the upload option?** Availability depends on your account and workspace permissions. See [OpenAI’s plugin guide](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt). ZIP imports are personal copies. To get an update, import the new version. Developers can also [install from source in Codex](CONTRIBUTING.md#install-from-source).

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

**Room 1 · 20/20 HP · Unarmed · 3 plays left**

| 2♠ | 5♦ | K♠ | 4♥ |
| :---: | :---: | :---: | :---: |
| Rat | Sabre | Mad King | Tonic |
| Hit 2 | Blade 5 | Hit 13 | Heal 4 |

> “Take the sabre, strike the king with it, then drink the tonic.”

The king deals 8 damage. The tonic restores 4 HP. The rat follows you into room two, still holding the spoon.

**16/20 HP · 5♦ Sabre · max 12**<br>
**Dungeon** `▋░░░░░░░░░` **7% · 41 cards left**

The weapon’s name stays beside its card. “Max 12” means the sabre can next strike a queen or lower. The remaining count includes the cards in front of you.

### Useful things to say

| Say | What happens |
| --- | --- |
| “Refresh the room.” | Show the current board again without spending a turn. |
| “Can I flee?” | Check the rule without fleeing. |
| “Just the numbers.” | Keep the board and shorten the narration. |
| “Bring back the story.” | Resume the dungeon master’s narration. |

## Animated adventures

The [Scoundrel screening room](https://sy-zygy.github.io/scoundrel-card-game/) collects standalone animated shorts based on selected games. Each **Watch** link opens the adventure directly in a browser. No ChatGPT account or plugin is needed to watch.

<!-- gallery:start -->
The first short hasn’t been released yet.
<!-- gallery:end -->

[Publish an adventure](adventures/README.md#publish-a-short)

## Frequently asked questions

**Can I use a virtual deck without Python?** The virtual dealer needs a chat environment that can run Python 3 with SQLite and keep its files between turns. If that’s unavailable, you can still deal a physical deck and confirm the table as you go.

**Can I continue in a new chat?** Stay in the same chat for a run. The helper stores the shuffle and game state in temporary files on the system running Python. It makes no network calls. A new session or a cleared environment can lose the save.

**How is the score calculated?** Escape and your remaining HP is your score. Finish on a heart at full health and add its printed value. If you die, your score is the negative sum of all surviving monsters, including those on the table. The monster that dealt the fatal blow counts as defeated.

**Is there a Claude version?** The current release is for OpenAI. The [project layout](CONTRIBUTING.md) leaves room for other AI platforms.

## Credits

**Sy Zygy** created this independent adaptation. **Zach Gage and Kurt Bieg** designed the original Scoundrel card game in 2011. [Read the designers’ rules (PDF)](https://www.stfj.net/art/2011/Scoundrel.pdf).
