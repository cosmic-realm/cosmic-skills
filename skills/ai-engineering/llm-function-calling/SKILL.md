---
name: llm-function-calling
description: Implements model function-call contracts and typed dispatch within an application. Use when connecting a model output to application functions. Do not use when integrating MCP transport or designing tool authorization policy.
---

# Llm Function Calling

## Activation

Activate when connecting a model output to application functions.

Positive example: "Expose an inventory lookup as a typed function tool."

Also applicable: "Handle malformed arguments and duplicate tool calls."

## When not to use

- Route "Build an MCP server endpoint." to `mcp-engineering`.
- Route "Design a tool permission policy." to `agent-hooks-policy`.

## Workflow

1. List allowed functions and their business invariants, input types, result size and side-effect classification.
2. Define schemas, validate arguments and identity independently of the model, and map only known names to handlers.
3. Correlate call IDs and results, deduplicate retries on side effects and return structured safe errors.
4. Simulate wrong names, invalid arguments, repeated IDs and denied writes before enabling the dispatch path.

## Success criteria (measurable)

- [ ] Invalid inputs invoke zero handlers.
- [ ] Repeated mutating call IDs create at most one effect.
- [ ] Allowed results correlate to the original tool ID.

## Guardrails

- Never dispatch arbitrary code or trust model-supplied identity; confirmation is required for consequential actions.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/function-calling
- https://genai.owasp.org/
