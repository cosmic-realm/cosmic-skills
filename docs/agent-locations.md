# Agent skill locations

Canonical installer adapters (local filesystem scope; researched 2026-12-20):

| Agent ID | Project | Global | Documented surface |
|---|---|---|---|
| claude | `.claude/skills/` | `~/.claude/skills/` | [Claude Code](https://code.claude.com/docs/en/skills) |
| codex | `.agents/skills/` | `~/.agents/skills/` | [Codex CLI](https://developers.openai.com/codex/skills) |
| gemini | `.agents/skills/` | `~/.agents/skills/` | [Gemini CLI](https://geminicli.com/docs/cli/skills/) |
| antigravity | `.agents/skills/` | `~/.gemini/config/skills/` | [Antigravity IDE, App, CLI](https://antigravity.google/docs/skills/) |
| cursor | `.agents/skills/` | `~/.agents/skills/` | [Cursor / Grok Build local Agents Window](https://cursor.com/docs/context/skills) |
| copilot | `.github/skills/` | `~/.copilot/skills/` | [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills), [IDE/cloud overview](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) |

The registry records additional documented discovery aliases, not destinations
automatically written by the installer. In particular, Gemini recognizes
`.gemini/skills`, Cursor/Grok Build recognizes `.cursor/skills`, and Copilot CLI
recognizes project `.agents/skills` and `.claude/skills`, plus global `.agents/skills`.
Antigravity App/CLI also read global `.agents/skills`; the standalone IDE has a
legacy global `.gemini/antigravity/skills` location. These vary by client/version.
Cursor's terminal/remote/cloud surfaces are not claimed to use the same paths.
No synchronization, account configuration, plugin, or cloud installation is performed.

See [compatibility](compatibility.md) for precedence, evidence levels and migration.
