# Scoundrel for OpenAI

To play in ChatGPT, follow the [ZIP installation guide](../../README.md#openai). To work on the plugin, start with the [source package](scoundrel-narrator/).

The [marketplace file](../../.agents/plugins/marketplace.json) points to this package. Its [manifest](scoundrel-narrator/plugin.json) defines the listing, the [narrator instructions](scoundrel-narrator/skills/scoundrel-narrator/SKILL.md) guide play, and the [Python helper](scoundrel-narrator/skills/scoundrel-narrator/scripts/table.py) tracks the deck, combat and score.

## Install from source

With the Codex CLI installed, run these commands from the repository root.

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

The [playtest guide](../../tests/PLAYTEST.md) covers voice, pacing, corrections and room displays. The replay suite compares physical and virtual play. Its scripted wins test the final rooms and scoring, so its win count is unsuitable for estimating difficulty.

The packager derives `.codex-plugin/plugin.json` from the source `plugin.json` and verifies both manifests, the skill, helper and icon before writing to `dist/`. For a new release, update the version and release notes in the [source manifest](scoundrel-narrator/plugin.json), run the checks, copy the versioned ZIP into `downloads/` and update the download links in the [main README](../../README.md#openai) and [gallery](../../index.html). Keep old versioned links stable.

The SHA-256 digest of [scoundrel-upload-0.2.4.zip](../../downloads/scoundrel-upload-0.2.4.zip) is `bf0867bcef8e71c34dc378fc0abf8e2a8c1239c1ff74091b7537540fe6b9542a`.
