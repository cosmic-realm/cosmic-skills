---
name: property-based-testing
description: Designs generated-input tests for invariants, state models and edge cases with reproducible counterexamples. Use when example tests miss broad input combinations or domain invariants need verification. Do not use when the primary task is systematic hand-designed cases or mutation score improvement.
---

# Property-Based Testing

## Activation

Activate when example tests miss broad input combinations or domain invariants need verification.

Positive example: "Use generated transactions to verify balances remain consistent across valid and invalid operation sequences."

Also applicable: "Check that serialization and parsing preserve supported values using generated edge cases."

## When not to use

- Route "Create individual boundary-value and decision-table test cases." to `test-case-design`.
- Route "Measure whether tests detect small deliberate implementation changes." to `mutation-testing`.

## Workflow

1. Identify a domain property independent of the implementation, such as conservation, idempotency or round-trip equivalence; define valid preconditions and failure behavior.
2. Choose installed tools such as fast-check or jqwik and generators for realistic inputs, edge values and invalid cases; avoid excessive discarded samples.
3. Define an oracle from the specification or reference model, and check deterministic invariants across generated inputs or command sequences.
4. Record trial count, seed and shrink path or minimal counterexample on failure; keep the minimized case as a regression fixture when meaningful.
5. Run with bounded time and input size, review generator coverage and false assumptions, and compare failure evidence with domain requirements.

## Success criteria (measurable)

- [ ] Each property has a documented invariant and explicit input domain.
- [ ] Failed properties produce reproducible seeds or minimal counterexamples and confirmed defects become regression cases.
- [ ] Trial counts, generator limits and actual results are recorded without implying exhaustive verification.

## Guardrails

- Do not use the production function as its own oracle, suppress failed generated cases or claim a finite sample proves all inputs.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://fast-check.dev/docs/introduction/what-is-property-based-testing/
- https://jqwik.net/docs/current/user-guide.html
