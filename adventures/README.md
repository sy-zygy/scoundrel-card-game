# Scoundrel animated adventures

Each adventure has one playable page and a folder for its source files. The [screening room](https://sy-zygy.github.io/scoundrel-card-game/) shows a still from the film with **Watch**, **Download HTML** and **View source** links. The [main README](../README.md#animated-adventures) points readers to the screening room. Individual films are listed there.

## Organize an adventure

Use a permanent, lowercase name with words separated by hyphens. For a film called *Midnight Run*, create `adventures/midnight-run/`. Keep the folder name stable so shared links keep working.

| File or folder | What goes here |
| --- | --- |
| `index.html` | The finished, standalone film with its code, art and sound embedded. This file makes the adventure appear in the gallery. |
| `screenshot.png` | A 16:9 still from the finished film. Follow the [capture steps](#capture-a-screenshot) below. |
| `gallery.json` | First publication time, plus optional animation style and runtime. The generator creates this file if needed. |
| `README.md` | The story behind the run, credits, tools, dependencies and exact steps to rebuild the standalone HTML. |
| `screenplay.md` | The edited screenplay or shot list, if available. |
| `src/` | Editable code, scene data and build scripts. |
| `assets/` | Original sprites, backgrounds, music and effects. Group them by type as needed. |

Include the source materials you have permission to share. Everything committed here is public, including working files. Remove private play transcripts, personal details, credentials, local saves and build caches before uploading.

Give the finished page a title. A short description and screenshot alt text help viewers choose an adventure. Put these fields in the HTML `<head>` and in the source template if you use one.

```html
<title>Midnight Run</title>
<meta name="description" content="One torch, two kings and a rat with remarkably good timing.">
<meta name="screenshot-alt" content="A knight faces two crowned shadows on a moonlit bridge.">
```

The screening room lists the newest adventures first. On the first build, the generator records the UTC time in `gallery.json` as `publishedAt`. Commit this file with the film and keep that timestamp when you edit the film or replace its screenshot. For a new edition, omit the timestamp so it gets its own release time. When importing an older release, set its original UTC time in the format `2026-12-20T17:26:16Z`. Releases with the same timestamp appear in filename order.

To show the style and runtime, you can start with this `gallery.json` beside the film. Use the actual running time rounded to the nearest second. Omit any unknown field.

```json
{
  "style": "3D animation",
  "durationSeconds": 636
}
```

## Capture a screenshot

1. From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1`. In a browser, open the adventure at `http://127.0.0.1:8000/adventures/midnight-run/`, substituting your folder name.
2. Play through the finished HTML. Pick a distinctive, spoiler-free frame with the characters clearly visible. Pause after the transition settles. If there is no pause control, make a local screen recording and pause the recording on the frame you want.
3. Move the pointer away and hide playback controls. Use your device’s screenshot tool to capture just the animation. Keep any in-game HUD that belongs in the scene. Exclude browser tabs, desktop UI and debug panels.
4. Aim for **1280 × 720 pixels**. Preserve the artwork’s proportions. For a different aspect ratio, keep the full frame and let the gallery fit it inside the preview. Export as PNG and save it beside the playable page as `adventures/midnight-run/screenshot.png`.
5. Describe the visible action in `screenshot-alt`. Rebuild the gallery with the steps below. Check the preview at phone size as well as desktop size.

A missing screenshot leaves the film playable with a text-only listing. The generator prints a reminder for a project folder. To replace the still, overwrite the PNG at the same path and commit the image even if the generated links stay the same.

## Publish a short

1. Open a copy of `index.html` outside its project folder and confirm the film plays offline, including its audio. The downloadable HTML needs to work on its own.
2. From the repository root, run `python3 tools/gallery.py`. It reads film metadata without running the film and rebuilds `index.html`, `sitemap.xml` and `llms.txt`. The main README is maintained separately. Run `python3 tools/gallery.py --check` to catch stale listings.
3. With the local server running, open the [local screening room](http://127.0.0.1:8000/#adventures). Confirm the screenshot, title and description. Click the picture or **Watch** to play. Try **Download HTML** and open the downloaded file offline.
4. Commit the reviewed adventure folder, including `gallery.json`, its screenshot and source, together with the three generated files. Push to `main`, then publish the same commit with `git push origin main:gh-pages`. If the branches have diverged, reconcile them before publishing.
5. After GitHub Pages deploys, check the [live screening room](https://sy-zygy.github.io/scoundrel-card-game/#adventures). Verify **Watch** opens the film, **View source** opens the project folder and the [text catalog](https://sy-zygy.github.io/scoundrel-card-game/llms.txt) lists the new entry.

## Discovery and updates

GitHub Pages serves the root of `gh-pages`. The root `.nojekyll` file keeps the standalone pages intact. Run the generator and publish both branches after adding a film.

The screening room includes static film cards and matching JSON-LD. The [sitemap](https://sy-zygy.github.io/scoundrel-card-game/sitemap.xml) lists the screening room and playable pages. The text catalog gives readers and agents a lightweight way to find the films, source files and game instructions.

The generator looks only for `adventures/<name>/index.html` and the original `adventures/<name>.html` layout. HTML inside `src/` or `assets/` never creates a second listing. A project folder without a top-level `index.html` stays out of the gallery.

Older single-file films keep their URLs and can use a matching PNG, such as `adventures/midnight-run.png` beside `adventures/midnight-run.html`. Commit the generated `adventures/midnight-run.gallery.json` alongside them. Their source link opens the HTML on GitHub. Use only one layout per name.

To update an adventure, replace its files and repeat the publishing steps. To remove a listing, remove the playable entry and regenerate both lists. Any source files left in the public repository remain accessible.
