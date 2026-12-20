---
name: rag-chunking-engineering
description: Designs structure-aware retrieval chunks with stable provenance and measured granularity. Use when choosing segmentation for a parsed document corpus. Do not use when parsing raw documents or evaluating final answer grounding.
---

# Rag Chunking Engineering

## Activation

Activate when choosing segmentation for a parsed document corpus.

Positive example: "Compare section chunks and fixed windows for a handbook."

Also applicable: "Preserve a parent section and its table context in retrieval chunks."

## When not to use

- Route "OCR scanned PDFs." to `document-parsing-ocr`.
- Route "Measure faithfulness of generated RAG answers." to `rag-evaluation`.

## Workflow

1. Inspect document structure and representative queries, then define stable chunk IDs, source offsets and metadata inheritance.
2. Compare sentence, section and window boundaries, with bounded overlap and parent-child links where needed.
3. Index controlled variants with the same embedding and retriever settings.
4. Measure retrieval recall, context size and duplication, select a versioned strategy and plan safe reindex.

## Success criteria (measurable)

- [ ] All chunks retain source revision and offsets.
- [ ] Comparisons hold retrieval settings constant.
- [ ] Recall and token footprint meet agreed thresholds.

## Guardrails

- Never split or merge across access-control boundaries; use synthetic or authorized corpora.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.llamaindex.ai/python/framework/module_guides/loading/node_parsers/
- https://developers.llamaindex.ai/python/framework/understanding/rag/loading/
