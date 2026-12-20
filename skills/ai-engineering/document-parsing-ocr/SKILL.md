---
name: document-parsing-ocr
description: Extracts document text, layout and tables into provenance-rich intermediate records. Use when preparing PDFs or scans for search and ingestion. Do not use when selecting chunk boundaries or reasoning over images in user conversations.
---

# Document Parsing Ocr

## Activation

Activate when preparing PDFs or scans for search and ingestion.

Positive example: "Parse a scanned contract and preserve page coordinates."

Also applicable: "Extract rotated tables from PDFs while retaining cell positions."

## When not to use

- Route "Split already parsed documents into retrieval chunks." to `rag-chunking-engineering`.
- Route "Answer a question about an uploaded photo." to `multimodal-ai-engineering`.

## Workflow

1. Inventory MIME types, page counts, scans, languages and extraction quality needs.
2. Choose native text extraction or OCR with layout recognition and preserve page, span, table and parser-version metadata.
3. Quarantine malformed or low-confidence pages, enforce file limits and reconcile document/page counts.
4. Compare parsed output to labeled samples across layouts and document errors for reprocessing.

## Success criteria (measurable)

- [ ] Each output span resolves to its source page.
- [ ] Sample OCR and table accuracy are measured.
- [ ] Failed pages are recorded rather than silently dropped.

## Guardrails

- Sandbox parsing, disable active document content, never upload private files without permission.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept-layout
- https://developers.llamaindex.ai/python/framework/understanding/rag/loading/
