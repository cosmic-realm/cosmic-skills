# Skill Authoring Standard

This standard is mandatory for every skill in this repository. A larger skill catalogue is not automatically a better agent: skills must route accurately, stay small, and prove their value.

## 1. Activation description

The YAML `description` is the routing contract. It must answer: what task does this skill handle, when should it activate, and what adjacent task should not activate it? Use concrete task language and name the output or decision the skill supports. Avoid broad phrases such as “helps with backend development”.

Recommended pattern:

> `Does [specific job] for [specific scope] using [key method/output]. Use when [observable trigger]. Do not use when [nearby non-trigger].`

Keep the description specific, unique, and below 1,024 characters. The description should be sufficient for routing without reading the entire skill body.

## 2. Positive and negative routing examples

Every `SKILL.md` must include:

- At least one realistic positive example that should activate the skill.
- At least two realistic negative examples, including a nearby task that belongs to another named skill where possible.
- A clear boundary for ambiguous overlap. Prefer one primary skill and explicit handoff rather than loading every related skill.

Negative examples are not decorative. They define where the skill must stay inactive.

## 3. Measurable success criteria

Use a `## Success criteria (measurable)` checklist. Each item must be observable and binary where possible: a test passes, a config is restricted, an index is verified from an execution plan, a tenant-isolation test denies cross-tenant access, a migration has a rollback/forward plan, or an explicit trade-off is recorded. Avoid vague items such as “code is good” or “performance is better” without a baseline and measurement.

A skill is complete only when applicable criteria have evidence. Do not claim success merely because instructions were followed.

## 4. Context footprint and progressive disclosure

- Keep the `SKILL.md` body below **1,200 estimated tokens** (approximately 600 words).
- Keep the frontmatter description concise; do not turn it into a mini-manual.
- Load only one primary skill for the task; add a second only when a distinct subtask truly needs it.
- Put large examples, reference tables, and provider-specific details in separate files. Open them only when the task needs them.
- Retrieve only relevant source files and bounded documentation excerpts. Do not dump whole repositories, log files, or unrelated skill bodies into context.
- Summarize verified evidence and preserve exact paths, versions, error messages, and test results when they matter.

## 5. Skill body structure

Each skill must include the following headings in this order or an equivalent clear order:

1. `## Activation` — the primary trigger and a positive example.
2. `## When not to use` — at least two negative examples / routing boundaries.
3. `## Workflow` — a short, ordered and actionable procedure.
4. `## Success criteria (measurable)` — binary, evidence-based checks.
5. `## Guardrails` — safety, privacy, security, and destructive-action boundaries.
6. `## Context budget` — how to keep retrieval and instructions bounded.
7. `## References` — authoritative, version-aware sources.

## 6. Quality gate

Run:

```bash
npm test
```

The validator checks frontmatter, routing examples, negative boundaries, measurable checklists, context size, catalog integrity, and file hashes. `evals/routing-cases.json` holds positive and negative prompts for manual or model-assisted routing evaluations. The fixture set is a regression baseline, not proof of model performance by itself.

## 7. Evaluation targets

When evaluating a supported agent/version, record the version and run every positive and negative fixture. Initial acceptance targets:

- Positive routing recall: **at least 90%**.
- Negative routing specificity: **at least 95%** (the skill stays inactive on its negative fixtures).
- Unnecessary skills loaded per task: **no more than one**, unless the task is explicitly multi-domain.
- Success-criteria completion: **100% of applicable checks evidenced** before the agent reports completion.
- Context size: each individual skill body remains below 1,200 estimated tokens.

Do not compare agents using different prompts, tool permissions, model settings, or repository snapshots. Record false positives and missed activations as regression cases.

## Context measurements and optimization reviews

The [P3 context registry and guide](context-engineering.md) separate exact source
sizes from approximate token estimates, which do not establish provider billing.
Regenerate the derived context registry after an authorized canonical skill change
and validate it in CI. Keep core safety and routing boundaries self-contained;
section repetition or lexical similarity is not enough evidence to delete or merge
instructions. Optional profiles and advisory candidates must never narrow native
discovery without an explicit user choice.
