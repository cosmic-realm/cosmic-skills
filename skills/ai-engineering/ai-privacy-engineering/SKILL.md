---
name: ai-privacy-engineering
description: Designs AI-specific data minimization, provider controls and retention propagation. Use when handling sensitive data across prompts, traces, embeddings or training. Do not use when implementing general encryption or dataset cataloging.
---

# Ai Privacy Engineering

## Activation

Activate when handling sensitive data across prompts, traces, embeddings or training.

Positive example: "Prevent PII from reaching model logs and unauthorized providers."

Also applicable: "Propagate a deletion request through conversations and derived embeddings."

## When not to use

- Route "Design application encryption at rest." to `cryptography-key-management`.
- Route "Build a general data catalog." to `data-governance-catalog`.

## Workflow

1. Map personal data and derived artifacts across input, provider, tool, cache, trace and training boundaries.
2. Minimize and redact before transmission, enforce tenant scopes and review provider retention, residency and access policy.
3. Implement retention and deletion propagation through derived stores and audit limited metadata.
4. Test synthetic identifiers, cross-tenant access, log redaction and deletion reconciliation.

## Success criteria (measurable)

- [ ] Synthetic protected fields do not appear in unauthorized sinks.
- [ ] Cross-tenant retrieval denies data.
- [ ] Deletion evidence covers each applicable derived artifact.

## Guardrails

- Do not promise legal compliance from technical checks; never send private data to an unapproved provider or retain raw prompts by default.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- https://docs.cloud.google.com/model-armor/overview
