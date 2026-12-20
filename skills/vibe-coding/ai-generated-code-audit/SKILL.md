---
name: ai-generated-code-audit
description: Reviews AI-produced patches for fabricated behavior unnecessary code and unsupported assumptions using independent evidence. Use when auditing an AI-generated change before approval. Do not use when performing ordinary general code review or a focused security assessment.
---

# Ai Generated Code Audit

## Activation

Activate when auditing an AI-generated change before approval.

Positive example: "Audit an agent-generated feature for invented helpers and placeholder success paths."

Also applicable: "Check an AI patch for redundant framework abstractions and hallucinated calls."

## When not to use

- Route "Review an ordinary backend pull request for general correctness." to `code-review`.
- Route "Assess code specifically for vulnerabilities." to `secure-code-review`.

## Workflow

1. Read the approved task and actual diff, identify scope, changed entry points and unsupported claimed behavior.
2. Trace generated calls to real definitions and callers, highlight fake responses, dead paths, copied boilerplate and unnecessary abstractions.
3. Check relevant build and runtime evidence independently of the generating agent, route security and dependency issues to appropriate skills.
4. Report file and line, observed behavior, severity, reproduction or missing evidence, and actionable minimal fix.

## Success criteria (measurable)

- [ ] Every finding links to actual code or reproducible evidence.
- [ ] Required behavior is verified or marked unverified.
- [ ] Agent claims are not accepted solely from generated summaries.

## Guardrails

- Do not claim authorship or provenance without evidence; never run risky generated code in a privileged or production environment.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://docs.github.com/en/copilot/tutorials/review-ai-generated-code
- https://google.github.io/eng-practices/review/
