# Cosmic Skills

A modular collection of agent skills for software engineering and AI engineering.

Cosmic Skills contains **112 skills**, including the initial **58 skills** from [backend-engineering-agent-skills](https://github.com/cosmic-realm/backend-engineering-agent-skills), organized into domains. The original skill content is preserved. The frontend domain adds 26 original skills and the QA domain adds 28 original skills alongside the two existing testing skills.

## Browse skills

- [architecture](skills/architecture/) — 2 skills
- [backend](skills/backend/) — 15 skills
- [database](skills/database/) — 4 skills
- [security](skills/security/) — 5 skills
- [qa](skills/qa/) — 30 skills
- [devops](skills/devops/) — 7 skills
- [vibe-coding](skills/vibe-coding/) — 3 skills
- [shared](skills/shared/) — 3 skills
- [ai-engineering](skills/ai-engineering/) — 17 skills
- [frontend](skills/frontend/) — 26 skills

## Installation

Clone this repository and run these commands from its root with Node.js 18 or newer.

```sh
npm test
node bin/install.js --list
node bin/install.js --tool codex --pack backend --dry-run
node bin/install.js --tool codex --pack backend --dir /path/to/project
node bin/install.js --tool claude --skill agent-evaluation --dir /path/to/project
```

Use an existing project directory. The installer supports individual skills, domain and topic packs, project or global scope, dry runs, check-updates, updates, and uninstall. Original supported target paths are listed in [agent locations](docs/agent-locations.md). Live compatibility with agent versions still requires evaluation. The installer retains the previous ownership manifest to support existing installations and protects user-edited folders by default.

## Frontend pack

Install all 26 frontend skills or select a topic pack: `frontend-core`, `frontend-production`, or `frontend-advanced`. See the [frontend catalog](skills/frontend/README.md) and [research and routing notes](docs/frontend-engineering-research.md).

```sh
node bin/install.js --tool codex --pack frontend --dry-run
node bin/install.js --tool codex --pack frontend-core --dir /path/to/project
```

## QA pack

Install all 30 QA skills with the `qa` pack, or select one of four new topic packs: `qa-foundation`, `qa-automation`, `qa-api-data`, or `qa-advanced`. The existing `testing` pack retains TDD and Testcontainers. See the [QA catalog](skills/qa/README.md) and [research and routing notes](docs/qa-engineering-research.md).

```sh
node bin/install.js --tool codex --pack qa --dry-run
node bin/install.js --tool codex --pack qa-automation --dir /path/to/project
```

## Skill registry and quality

- [Registry](registry/skills.json) — canonical skill paths, descriptions, provenance and checksums.
- [Packs](packs/packs.json) — domain and original topic groups.
- [Authoring standard](docs/SKILL_AUTHORING_STANDARD.md) — skill format and routing boundaries.
- [Migration notes](docs/migration.md) — source and scope.
- [Routing fixtures](evals/routing-cases.json) — positive and negative cases for all 112 skills.
- [Contributing](CONTRIBUTING.md) — how to add skills and run validation.

## Roadmap

- Evaluate frontend and QA skills against real applications.
- Evaluate routing accuracy with actual agents.
- Verify platform-specific adapters and add Cursor support.
- Add installation workflows and versioned releases as the library matures.

MIT license.
