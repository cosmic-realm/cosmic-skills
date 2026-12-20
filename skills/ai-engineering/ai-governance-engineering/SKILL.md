---
name: ai-governance-engineering
description: Creates AI system risk records, model documentation and lifecycle accountability. Use when establishing oversight and evidence for an AI system lifecycle. Do not use when implementing runtime guardrails or artifact provenance checks.
---

# Ai Governance Engineering

## Activation

Activate when establishing oversight and evidence for an AI system lifecycle.

Positive example: "Create a model risk record and accountable release process."

Also applicable: "Inventory AI use cases and map them to review and monitoring requirements."

## When not to use

- Route "Validate AI outputs before use." to `llm-guardrails`.
- Route "Verify model artifact provenance." to `ai-supply-chain-security`.

## Workflow

1. Inventory intended uses, stakeholders, owners, model and data dependencies and foreseeable harms.
2. Define risk classification, evidence requirements, escalation and acceptable residual risk with accountable reviewers.
3. Record model and system limitations, evaluation results, privacy and security controls and change criteria.
4. Schedule monitoring, incident response and periodic re-review and record decisions with owners and dates.

## Success criteria (measurable)

- [ ] Every AI system has owner, scope and risk record.
- [ ] Release evidence includes relevant limitations and evaluations.
- [ ] Open risks have owners and review dates.

## Guardrails

- Do not claim certification or legal compliance without appropriate expert assessment; protect sensitive risk records.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- https://genai.owasp.org/
