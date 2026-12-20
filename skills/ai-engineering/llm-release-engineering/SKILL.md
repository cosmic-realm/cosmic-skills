---
name: llm-release-engineering
description: Promotes versioned model, prompt and retrieval configurations using evidence and rollback gates. Use when releasing AI behavior changes into production. Do not use when building generic CI pipelines or authoring prompt versions.
---

# Llm Release Engineering

## Activation

Activate when releasing AI behavior changes into production.

Positive example: "Canary a model upgrade with a quality rollback threshold."

Also applicable: "Promote a new prompt and retrieval version as one release manifest."

## When not to use

- Route "Configure a generic CI build pipeline." to `ci-cd-pipeline-engineering`.
- Route "Create prompt templates and examples." to `prompt-engineering`.

## Workflow

1. Capture immutable model, prompt, tools, schema and corpus versions plus baseline metrics.
2. Require offline quality, security and compatibility gates and a restricted staged deployment plan.
3. Compare candidate and control cohorts using quality, latency, cost and safety signals with predefined stop criteria.
4. Verify rollback restores a compatible full configuration and document decision, exposure and owner.

## Success criteria (measurable)

- [ ] Every release has a reproducible manifest.
- [ ] Mandatory quality and safety gates block failures.
- [ ] Rollback is tested with compatible dependencies.

## Guardrails

- Never silently change provider data policy or release on quality scores alone when safety gates fail.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://mlflow.org/docs/latest/genai/prompt-version-mgmt/prompt-registry/
- https://mlflow.org/docs/latest/genai/tracing/prod-tracing/
