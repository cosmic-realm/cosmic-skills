---
name: api-functional-testing
description: Verifies REST or HTTP endpoint functionality, schema, validation, errors and observable effects using existing API testing tools. Use when testing API behavior with Postman, REST Assured or an equivalent runner. Do not use when designing endpoint contracts or conducting a security assessment.
---

# API Functional Testing

## Activation

Activate when testing API behavior with Postman, REST Assured or an equivalent runner.

Positive example: "Test customer APIs for correct status, schema, pagination, invalid inputs and persisted changes."

Also applicable: "Build a reproducible Postman or REST Assured suite for a scheduled integration endpoint."

## When not to use

- Route "Define new API endpoint schemas and request contracts." to `api-contracts-openapi`.
- Route "Assess public endpoints for broken authorization, abuse and injection risks." to `api-security-review`.

## Workflow

1. Inspect the versioned API contract, environment, authentication, roles, status semantics, data model and rate limits; choose synthetic fixtures and allowed endpoints.
2. Exercise expected success and failure cases, boundary values, missing or malformed inputs and relevant pagination or idempotency; assert response status, headers, schema and meaningful content.
3. Verify persisted state or downstream effects through an approved read interface when necessary; distinguish expected errors from transport failures and ensure tests can run independently.
4. Use configured credentials from the approved secret mechanism, safe collection variables and scoped cleanup; keep sensitive bodies and tokens out of reports.
5. Execute against the declared test build, save sanitized results and correlation IDs, and trace failures to contract requirements.

## Success criteria (measurable)

- [ ] Tests assert actual status, body and relevant side effects for normal and invalid requests.
- [ ] Setup and cleanup are repeatable and no case depends implicitly on prior execution.
- [ ] Results identify endpoint, environment and failed assertion without leaking credentials.

## Guardrails

- Do not run destructive mutations against production or third parties without authorization, match only a success status or bypass backend security controls.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://rest-assured.io/docs/usage/
- https://learning.postman.com/docs/postman-cli/postman-cli-run-collection
- https://learning.postman.com/docs/collections/using-newman-cli/installing-running-newman
