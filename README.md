# Cosmic Skills

A modular collection of agent skills for software engineering and AI engineering.

Cosmic Skills contains **284 skills**, including the initial **58 skills** from [backend-engineering-agent-skills](https://github.com/cosmic-realm/backend-engineering-agent-skills), organized into domains. All original skill names are retained; six existing skills have targeted foundation improvements. The frontend domain adds 26 original skills, the QA domain adds 28 original skills alongside the two existing testing skills, DevOps/SRE adds 30 original skills, Cybersecurity/AppSec adds 30 original skills, Database/Data Engineering adds 36 original skills, AI/Agentic AI Engineering adds 40 original skills, and AI-Assisted Development/Vibe Coding adds 24 original skills.

## Essential technology foundation

Install the 12 focused technology skills with `node bin/install.js --tool codex --pack essential-technology-foundation`. See [coverage and boundaries](docs/essential-technology-foundation.md). The 24-task behavioral pilot is still pending.

## Browse skills

- [architecture](skills/architecture/) — 2 skills
- [backend](skills/backend/) — 22 skills
- [database](skills/database/) — 41 skills
- [security](skills/security/) — 36 skills
- [qa](skills/qa/) — 30 skills
- [devops](skills/devops/) — 37 skills
- [vibe-coding](skills/vibe-coding/) — 28 skills
- [shared](skills/shared/) — 3 skills
- [ai-engineering](skills/ai-engineering/) — 59 skills
- [frontend](skills/frontend/) — 26 skills

## Installation

Clone this repository and run these commands from its root with Node.js 22 or newer (supported LTS test lines: 22, 24 and 26).

```sh
npm ci --ignore-scripts
npm test
node bin/install.js --list
node bin/install.js --recommend --dir /path/to/project
node bin/install.js --tool codex --auto --dir /path/to/project
node bin/install.js --print-mcp-config --dir /path/to/project
node bin/install.js --tool codex --pack backend --dry-run
node bin/install.js --tool codex --pack backend --dir /path/to/project
node bin/install.js --tool claude --skill agent-evaluation --dir /path/to/project
```

### Zero-bloat activation & on-demand MCP router

To avoid loading all 284 skill descriptions into every agent turn:

1. **Auto stack detection (`--recommend` / `--auto`):** Scans `pom.xml`, `build.gradle`, `package.json`, `pyproject.toml`, `Dockerfile`, `.tf` and CI workflows in read-only mode and installs only the 8–52 skills matching your project (~85%–97% metadata reduction).
2. **Scoped workspace profiles (`--profile`):** Seven curated profiles (`java-saas`, `node-backend`, `python-ai-backend`, `frontend-delivery`, `agent-rag`, `production-platform`, and `complete`).
3. **Zero-bloat MCP router (`--mcp` / `--print-mcp-config`):** Runs a dependency-free local `stdio` MCP server exposing `search_skills`, `load_skill` (with SHA-256 verification and single-section loading), and `recommend_workspace` (~225 estimated tool-schema tokens vs ~7,843 compacted full-catalog metadata tokens, down from ~13,887 originally — **~98.4% reduction**).

Use an existing project directory. The installer supports individual skills, domain and topic packs, project or global scope, dry runs, check-updates, updates, and uninstall. The six local installer target paths are listed in [agent locations](docs/agent-locations.md). Live compatibility with agent versions still requires evaluation. The installer retains the previous ownership manifest to support existing installations and protects user-edited folders by default. Selected source checksums are verified before any install or update; unsafe paths and malformed manifests fail closed. See [installation security and recovery](docs/installation-security.md) before recovering an interrupted operation.

### Multi-agent compatibility

`--tool all` (including the default) retains the original four agents. Opt into
all six with `--tool all-supported`, or use `--tool cursor,copilot`.
Run `--list-tools` to see adapters and `--doctor --json` for read-only diagnostics.
Preview shared-directory removal before using `--uninstall --confirm-shared-removal`.
See [compatibility and migration](docs/compatibility.md), [Windows](docs/windows.md),
[macOS](docs/macos.md), and [Linux](docs/linux.md). Local installation does not
prove native agent discovery or activation.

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

## DevOps and SRE pack

The `devops` pack installs 37 dedicated DevOps skills plus the retained backend profiling skill (38 total). Select the seven overlapping topic packs `infrastructure-engineering`, `cloud-engineering`, `ci-cd-engineering`, `platform-engineering`, `kubernetes-engineering`, `devsecops-engineering` and `sre-engineering`. The existing `reliability` pack remains unchanged. See the [DevOps/SRE catalog](skills/devops/README.md) and [research and routing notes](docs/devops-sre-engineering-research.md).

```sh
node bin/install.js --tool codex --pack devops --dry-run
node bin/install.js --tool codex --pack kubernetes-engineering,sre-engineering --dir /path/to/project
```

## Cybersecurity and AppSec pack

The `security` pack installs all 35 dedicated security skills (5 retained, 30 new). Select a topic pack: `security-architecture`, `identity-access-security`, `application-vulnerability-prevention`, `data-protection-security`, `appsec-testing` or `security-operations`. Existing DevSecOps and other domain packs remain unchanged. See the [security catalog](skills/security/README.md) and [research and routing notes](docs/cybersecurity-appsec-engineering-research.md).

```sh
node bin/install.js --tool codex --pack security --dry-run
node bin/install.js --tool codex --pack identity-access-security,appsec-testing --dir /path/to/project
```

The new skills prioritize defensive, explicitly authorized workflows and synthetic evidence. Repository validation does not certify application security or grant permission for active testing.

## Database and Data Engineering pack

The `database` pack installs all 40 dedicated skills (4 retained, 36 new). Five new topic packs partition the additions: `relational-database-engineering`, `nosql-search-engineering`, `database-reliability-engineering`, `data-pipeline-engineering` and `analytics-data-platform`. The `data-engineering` aggregate installs the 15 pipeline and analytics skills. See the [database catalog](skills/database/README.md) and [research and routing notes](docs/database-data-engineering-research.md).

```sh
node bin/install.js --tool codex --pack database --dry-run
node bin/install.js --tool codex --pack relational-database-engineering,nosql-search-engineering --dir /path/to/project
node bin/install.js --tool codex --pack data-engineering --dir /path/to/project
```

Repository tests do not establish live database compatibility, migration safety, or performance; use authorized isolated verification and version-specific docs.

## AI and Agentic AI Engineering pack

The `ai-engineering` aggregate installs 59 skills (17 retained, 40 AI expansion, 2 foundation). Choose one of six topic packs: `llm-application-engineering`, `advanced-rag-engineering`, `agent-runtime-engineering`, `ai-evaluation-engineering`, `llmops-engineering`, or `ai-safety-governance`. Legacy `agent-ai` and `agent-engineering` packs retain their existing members. See the [AI catalog](skills/ai-engineering/README.md) and [research and routing notes](docs/ai-agentic-engineering-research.md).

```sh
node bin/install.js --tool codex --pack ai-engineering --dry-run
node bin/install.js --tool codex --pack advanced-rag-engineering,agent-runtime-engineering --dir /path/to/project
```

Repository tests verify skill integrity and installer behavior, not live provider compatibility, agent routing accuracy or AI safety certification.

## AI-Assisted Development and Vibe Coding pack

The `vibe-coding` aggregate installs 27 skills (3 retained, 24 new). Choose one of five topic packs: `specification-planning-engineering`, `coding-agent-workspace`, `ai-assisted-implementation`, `ai-code-verification`, or `coding-agent-evaluation`. The legacy `vibe` pack retains its existing members. See the [Vibe Coding catalog](skills/vibe-coding/README.md) and [research and routing notes](docs/vibe-coding-engineering-research.md).

```sh
node bin/install.js --tool codex --pack vibe-coding --dry-run
node bin/install.js --tool codex --pack coding-agent-workspace,ai-code-verification --dir /path/to/project
```

Repository tests verify content and installation integrity, not live client compatibility, model routing accuracy, security or productivity gains.

## Skill registry and quality

- [Registry](registry/skills.json) — canonical skill paths, descriptions, provenance and checksums.
- [Packs](packs/packs.json) — domain and original topic groups.
- [Authoring standard](docs/SKILL_AUTHORING_STANDARD.md) — skill format and routing boundaries.
- [Migration notes](docs/migration.md) — source and scope.
- [Routing fixtures](evals/routing-cases.json) — positive and negative cases for all 284 skills.
- [Contributing](CONTRIBUTING.md) — how to add skills and run validation.

## Roadmap

- Evaluate frontend, QA, DevOps/SRE, Cybersecurity/AppSec, Database/Data Engineering, AI/Agentic AI Engineering and Vibe Coding skills against real applications.
- Evaluate routing accuracy with actual agents.
- Verify native discovery and activation across all six supported adapters (Claude Code, Codex, Gemini CLI, Google Antigravity, Cursor, and GitHub Copilot).
- Add installation workflows and versioned releases as the library matures.

MIT license.

## Skill routing evaluation (offline)

The [routing evaluation framework](evals/README.md) adds an advisory routing registry, 2,064 synthetic-draft behavioral cases, trace normalization, deterministic scoring and budgeted pilot planning. The original 1,030 prompts remain intact. Run `npm run eval:validate` or `npm run eval:diagnose`; neither invokes an AI provider. Live performance is not yet measured.

## Context optimization (P3)

See [context engineering](docs/context-engineering.md) for deterministic offline
footprint measurements, additive workspace profiles, advisory planning and
optimization reviews. The complete catalogue and original installation defaults
are unchanged. All measurements are estimates unless independently imported;
no live model evaluation is performed.

```sh
npm run context:validate
npm run context:audit
node bin/install.js --list-profiles
node bin/install.js --tool codex --profile java-saas --dry-run
npm run context:plan -- --task "Implement tenant isolation" --profile java-saas
npm run context:benchmark
```

### Distribution and release candidates

The npm package is private by design until separately approved for publication.
Use `npm run release:validate` and `npm run release:smoke` for offline
validation; see [RELEASING.md](RELEASING.md) and the
[distribution engineering guide](docs/release/engineering.md) for the complete
candidate process. Release candidate preparation never publishes packages.

### Independent quality evaluation (P5)

Run `npm run quality:validate`, `npm run quality:inventory` and
`npm run quality:plan` to inspect synthetic benchmarks and the approval-required
paired evaluation plan. No live model invocation is implemented. Draft fixtures,
operator-provided reviews and offline tests are not independently verified skill
performance. See [quality evaluation engineering](docs/quality-evaluation-engineering.md).

### Maintenance and governance (P6)

Run `npm run governance:validate`, `npm run governance:report` and
`npm run governance:review-queue` from the repository checkout to inspect
284 skill lifecycle records, compatibility and review gaps. See [governance](GOVERNANCE.md)
and [maintenance engineering](docs/governance/engineering.md). Reports are offline
and advisory; no independent certification or publication authorization is implied.

### Independent benchmark pilot (P7)

Run `npm run pilot:validate`, `npm run pilot:rehearse` and
`npm run release:readiness` for offline preservation, simulation and readiness
contracts. See [P7 engineering](docs/pilot/engineering.md). The 24 private
benchmark slots are unassigned; no live execution or release is authorized.

### Independent validation execution infrastructure

Use `npm run execution:validate` and `npm run execution:rehearse` for offline
preservation, reviewer/custody contracts and a durable synthetic budget
rehearsal. Live calls, actual sandbox deployment, signing and publication are
disabled. See [execution infrastructure](docs/pilot/execution-infrastructure.md).

### Lightweight local sandbox

`npm run sandbox:validate` validates the laptop-oriented offline profile and
PR #21 preservation without contacting Docker. A separate fixed benign Docker
probe is available for explicitly approved environments; no live agent or
model access is enabled. See [local sandbox](docs/pilot/local-sandbox.md).
