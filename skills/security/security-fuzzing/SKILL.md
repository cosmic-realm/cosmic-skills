---
name: security-fuzzing
description: Builds isolated local robustness tests for parsers and application input boundaries with bounded mutation and reproducibility. Use when creating local coverage-guided or generative malformed-input tests for owned code. Do not use when executing performance load tests or scanning network targets.
---

# Security Fuzzing

## Activation

Activate when creating local coverage-guided or generative malformed-input tests for owned code.

Positive example: "Create bounded local fuzz tests for a JSON parser and validation layer."

Also applicable: "Reproduce and fix a parser crash found by an authorized local fuzz run."

## When not to use

- Route "Load-test API throughput and saturation." to `performance-load-testing`.
- Route "Configure a dynamic scan of an owned staging site." to `dast-engineering`.

## Workflow

1. Select an owned local component with a clear input contract and invariants; define a harness without network access, external side effects or real credentials.
2. Use supported framework or engine, synthetic minimal seed corpus, bounded input size/runtime/memory and deterministic setup; define oracle for crash, unexpected exceptions or invariant failures.
3. Run in an isolated disposable environment, capture sanitized minimal failing input and reproducible seed, and distinguish harness failure from application defect.
4. Fix the underlying defect, add regression using harmless minimized data and rerun bounded tests; document coverage signal and limitations without extrapolating to all inputs.

## Success criteria (measurable)

- [ ] Harness cannot reach external services and has explicit resource limits.
- [ ] Failures record reproducible seed/input and expected invariant without exploit artifacts.
- [ ] Fix regression and rerun outcomes are recorded or explicitly pending.

## Guardrails

- Do not fuzz real external services, produce exploit code or weaponize crashes; do not use private/customer data as corpus.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://google.github.io/oss-fuzz/
- https://google.github.io/oss-fuzz/getting-started/new-project-guide/
