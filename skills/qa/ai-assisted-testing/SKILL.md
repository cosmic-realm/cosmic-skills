---
name: ai-assisted-testing
description: Uses generative AI to draft, review and improve software test cases, scripts, data and defect analysis with independent verification. Use when applying AI to the QA lifecycle of an existing application. Do not use when evaluating an agent's tool trajectory or measuring RAG retrieval and grounding.
---

# AI-Assisted Testing

## Activation

Activate when applying AI to the QA lifecycle of an existing application.

Positive example: "Use an AI coding assistant to propose missing CRM acceptance cases and implement independently verified tests."

Also applicable: "Review AI-generated Playwright tests for invented selectors, shallow assertions and sensitive test data."

## When not to use

- Route "Measure tool trajectories and final outcomes for an autonomous agent." to `agent-evaluation`.
- Route "Score retrieval relevance and grounded answers on labeled questions." to `rag-evaluation`.

## Workflow

1. Define testing objective, approved data sources, requirements, existing fixtures, supported tools and privacy boundary; sanitize input and scope model context to necessary material.
2. Ask for candidate tests, assumptions, edge cases and coverage mapping; treat model output as a proposal and verify expected outcomes against actual requirements or expert-approved oracles.
3. Review generated code for invented APIs, selectors, assertions, unsafe side effects and duplicate tests; run focused tests with synthetic data and confirm an intentional fault or known negative case where feasible.
4. Evaluate failures with actual logs and runtime evidence; preserve independent review of security and high-risk behavior and document unresolved uncertainties.
5. Record provenance and model or tool version where relevant, prompts or sanitized summaries, accepted and rejected outputs, executed checks and remaining gaps.

## Success criteria (measurable)

- [ ] Every accepted AI-suggested case maps to a verified requirement or risk with independently justified expected behavior.
- [ ] Generated code runs against the intended test build and evidence distinguishes executed, rejected and unverified cases.
- [ ] Sensitive inputs and credentials stay outside unapproved AI contexts; high-risk outcomes receive required review.

## Guardrails

- Do not fabricate test outcomes, use private production records without approval, auto-accept model claims or treat AI assistance as agent evaluation.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/certifications/gen-ai/
- https://istqb.org/certifications/certified-tester-ai-testing-ct-ai/
- https://developers.openai.com/api/docs/guides/evaluation-best-practices
