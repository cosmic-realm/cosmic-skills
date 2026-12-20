---
name: contract-testing
description: Verifies consumer-provider compatibility using executable interaction contracts and version-aware provider verification. Use when testing service compatibility or gating independent deployments with Pact or equivalent tools. Do not use when testing endpoint functionality broadly or defining a new API specification alone.
---

# Contract Testing

## Activation

Activate when testing service compatibility or gating independent deployments with Pact or equivalent tools.

Positive example: "Verify that a Spring Boot provider still satisfies React BFF consumer contracts before release."

Also applicable: "Add a provider verification gate for an integration whose response fields evolve independently."

## When not to use

- Route "Exercise real API validation, status and persistence behavior across endpoints." to `api-functional-testing`.
- Route "Design and document the initial API schema and compatibility policy." to `api-contracts-openapi`.

## Workflow

1. Identify consumer and provider versions, interactions, required fields, matching rules, messages and release compatibility expectations.
2. Capture only the consumer's actual contract expectations with representative provider states and flexible matching for fields without fixed semantics.
3. Publish or share versioned contracts via the approved process; verify against the real provider implementation in deterministic provider states.
4. Record verification results for the corresponding consumer and provider versions; use deployment compatibility checks when broker and release workflow support them.
5. Test representative compatible and breaking contract changes and document untested functional concerns that require API or E2E checks.

## Success criteria (measurable)

- [ ] Contract identifies actual consumer requirements and matching rules without over-specifying irrelevant details.
- [ ] Provider verification executes against relevant implementation and records build or version evidence.
- [ ] Release decision uses the correct consumer-provider verification status rather than an unrelated green build.

## Guardrails

- Do not treat mocked consumer tests alone as provider compatibility, publish sensitive examples or use contracts as complete functional test coverage.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://docs.pact.io/
- https://docs.pact.io/pact_broker/can_i_deploy
