# Agent skill locations

| Agent | Project scope | Global scope | Official reference |
|---|---|---|---|
| Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` | https://antigravity.google/docs/skills/ |
| Codex | `.agents/skills/` | `~/.agents/skills/` | https://developers.openai.com/codex/skills |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview |
| Gemini CLI | `.agents/skills/` alias | `~/.agents/skills/` alias | https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/creating-skills.md |

The installer de-duplicates shared paths. On Windows, Node.js resolves home directories and path separators using the current platform. The Antigravity IDE uses its documented personal customization directory for global installation.
