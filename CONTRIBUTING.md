# Working on Scoundrel

Keep each platform’s installable package in `plugins/<platform>/<plugin-name>/`. The [OpenAI package](plugins/openai/scoundrel-narrator/) contains its manifest, icon, narration instructions, agent metadata and Python rules engine. The [marketplace file](.agents/plugins/marketplace.json) points directly at that package.

A future Claude package can live under `plugins/anthropic/` with its own metadata and build checks. Keep each ZIP self-contained. If multiple packages need the same engine, move its source into a shared directory and copy it into each package at build time. Avoid links to files outside an installed plugin.

## Install from source

With a compatible Codex CLI, run the following from the repository root.

```sh
codex plugin marketplace add "$PWD"
codex plugin add scoundrel-narrator@scoundrel-table
```

## Test and build the OpenAI ZIP

Use Python 3 with SQLite. The checks run offline and require no API keys.

```sh
python3 -m unittest discover -s tests -v
python3 tests/replay.py 1000
python3 tools/package.py
```

The [playtest guide](tests/PLAYTEST.md) covers voice, pacing, corrections and room displays. The replay suite compares physical and virtual play. Its scripted wins test the final rooms and scoring, so its win count is unsuitable for estimating difficulty.

The packager derives `.codex-plugin/plugin.json` from the source `plugin.json` and verifies both manifests, the skill, helper and icon before writing to `dist/`. For a new release, update the version and release notes in the source manifest, run the checks, copy the versioned ZIP into `downloads/` and update the download links in the README and site. Keep old versioned links stable.

The SHA-256 digest of [scoundrel-upload-0.2.4.zip](downloads/scoundrel-upload-0.2.4.zip) is `bf0867bcef8e71c34dc378fc0abf8e2a8c1239c1ff74091b7537540fe6b9542a`.

## Animated adventures

See [publishing an animated adventure](adventures/README.md). Standalone HTML films and gallery files stay outside the plugin ZIP.
