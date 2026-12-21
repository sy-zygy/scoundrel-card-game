# Working on Scoundrel

Each AI platform has its own directory under `plugins/`. Game rules, examples and animated adventures are shared across platforms.

## Install from source

The [OpenAI guide](plugins/openai/README.md#install-from-source) covers installing the plugin in Codex, running the tests and building the ChatGPT ZIP. For a normal ChatGPT installation, use the [download and setup instructions](README.md#openai). The [Claude guide](plugins/anthropic/README.md#install-from-source) covers the same steps for Claude.

Each package carries its own copy of the game engine. Change `table.py` or the rules in one package and the tests ask you to copy the change to the other.

## Add a platform

1. Put the installable package in `plugins/<platform>/<plugin-name>/`. Keep the platform’s manifest, instructions, assets and runtime dependencies together. The [Claude package](plugins/anthropic/) is an example.
2. Document platform-specific installation, testing and packaging in `plugins/<platform>/README.md`. Keep each installable ZIP self-contained.
3. Check both physical and virtual play against the [playtest guide](tests/PLAYTEST.md). Document any limitations of the new platform.
4. When the plugin is ready, add a section alongside [OpenAI](README.md#openai) and [Anthropic](README.md#anthropic) in the main README. Include the download, setup steps and a first-game prompt. Use distinct versioned filenames under `downloads/` and preserve existing download links.

## Animated adventures

See [publishing an animated adventure](adventures/README.md). Standalone HTML films and gallery files stay outside the plugin ZIP.
