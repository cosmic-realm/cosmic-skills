# P3: Context and token optimization

This additive layer covers all 284 canonical skills, their checksums, 58 packs,
P0 installation integrity, P1 evaluation fixtures, and P2 agent targets. Canonical
frontmatter descriptions are compact (~7,843 estimated metadata tokens across all
284 skills, down from 13,887 — 43.5% reduction), scoped workspace profiles cut
discovery metadata by ~81%–88% further, `--auto` detects project stacks
automatically, and `--mcp` provides a ~225-token on-demand MCP skill router. The default no-flag installer still selects the original four
targets and complete catalogue for backward compatibility.

## Measurement and review

```sh
npm run context:validate
npm run context:audit
node context/cli.js regenerate
```

The generated, versioned `registry/context.json` contains a row for each skill:
source and text digests, exact UTF-8 bytes, Unicode code points, whitespace-word
counts, approximate token estimates and section-level measurements/digests.
The estimate is ceiling(words × 1.35), per document/field; sums are sums of
rounded values. It is **not a provider tokenizer** (especially for code,
hyphenated names or non-English text). Metadata is exactly name + space +
description, without directory paths, tool schemas, serialization or other
installed skills. Documents and bodies are measured separately; their totals
must not be added together. Candidate body sums do not establish actual loads.

Regeneration verifies existing canonical source hashes before writing only the
context registry. Validation reconstructs every row and rejects stale content,
missing entries or modified measurements. Review output is deterministic:
section duplicates use exact trimmed content hashes, lexical description
overlaps are review candidates, and shorter candidate descriptions are proposed
for human review only. Their scope summary may be lost; do not apply before
checking routing boundaries, examples and independently reviewed cases.
Individual skills must remain usable in isolation. Repeated guardrails often
serve an important purpose. Compact documents need not be split.

See the [Agent Skills specification](https://agentskills.io/specification) for
progressive disclosure and [OpenAI skill authoring guidance](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra).
Use focused optional references only when helpful, keep activation, workflows,
measurable outcomes and safety guardrails directly in SKILL.md, validate local
reference paths, and never route through untrusted scripts automatically.

## Profiles

```sh
node bin/install.js --list-profiles
node bin/install.js --tool codex --profile java-saas --dry-run
node bin/install.js --tool codex --profile java-saas
node bin/install.js --tool codex --profile agent-rag --doctor --json
```

Profiles are explicit, additive unions of existing packs with optional `include`
and `exclude` skill refinements, not skill copies. `complete` covers the entire
catalogue; `java-saas`, `node-backend`, `python-ai-backend`, `frontend-delivery`,
`agent-rag`, and `production-platform` are starter workspace scopes. Use
`--recommend` to preview stack detection or `--auto` to install only detected
workspace skills. Combine a profile with a `--skill` subset; do not combine with
`--pack`, uninstall or recovery. Changing profiles never removes an existing skill. Use explicit P2
uninstall commands and shared-directory confirmation for intentional removals.
Existing ownership, checksum and transaction controls still apply. A profile
is not a guarantee that all tasks in the workspace are covered: broaden when
necessary and check other discoverable directories separately.

## Advisory planning

```sh
npm run context:plan -- --agent codex --profile java-saas --task "Implement tenant isolation" --limit 5 --context-window 32000 --output 4000 --system 2000 --path-overhead 500
```

All budget numbers are explicit estimates. Optional buckets: system, history,
repository, tools, output, reasoning, path overhead. Unspecified reserves are
zero and context capacity is unknown unless supplied. Select metadata mode
`name-only` or `name-description` explicitly. A client can serialize differently.
The planner includes whole candidate bodies as an illustrative upper-level
scenario, not actual selected instructions. It flags overflow but does not
modify settings, filter the native list, activate tools, or block retrieval.

Search covers the whole catalogue even when a profile is selected. Exact literal
mentions and explicit `--include name,name` are signals; explicit selection is
retained beyond the display limit. Negative overlap is a warning, not a hard
rule; related entries are suggestions from the P1 graph, never automatic
dependencies. Empty/tied/negative-overlap results require review. Increase
`--limit` (up to 284), broaden profiles, or invoke a known skill explicitly.
Prompts are data only; no prompt paths are read, commands executed, or prompt text
echoed in the report. Use synthetic task text rather than private logs.

Client assumptions are documented separately by surface and version, researched
2026-12-20. Codex 0.176.0+ can omit descriptions, Claude may omit them under
listing pressure, Gemini loads metadata before activation, Antigravity has a
shared customization budget, and Cursor/Copilot vary by surface. See the
[agent source registry](../registry/agents.json) and [compatibility](compatibility.md).
No native activation has been verified in this phase. Research on long-context
retrieval ([Liu et al., TACL 2024](https://aclanthology.org/2024.tacl-1.9/)) and
[Anthropic context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
supports evaluating relevance rather than maximizing prompt size.

## Tokenizer and usage imports

`node context/cli.js import-counts --file /local/counts.json` validates a JSON
envelope with schema_version 1, kind external-local-tokenizer-counts, tokenizer,
version, encoding, artifact_sha256, and all 284 skill rows. Each row requires
name, source_sha256, metadata_sha256, body_sha256, metadataTokens and bodyTokens.
Measure the exact strings defined in measurement.js with a separately verified
local tokenizer, e.g. a pinned [tiktoken](https://github.com/openai/tiktoken)
encoding. The importer verifies row identity and count shape; it does **not**
execute a tokenizer, download model files or authenticate claimed artifact
digests. It labels counts operator-provided and keeps estimates distinct.

`node context/cli.js import-usage --file /local/usage.json` validates schema_version
1, kind operator-imported-usage, agent, agentVersion, model, case_id, evidence_ref,
inputTokens, cachedInputTokens and outputTokens. Cached tokens are a subset of
input, not context removal. Reports omit evidence text/path and do not establish
authenticity, price, savings, or routing correctness. No collection of credentials
or remote execution occurs. Keep private artifacts outside Git; separate approval
is required for any live evaluation.

## Regression gates

```sh
npm test
npm run eval:validate
npm run context:validate
npm run context:benchmark
npm run package:smoke
```

Benchmark compares the existing P1 lexical baseline with the advisory shortlist
on the same provisional cases across development and held-out partitions.
Required hits, all-required coverage, forbidden candidates, ambiguity and
estimated metadata are reported separately. A candidate is not activation:
negative/no-skill/clarify correctness cannot be inferred from shortlist entries.
Profile coverage is hypothetical availability only. Never tune on held-out cases;
these are public, provisional drafts, not a blind or reviewed gold test.
Actual token consumption, quality, cost, latency and provider routing accuracy
remain unmeasured. Require independent label review and a separately authorized
bounded pilot before making any live optimization claims.
