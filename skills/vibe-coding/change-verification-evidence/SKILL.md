---
name: change-verification-evidence
description: Assembles revision-bound build test runtime and acceptance evidence for a development change. Use when documenting what was actually verified before handing off or reviewing code. Do not use when designing QA strategy or running production-readiness assessments.
---

# Change Verification Evidence

## Activation

Activate when documenting what was actually verified before handing off or reviewing code.

Positive example: "Create an evidence manifest for a generated feature including build and runtime checks."

Also applicable: "Distinguish blocked integration tests from successful local unit tests."

## When not to use

- Route "Define whole-project test coverage strategy." to `qa-test-strategy`.
- Route "Assess production release readiness." to `production-readiness`.

## Workflow

1. Identify exact revision, workspace and expected checks from approved criteria and repository policy.
2. Run authorized checks with recorded commands, environment versions, exit codes and relevant redacted output.
3. Link each check to its criterion and classify passed failed skipped blocked or unexecuted, preserving failure details and reruns.
4. Summarize scope, residual risks and artifact locations, invalidate stale results when relevant source changes.

## Success criteria (measurable)

- [ ] Evidence identifies revision and actual command outcomes.
- [ ] Every skipped or blocked check states reason.
- [ ] Reported success is limited to observed results.

## Guardrails

- Do not invent tests, edit logs or imply a dry run proves live behavior; redact secrets and protect private artifacts.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://reproducible-builds.org/docs/perimeter/
- https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks
