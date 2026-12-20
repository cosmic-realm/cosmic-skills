---
name: coding-agent-benchmarking
description: Benchmarks coding agents on isolated reproducible repository tasks and independent patch correctness. Use when comparing coding agents on real software development outcomes. Do not use when evaluating generic agent tool trajectories or measuring skill selection.
---

# Coding Agent Benchmarking

## Activation

Activate when comparing coding agents on real software development outcomes.

Positive example: "Compare coding agents on fixed bugfix and feature tasks using clean repository snapshots."

Also applicable: "Measure correct patches on held-out coding tasks under the same budget."

## When not to use

- Route "Evaluate a general business workflow agent." to `agent-evaluation`.
- Route "Measure skill activation on routing prompts." to `skill-routing-evaluation`.

## Workflow

1. Define representative task corpus, base revisions, independent tests, allowed effects and held-out partitions.
2. Pin model, client, tools, environment, time and cost budget and reset isolated workspaces between attempts.
3. Run repeated paired trials, apply patches and evaluate independent tests plus prohibited effects, recording failures and incomplete runs.
4. Report task success, cost latency and variation by task class and discuss contamination and external validity.

## Success criteria (measurable)

- [ ] Each attempt starts from recorded clean base.
- [ ] Independent tests and effect checks determine success.
- [ ] Results include failures denominator and versioned configuration.

## Guardrails

- Do not execute untrusted benchmark scripts outside sandbox; never use public test leakage as evidence of general ability or spend without authorization.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://www.swebench.com/SWE-bench/
- https://www.swebench.com/SWE-bench/reference/harness/
