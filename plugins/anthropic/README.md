# Scoundrel for Claude

To play, follow the [installation guide](../../README.md#anthropic). To work on the plugin, start with the [source package](scoundrel/).

The [marketplace file](../../.claude-plugin/marketplace.json) points to this package. Its [manifest](scoundrel/.claude-plugin/plugin.json) defines the listing, the [narrator instructions](scoundrel/skills/play/SKILL.md) guide play, and the [Python helper](scoundrel/skills/play/scripts/table.py) tracks the deck, combat and score. The [package README](scoundrel/README.md) ships with the plugin and doubles as its directory listing.

## Install from source

Run these commands from the repository root.

```sh
claude plugin marketplace add "$PWD"
claude plugin install scoundrel@scoundrel-table
```

To try local edits without installing, run `claude --plugin-dir plugins/anthropic/scoundrel`.

## Permission prompts in Claude Code

In manual mode, Claude Code asks before it runs the helper. **Avoid “don’t ask again for: python3 \*”,** which approves every Python command. Auto mode handles the prompts, or you can open `/permissions` and allow only this helper:

```
Bash(python3 */skills/play/scripts/table.py*)
```

Leave `allowed-tools` out of the skill. It makes Claude Code ask before opening the skill, and the approval lapses at the player’s next message.

## Test and build the Claude ZIP

Use Python 3 with SQLite. The checks run offline and require no API keys.

```sh
python3 -m unittest discover -s tests -v
python3 tests/replay.py 1000
claude plugin validate . --strict
python3 tools/package_claude.py
```

The engine and the “Referee the cards” rules are copied from the [OpenAI package](../openai/scoundrel-narrator/) so that each ZIP is self-contained. The tests fail if the two copies drift apart. Only the script’s entry point differs, where this package prints UTF-8 so that suits display on Windows.

Check changes to the narrator against the [playtest guide](../../tests/PLAYTEST.md). For a new release, update the version in the [manifest](scoundrel/.claude-plugin/plugin.json), run the checks, copy the versioned ZIP into `downloads/` and update the download link in the [main README](../../README.md#anthropic). Marketplace installs update only when the version changes. Keep old versioned links stable.

## How this package differs from the OpenAI one

- Claude replies to every message, so a hesitation gets one short line of atmosphere where a live voice narrator might stay silent.
- Boards and questions stay in the chat. The narrator avoids option pickers, files and artifacts.
- Voice play is untested. The narrator has instructions for it, but Anthropic’s documentation doesn’t say whether voice mode can run plugin skills.
