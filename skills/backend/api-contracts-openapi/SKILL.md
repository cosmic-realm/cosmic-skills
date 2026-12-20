---
name: api-contracts-openapi
description: Defines and validates OpenAPI contracts for backend REST APIs, including schemas, security schemes, error responses and compatibility. Use when publishing or evolving APIs. Do not use when the task is database schema design or API vulnerability assessment.
---

# Api Contracts Openapi

## Activation
The contract should describe what clients can rely on, not mirror internal classes.

Positive example: “Publish an OpenAPI 3 contract for new endpoints and check backward compatibility.”

## When not to use
- Do not activate for internal MySQL table design without an API contract; use mysql-schema-design.
- Do not activate for reviewing endpoint vulnerabilities; use api-security-review.

## Workflow
1. Decide whether the API contract is code-first or design-first and follow the repository convention.
2. Define stable operation IDs, paths, methods, request/response schemas, validation constraints, examples and content types.
3. Document authentication schemes and scope/role requirements. Never place real credentials in examples.
4. Define reusable error schemas, preferably aligned with Problem Details where applicable.
5. Describe pagination, sorting, filtering, idempotency, rate-limit headers and retry semantics.
6. Keep API DTOs distinct from database entities and internal domain models.
7. Run OpenAPI linting and schema validation in CI. Generate clients only from reviewed, versioned contracts.
8. Compare contract changes against previous released version; flag removed fields, narrowed enums, changed requiredness, and incompatible response changes.
9. Publish versioned documentation and deprecation timelines.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] All operations have descriptions and stable IDs.
- [ ] Auth and error semantics are documented.
- [ ] Schemas do not expose persistence entities.
- [ ] Contract lint/validation runs in CI.
- [ ] Breaking changes are identified and versioned deliberately.
- [ ] Examples are safe and representative.

## Guardrails
Do not claim a field is optional if server validation requires it. Do not remove enum values or narrow accepted input without compatibility analysis. Do not expose internal stack traces in response schemas.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://spec.openapis.org/oas/latest.html
- https://swagger.io/specification/
- https://www.rfc-editor.org/rfc/rfc9457
