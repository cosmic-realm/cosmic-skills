---
name: exploratory-testing
description: Runs time-boxed investigation charters to discover behavior, defects and unknown risks. Use when testing evolving features, ambiguous requirements or areas with weak scripted coverage. Do not use when deriving a predefined set of deterministic cases or triaging a known defect.
---

# Exploratory Testing

## Activation

Activate when testing evolving features, ambiguous requirements or areas with weak scripted coverage.

Positive example: "Explore a new document preview feature for interrupted uploads, invalid files and unexpected navigation."

Also applicable: "Investigate a CRM search workflow using a charter and capture reproducible findings."

## When not to use

- Route "Create a complete boundary-value table for a specified numeric input." to `test-case-design`.
- Route "Prioritize an already reproduced customer data-loss bug." to `defect-triage`.

## Workflow

1. Define a bounded charter with target, risk, time budget, environment, data and stop conditions; note what is known and what remains uncertain.
2. Explore representative paths, variations, error recovery, permissions and state transitions; adapt the next action to observations while keeping scope bounded.
3. Record timestamped observations, inputs, screenshots or sanitized logs and the expected basis for suspected defects; separate questions from verified failures.
4. Reproduce significant findings in a fresh state and minimize steps; compare against requirement, contract or previous verified behavior.
5. Debrief coverage, risks, defects, blocked paths and follow-up deterministic cases; report tested and untested areas.

## Success criteria (measurable)

- [ ] A charter and actual exploration time and scope are recorded.
- [ ] Confirmed defects have reproducible steps and observable evidence; ambiguous behavior is separately flagged.
- [ ] Follow-up cases and unexplored risk areas are documented.

## Guardrails

- Do not claim coverage of paths that were not exercised, probe production without authorization or collect private customer data in evidence.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/
