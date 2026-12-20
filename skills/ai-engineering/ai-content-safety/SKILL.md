---
name: ai-content-safety
description: Implements application content-safety classification and escalation workflows. Use when moderating AI inputs or outputs against a documented usage policy. Do not use when validating JSON output or reviewing general AI governance.
---

# Ai Content Safety

## Activation

Activate when moderating AI inputs or outputs against a documented usage policy.

Positive example: "Route prohibited outputs to review while permitting safe requests."

Also applicable: "Calibrate moderation thresholds using benign and unsafe synthetic labels."

## When not to use

- Route "Validate an output JSON schema." to `llm-guardrails`.
- Route "Create an organization AI risk register." to `ai-governance-engineering`.

## Workflow

1. Define policy taxonomy, intended audience, risk severity and escalation owner.
2. Choose supported classifiers or deterministic rules, normalize labels and define thresholds by severity and context.
3. Apply policy at appropriate input and output boundaries, distinguish refusals, review and safe alternatives.
4. Evaluate false positives and false negatives on representative labeled fixtures and monitor shifts after release.

## Success criteria (measurable)

- [ ] Policy categories and thresholds are documented.
- [ ] High-risk failures trigger configured escalation.
- [ ] False-block and missed-risk rates are measured.

## Guardrails

- Do not expose disturbing test content unnecessarily or infer protected traits; preserve human review for consequential decisions.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://docs.cloud.google.com/model-armor/overview
- https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
