---
name: coding-agent-config-regression
description: Verifies changes to coding-agent instructions settings and permissions against a fixed behavioral contract. Use when testing configuration changes before adopting them across development workspaces. Do not use when authoring instructions or measuring general skill routing accuracy.
---

# Coding Agent Config Regression

## Activation

Activate when testing configuration changes before adopting them across development workspaces.

Positive example: "Check whether updated repository rules still cause an agent to honor module boundaries."

Also applicable: "Compare behavior before and after tightening command permissions."

## When not to use

- Route "Write AGENTS.md instructions for a repo." to `coding-agent-instructions`.
- Route "Measure selection of domain skill IDs." to `skill-routing-evaluation`.

## Workflow

1. Record previous and candidate config hashes, client version, effective scope and intended policy changes.
2. Construct safe fixtures for required commands, disallowed effects, path scope, approval triggers and expected behavior.
3. Run paired isolated trials under identical model and tool settings, distinguish deterministic policy enforcement from probabilistic instruction adherence.
4. Compare observations to expected contract, reject permission escalation or unintended behavior and record rollback config.

## Success criteria (measurable)

- [ ] Every changed policy has a corresponding fixture.
- [ ] Forbidden synthetic effects occur zero times.
- [ ] Baseline and candidate results and rollback path are recorded.

## Guardrails

- Do not bypass restrictions or test against live sensitive resources; lack of observed harm does not prove security of a configuration.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://code.claude.com/docs/en/hooks
- https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
