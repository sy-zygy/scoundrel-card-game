# The Berserker’s Run · Pixel Art Edition

[Watch the film](https://sy-zygy.github.io/scoundrel-card-game/adventures/berserkers-run-pixel-art/index.html) · [Download HTML in the screening room](https://sy-zygy.github.io/scoundrel-card-game/#film-berserkers-run-pixel-art) · [Read the screenplay](screenplay.md)

**16 min 33 sec · 20 rooms · Captions and stereo effects**

For the same run in 3D with spoken dialogue, see [the Three.js edition](../berserkers-run/).

[![The Scoundrel faces the Minotaur and Boar in the torchlit arena. A Shiv stands in the sand and an Elixir rests in a trough.](screenshot.png)](https://sy-zygy.github.io/scoundrel-card-game/adventures/berserkers-run-pixel-art/index.html)

This adventure grew out of a game of [Scoundrel](../../README.md#how-to-play-scoundrel). In the first room, the player took the Shiv, fought the Minotaur and drank the Elixir. That left the Boar on the table. In the film, you can see it slip through the gate after him.

The same idea carries through the run. Watch the cards at the bottom of the screen to see who might follow the Scoundrel down the next stair. The health bar flashes at five points or fewer, and a blade darkens as it loses its edge.

## Watch

Press **Play** to begin. The browser draws each frame on a 384 × 216 canvas in time with the sound. Captions carry the narration in blue and dialogue in plum. For offline viewing, choose **Download HTML** in the screening room and open the downloaded file in a browser. The film includes all its art, sound and fonts.

| Control | Action |
| --- | --- |
| Space or K | Play or pause |
| Gold diamonds or room menu | Jump to any room |
| `[` or `]` | Previous or next room |
| Left or right arrow | Seek five seconds |
| Shift and left or right arrow | Step one frame |
| M, C, F | Toggle sound, captions or fullscreen |

In fullscreen the player requests a screen wake lock during playback. Availability depends on the browser and power settings.

## Rebuild

Use Python 3 from the repository root. The standard library and the files in this folder are enough to rebuild the film with the included mix.

```sh
python3 adventures/berserkers-run-pixel-art/src/build.py
python3 tools/gallery.py
python3 tools/gallery.py --check
```

The first command writes [index.html](index.html). Edit the title, summary and screenshot description in [src/player.html](src/player.html). The gallery generator reads them from the built film.

### Change a scene

- [screenplay.md](screenplay.md) supplies the boards, dialogue and action cues. [timeline.py](src/timeline.py) assigns reading times and pauses. A longer line can move every later room.
- [film.js](src/film.js) stages the opening 39 seconds. [direction.py](src/direction.py) sets camera cuts, movement and combat timing. [movie.js](src/movie.js) stages the remaining rooms.
- The scripts in [src](src/) draw the characters, scenery, light and effects. The room menu and scrub bar use the same clock as the combat animation.
- [foley.py](src/foley.py) synthesizes the opening fight. [score.py](src/score.py) runs it, renders the other rooms and encodes the stereo mix. After changing timing or sound, run `python3 adventures/berserkers-run-pixel-art/src/score.py` **before** rebuilding the HTML. This optional step needs NumPy, SciPy and FFmpeg with libmp3lame.

### Check playback and refresh the still

The film checks use Python Playwright with Chromium. They use the system `chromium` when available, otherwise the Playwright installation. The screenshot script also uses Pillow. Run these commands from the repository root.

```sh
python3 adventures/berserkers-run-pixel-art/tests/player.py
python3 adventures/berserkers-run-pixel-art/tests/timeline.py
python3 adventures/berserkers-run-pixel-art/tests/full.py
python3 adventures/berserkers-run-pixel-art/tests/review.py --screenshot
```

The checks cover the controls, mobile layouts, opening fight, every animation frame, reverse seeking, card state and sound duration. The last command exports the opening frame of Room 1 as a 1280 × 720 PNG with all four cards visible. Follow the [publishing guide](../README.md#publish-a-short) to update the screening room.

## Credits

Scoundrel adventure by Sy Zygy, based on the card game by Zach Gage and Kurt Bieg. The title uses Cinzel by the Cinzel Project Authors under the [SIL Open Font License 1.1](assets/fonts/Cinzel-LICENSE.txt).
