# The Berserker’s Run

[Watch the film](https://sy-zygy.github.io/scoundrel-card-game/adventures/berserkers-run/index.html) · [Screening room and offline download](https://sy-zygy.github.io/scoundrel-card-game/#film-berserkers-run) · [Shot list](screenplay.md) · [On-screen text](STORY.md)

**10 min 36 sec · Real-time Three.js animatic · WebGL 2**

A gate clicks shut. A spectator starts to clap. The Scoundrel turns to thank his audience.

This adventure follows a single hard-mode game of *Scoundrel* through twenty rooms. The choices at the table set the action on screen, right down to the sabre left on the same chipped step. Each victory with a blade limits its next strike to a weaker monster. Keep an eye on what the Scoundrel throws away.

[![The Scoundrel faces the Ash King and his spear on the royal stair.](screenshot.png)](https://sy-zygy.github.io/scoundrel-card-game/adventures/berserkers-run/index.html)

## Watching

For offline viewing, choose **Download HTML** in the screening room and open the saved file in a browser with WebGL 2. The film, stereo sound and captions are embedded. Click the picture or press Space to start. The player stops after the final fade.

| Control | Action |
| --- | --- |
| Space or click the picture | Play, pause or replay |
| Drag the timeline | Scrub, resuming on release if already playing |
| Left or right arrow | Seek one second, or five with Shift |
| Comma or period | Step backward or forward at 24 frames per second |
| `[` or `]` | Previous or next scene |
| Home or End | First or last frame |
| H or the bar icon | Toggle health bars |
| T or Aa | Toggle scene text |
| C | Toggle dialogue captions |
| M or F | Toggle mute or fullscreen |

Gold follows the Scoundrel’s health. Healing gives it a green flash. Each monster has one red bar that empties on the decisive blow. The bars and short, silent story lines start enabled. Dialogue captions start disabled.

## Rebuild the standalone film

Use Node.js 22.12 or newer with npm. From the repository root, run

```sh
cd adventures/berserkers-run
npm ci
npm run build
npm run check
```

The build uses the pinned versions of Three.js and esbuild. It writes `index.html`, `screenplay.md`, `STORY.md` and `assets/audio/dialogue.vtt`. The checks sample the 208 shots on a 24 fps grid and verify the dialogue, reading intervals, character positions, health changes and defeats. Run `npm start` to serve the player at <http://127.0.0.1:3000/>. Append `#t=95.88` to see the gallery frame.

- [Opening](src/sequence.js) and [shot directions](src/film.js) set the timing, staging, camera and sound cues. [Opening notes](src/opening.md) describe the first eight shots.
- [Story](src/story.js), [health](src/health.js) and [overlays](src/overlay.js) use the playhead time, including during backward seeks.
- [Player template](src/page.html) holds the title and gallery metadata. After updating a still or listing, follow the [gallery instructions](../README.md#publish-a-short).

### Optional audio work

The normal build uses the included mix. To edit the effects or retime dialogue, install FFmpeg, Python 3 with NumPy and SciPy, and the Node dependencies above. From this adventure folder run `python3 src/tools/mix.py`, then rebuild and test.

To regenerate the temporary voices, install `kokoro-onnx==0.4.9` and download the [Kokoro v1.0 model and voice bank](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0). Run `python3 src/tools/record.py MODEL_DIR` with `kokoro-v1.0.onnx` and `voices-v1.0.bin` in that directory before remixing. Check the new line lengths against the cut.

## Credits

A Scoundrel adventure by **Sy Zygy**, based on the card game by **Zach Gage and Kurt Bieg**. The film uses original low-poly models, scripted animation, synthesized sound effects and temporary character voices generated with Kokoro 82M v1.0. The [Three.js](https://threejs.org/) MIT license is included in the standalone HTML.
