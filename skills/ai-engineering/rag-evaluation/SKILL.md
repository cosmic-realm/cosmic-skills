---
name: rag-evaluation
description: Score retrieval and answer grounding. Use when measuring RAG quality on labeled questions. Do not use when building the index.
---

# RAG Evaluation

## Activation

Positive example: Compare two retrievers at k=5 and identify unsupported claims.

## When not to use

- Do not activate for “Build a chunking pipeline.”
- Do not activate for “Evaluate tool selection.”

## Workflow

1. Freeze corpus, access scope and answerable and unanswerable questions with relevant passage IDs.
2. Compute per-query recall at k as relevant hits divided by relevant IDs. Score abstentions separately for empty labels.
3. Check each factual claim against cited passages. Compare both systems on identical questions.

## Success criteria (measurable)

- [ ] Report includes k and mean recall for answerable cases.
- [ ] Unsupported claims have question IDs.
- [ ] False answers on unanswerable cases are counted.

## Guardrails

Keep evaluation labels outside the retrieval index. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://docs.langchain.com/langsmith/evaluate-rag-tutorial
