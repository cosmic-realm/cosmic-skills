---
name: ai-online-evaluation
description: Monitors production AI quality through sampled feedback and calibrated signals. Use when detecting deployed model behavior degradation. Do not use when instrumenting token traces or building offline regression datasets.
---

# Ai Online Evaluation

## Activation

Activate when detecting deployed model behavior degradation.

Positive example: "Monitor grounded-response quality across production versions."

Also applicable: "Sample user feedback and trigger review when quality drops."

## When not to use

- Route "Add model latency and token spans." to `genai-observability`.
- Route "Build initial held-out evaluation data." to `ai-evaluation-datasets`.

## Workflow

1. Define quality signals, sampling population, privacy rules and version attribution.
2. Collect minimal consented signals and sampled redacted outputs, using deterministic or calibrated checks.
3. Compare quality by cohort and release with volume-aware thresholds and human review for uncertain signals.
4. Escalate sustained degradation, create sanitized regression cases and verify remediation against baseline.

## Success criteria (measurable)

- [ ] Metrics identify version and sampling denominator.
- [ ] Privacy controls exclude sensitive payloads.
- [ ] Alerts link to an owner and validated response action.

## Guardrails

- Do not log raw customer prompts by default; sampling must respect retention, consent and tenant boundaries.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://mlflow.org/docs/latest/genai/tracing/prod-tracing/
- https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/security
