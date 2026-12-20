---
name: llm-structured-extraction
description: Extracts typed business records from unstructured model inputs with semantic validation. Use when mapping text or documents to structured application data. Do not use when enforcing a generic output safety policy or parsing document layout.
---

# Llm Structured Extraction

## Activation

Activate when mapping text or documents to structured application data.

Positive example: "Extract invoice fields into a typed JSON record."

Also applicable: "Validate missing and contradictory fields from a model response."

## When not to use

- Route "Implement a generic output redaction policy." to `llm-guardrails`.
- Route "Extract bounding boxes and tables from scans." to `document-parsing-ocr`.

## Workflow

1. Define field types, allowed values, null or unknown semantics and source provenance.
2. Use the provider-supported schema subset, parse refusals and incomplete responses separately and validate application invariants.
3. Check values against source evidence, route ambiguous fields to review and retain redacted provenance pointers.
4. Measure exact-field accuracy and false-fill rate on fixtures with missing, malformed and conflicting facts.

## Success criteria (measurable)

- [ ] Schema-invalid records reach zero consumers.
- [ ] Unknown values remain unknown.
- [ ] Field-level accuracy and false fills are reported.

## Guardrails

- Never invent missing invoice, identity or financial values; do not commit extracted records without required review.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/structured-outputs
- https://json-schema.org/
