---
name: ai-token-optimization
description: Reduces LLM token consumption and latency through prompt caching, context selection, compact outputs, model routing, and measurement. Use when optimizing AI coding or product-agent cost without degrading quality. Do not use when the task is database query tuning or JVM performance investigations.
---

# Ai Token Optimization

## Activation
Measure actual usage and quality before changing prompts or model choices.

Positive example: “Our AI backend is expensive and slow; measure token usage and reduce cost without lowering task quality.”

## When not to use
- Do not activate for optimizing a slow SQL query; use mysql-query-optimization.
- Do not activate for reducing Java CPU or memory use; use backend-performance-profiling.

## Workflow
1. Instrument input tokens, cached input tokens, output tokens, latency, retries, tool calls, and task success by workflow/model.
2. Separate stable instructions from variable user/task content. Keep stable prefixes byte-for-byte/order stable when the provider's prompt cache requires prefix matching.
3. Use progressive disclosure: metadata first, detailed skill only when relevant, references only when needed.
4. Retrieve relevant code/docs with bounded queries and line ranges. Avoid repeatedly pasting unchanged repository context.
5. Use concise structured output schemas when a machine consumes the answer; do not request verbose explanations for simple tool steps.
6. Route simple classification/formatting to smaller/cheaper models only after evaluation; reserve stronger reasoning models for complex design, ambiguous debugging, and high-risk work.
7. Cache deterministic, non-sensitive results with explicit invalidation and version keys. Never cache user-private data across tenants.
8. Batch independent tool calls only when it reduces round trips without losing required sequencing or error handling.
9. Evaluate quality on a representative test set. Compare correctness, security findings, latency and cost; reject savings that materially degrade outcomes.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Token and latency baselines recorded.
- [ ] Stable prefixes are stable where caching is supported.
- [ ] Context retrieval is relevant and bounded.
- [ ] Model routing has eval evidence.
- [ ] Cache keys include tenant/privacy scope.
- [ ] Cost improvements do not degrade task success or safety.

## Guardrails
Do not blindly truncate context, compress critical security rules, or use smaller models for high-risk decisions without evidence. Do not assume every provider caches prompts the same way. Check provider-specific cache rules and pricing as they change.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://platform.openai.com/docs/guides/prompt-caching
- https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
- https://agentskills.io/
