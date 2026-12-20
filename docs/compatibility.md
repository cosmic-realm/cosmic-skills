# Cross-platform and multi-agent compatibility (P2)

## Evidence and scope

Cosmic Skills distributes one portable [Agent Skills](https://agentskills.io/specification)
catalog (272 skills, 57 packs). Six local installer adapters are defined by
[`registry/agents.json`](../registry/agents.json). The registry records
canonical roots, documented aliases, surfaces and source URLs, not verified
vendor activation. No skill bytes, registry skill checksums, or evaluation datasets
are changed. The installer remains dependency-free; YAML is a development dependency.

Evidence levels are distinct: documented paths, offline install integrity,
native discovery, and actual activation/routing. Tests establish offline install
integrity, not native discovery or activation. Actual clients are not launched by
CI or the doctor. Record client/version, OS, surface, scope, source URL, captured
discovery result and activation evidence before changing claims. No paid live
evaluation is approved by this change.

## Client considerations

- Claude Code: personal and project scopes can have different precedence;
  managed, plugin and nested/worktree scopes are not searched by the installer.
- Codex: ancestor roots and duplicate names may affect discovery. According to
  its [documentation](https://developers.openai.com/codex/skills), CLI 0.176.0+
  omits descriptions from the initial skill list by default. Preserve descriptions
  for the specification and other clients; evaluate versions separately.
- Gemini: workspace wins over user, shared .agents wins over .gemini within a tier.
- Antigravity: the canonical global directory wins over the shared alias for
  App/CLI; the IDE also knows a legacy path. Do not migrate these automatically.
- Cursor / Grok Build: shared path is documented for the local Agents Window;
  older versions and other surfaces may need vendor-specific paths, or separate
  configuration. The doctor reports possible shadows, not actual winners.
- Copilot: the CLI supports shared aliases, but IDE and remote/cloud discovery
  differ. Project skills may be committed manually for appropriate remote
  workflows; the installer never commits or uploads them.

## Commands

```sh
node bin/install.js --list-tools
node bin/install.js --list-tools --json
node bin/install.js --tool cursor,copilot --pack frontend --dry-run
node bin/install.js --tool all-supported --skill tdd
node bin/install.js --doctor --tool all-supported --json
node bin/install.js --doctor --global --tool copilot --skill tdd
node bin/install.js --tool codex --skill tdd --uninstall --dry-run
node bin/install.js --tool codex --skill tdd --uninstall --confirm-shared-removal
```

The legacy default and `--tool all` still select four agents; `all-supported`
is opt-in. Three project roots or four global roots are used for all six.
The physical directory owns the skill, not an individual agent. The old
manifest is unchanged; no per-agent reference counts are inferred. Shared
removal requires explicit acknowledgment after a preview, even if only
one client was requested. All potential documented consumers are listed
before removing. User-edited and unmanaged files remain protected.

## Doctor

Doctor defaults to all six; use `--tool` and `--skill`/`--pack` to narrow it.
It hashes selected source assets and inspects the selected scope and documented
roots without creating directories, modifying manifests, or running agent
executables. PATH filename hints do not establish installation or authentication.
States: current, outdated, modified, unmanaged, missing, retired, unsafe.
Duplicate names within known paths for a client are reported as possible shadows,
not resolved or automatically removed. Project and global scans are separate;
run both for a broader picture. Ancestor, enterprise, plugin, custom config,
remote and cloud scopes are deliberately excluded. JSON schema version 1 is
machine-readable; exit 1 means an unsafe root or source checksum failure.
Missing agents and possible shadows are informational.

## OS and runtime

Supported LTS test policy: Node.js 22, 24, 26 (minimum engine 22).
[Node release schedule](https://nodejs.org/en/about/previous-releases).
CI requests these three versions on Ubuntu, macOS and Windows (9 jobs).
Each performs tests, evaluation validation, and a local tarball install
and CLI smoke test. No npm publication or hosted model calls.
Other runtimes, architectures, non-local filesystems, WSL/Linux-on-Windows
and remote containers need separate verification. Native Windows and WSL use
different homes; do not assume cross-OS discovery.

Git attributes preserve LF for text checkouts; hashes continue to verify raw
bytes. Case/Unicode path collisions, Windows reserved names, symbolic links
and junctions are rejected rather than silently merged. Git's portable names
do not guarantee every filesystem or client accepts an arbitrary user path.
See [Git attributes](https://git-scm.com/docs/gitattributes) and
[Windows file naming](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file).
Existing P0 transaction/recovery limitations still apply.

## Migration

1. Back up edited skill folders and manifests; switch to Node.js 22/24/26.
2. Update the repository or install from a reviewed local tarball. Never use
   forced replacement to resolve a checksum mismatch.
3. Use doctor and dry-run before opting into a new agent or global root.
4. Use `--check-updates` and `--update` for existing owned unchanged skills.
5. For shared removal add `--confirm-shared-removal` only after reviewing the
   listed consumers. Do not remove alternate roots to fix discovery without review.
6. If a checkout converted LF to CRLF, use a fresh checkout of the committed
   source with .gitattributes enabled. Do not regenerate hashes to mask the problem.
7. On unfinished transactions, stop other installers; use `--recover` for the
   same tool scope. See [security and recovery](installation-security.md).

## Adding an adapter

Add documented canonical paths and surface-specific aliases to the registry,
validate schema, extend discovery/installation/ownership and safety tests,
and provide a normalized evaluation contract that cannot infer activation from
file copies. Keep new agents opt-in so default write locations do not expand.
