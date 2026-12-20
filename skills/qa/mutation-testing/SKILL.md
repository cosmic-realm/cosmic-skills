---
name: mutation-testing
description: Measures assertion effectiveness by running tests against controlled code mutations using PIT, Stryker or equivalent tooling. Use when investigating surviving mutants or strengthening weak tests. Do not use when generating input invariants or interpreting line coverage alone.
---

# Mutation Testing

## Activation

Activate when investigating surviving mutants or strengthening weak tests.

Positive example: "Run mutation tests against Java billing rules and add assertions that kill meaningful surviving mutants."

Also applicable: "Use Stryker on TypeScript validation behavior and report equivalent or unsupported mutations separately."

## When not to use

- Route "Generate many valid and invalid transaction sequences to check invariants." to `property-based-testing`.
- Route "Implement one business rule using a focused red-green-refactor loop." to `tdd`.

## Workflow

1. Select bounded code scope, runner version, baseline passing tests and relevant mutation operators; record exclusions and project-specific score policy.
2. Run mutation analysis in an isolated local or approved CI environment with resource limits; capture killed, survived, invalid and timed-out cases according to tool definitions.
3. Inspect meaningful surviving mutants against required behavior, distinguish equivalent or out-of-scope mutants, and add minimal observable assertions for genuine gaps.
4. Run normal tests and targeted mutation analysis again; compare score and individual outcomes with the same scope and configuration.
5. Report mutation metrics with denominator and exclusions, surviving risk and runtime cost; integrate selective thresholds only with documented justification.

## Success criteria (measurable)

- [ ] Baseline suite is green before the analysis and scope and tool version are recorded.
- [ ] Meaningful surviving mutants have tests, justified exclusions or explicit unresolved risks.
- [ ] Normal tests and targeted rerun results are reported with comparable mutation metrics.

## Guardrails

- Do not change production behavior merely to improve a score, add meaningless assertions or classify all surviving mutants as equivalent.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://pitest.org/
- https://stryker-mutator.io/docs/
- https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/
