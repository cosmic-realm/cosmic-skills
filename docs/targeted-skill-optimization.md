# Targeted skill optimization

Scope: all 284 canonical skills audited against the merged PR24 catalogue; 108 changed, 176 retained. No skills removed, no discovery descriptions changed, and no pack/profile/adapter changes. Prefer small standalone skills over a new infrastructure layer.

## Practical improvements

- Consolidate duplicated context instructions without removing task-match, bounded evidence, version-specific reference or sibling-loading safeguards.
- Clarify handoffs from event architecture to broker-specific skills, Redis caching to Streams/cluster operations, and identity integration to Keycloak. Require explicit stale-write, wrapper verification, container-outage and real-dependency test evidence where applicable.
- Advisory shortlist demotes a literal exclusion phrase of at least three normalized words below other matches; explicit operator inclusion still takes precedence. Never suppress a candidate outright, automatically activate a skill, or interpret text as authority. Lexical matching cannot resolve negation or semantic intent reliably.

## Offline measurements

| Metric | Before | After |
|---|---:|---:|
| Canonical documents | 284 | 284 |
| Document bytes | 708953 | 697685 |
| Estimated document tokens | 126170 | 123324 |
| Estimated discovery metadata tokens | 13887 | 13887 |
| Development required candidates found | 466/688 | 466/688 |
| Public held-out required candidates found | 261/324 | 261/324 |
| Development forbidden candidates | 108 | 108 |
| Public held-out forbidden candidates | 66 | 10 |

Measurements use the existing whitespace-based estimator, not a model tokenizer. Public provisional benchmark covers 2148 cases at limit 10, including 608 held-out cases; total required coverage remains unchanged by group. The held-out set is publicly available, not an independent blind evaluation. No claim of actual activation, API token savings, semantic deduplication or independently verified quality; those require separate evidence. Existing unrelated skills, checksums, public datasets and historical evidence remain intact; exact approved hash transitions are recorded in the new migration.

## Use

Start with a task-specific profile, then run an advisory shortlist with a small limit; inspect its candidates and exclusions before opening bodies. Expand only for a distinct task. Keep the complete catalogue available without loading every body. See the existing context engineering guide for CLI usage. No live evaluation or publishing is authorized by this change.
