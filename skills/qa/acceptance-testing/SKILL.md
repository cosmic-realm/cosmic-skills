---
name: acceptance-testing
description: Defines business acceptance scenarios and supports UAT with observable outcomes and traceability. Use when converting user stories into acceptance tests or validating business sign-off. Do not use when the main task is low-level edge-case generation or browser runner configuration.
---

# Acceptance Testing

## Activation

Activate when converting user stories into acceptance tests or validating business sign-off.

Positive example: "Define Given When Then acceptance tests for an organization approving a sprint release."

Also applicable: "Prepare a user acceptance checklist for a billing workflow with agreed business rules."

## When not to use

- Route "Generate all feasible decision-table and boundary cases for a validation rule." to `test-case-design`.
- Route "Implement a browser test with Playwright locators and fixtures." to `playwright-testing`.

## Workflow

1. Review the story, actor, business objective, assumptions and acceptance criteria with the responsible owner; identify ambiguous or conflicting requirements.
2. Express independent behavior examples with clear preconditions, action and observable outcome; use Gherkin where the team already uses BDD and keep implementation detail out of scenarios.
3. Add high-value alternatives and failures, including permissions or cancellation; map each scenario to a business requirement and test data.
4. Prepare a safe test environment and UAT evidence checklist; execute representative cases or document which require stakeholder execution and sign-off.
5. Record outcomes, defects, exclusions and acceptance decision owner; route missing technical checks to specialist skills.

## Success criteria (measurable)

- [ ] Each acceptance criterion has at least one observable scenario or documented clarification.
- [ ] Accepted, failed, blocked and not-run scenarios remain distinguishable with evidence.
- [ ] Any sign-off is attributed to its actual authorized owner and unresolved business risks are visible.

## Guardrails

- Do not sign off on behalf of a stakeholder, invent expected behavior or substitute a passing automation result for required business acceptance.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://cucumber.io/docs/gherkin/reference/
- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
