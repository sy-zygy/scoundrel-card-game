# Scoundrel animated adventures

Each film is a self-contained HTML page based on a game of Scoundrel. The [screening room](https://sy-zygy.github.io/scoundrel-card-game/) links straight to the browser versions. To watch offline, download an individual HTML file and open it in a browser.

## Publish a short

1. Put the finished file in this folder with a permanent lowercase name like `midnight-run.html`. Keep its audio, artwork and scripts inline. Use only trusted files you have reviewed for public release.
2. Give the page a `<title>` and optionally a `<meta name="description" content="…">` in its head. The gallery reads these fields without executing the adventure.
3. From the repository root, run `python3 tools/gallery.py`. This updates both the README watch links and the gallery. No additional packages are required.
4. Preview with `python3 -m http.server 8000 --bind 127.0.0.1`. Visit [the local gallery](http://127.0.0.1:8000/), play the short, and check it on a phone-sized screen. Run `python3 tools/gallery.py --check` to verify the links are current.
5. Commit the HTML file, `README.md` at the repository root and `index.html` together. Push to `main`, then publish the same commit with `git push origin main:gh-pages`. Use a fast-forward push. If the branches have diverged, reconcile the changes first.

GitHub Pages serves the root of `gh-pages`. The root `.nojekyll` file keeps the standalone pages intact. GitHub’s file viewer displays source code, so use the published URL for each **Watch** link. The link stays stable as long as the filename stays the same.

To refresh an existing short, replace its file and repeat the build and publish steps. To retire a short, remove its file and rebuild the links.
