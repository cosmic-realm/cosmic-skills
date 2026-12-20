---
name: rest-api-design
description: Designs versionable, secure, consistent REST APIs with validation, pagination, problem details, idempotency, and OpenAPI contracts. Use when adding or changing HTTP endpoints. Do not use when the task is API vulnerability assessment or contract-only documentation work.
---

# Rest Api Design

## Activation
Discover existing API conventions before adding another style.

Positive example: “Design consistent REST endpoints with pagination, validation, problem details, and idempotency.”

## When not to use
- Do not activate for an API security threat review; use api-security-review.
- Do not activate for writing OpenAPI contract schemas only; use api-contracts-openapi.

## Workflow
1. Model resources and business actions explicitly; choose nouns and HTTP methods consistently.
2. Define request/response DTOs and validation rules. Never bind untrusted input directly to persistence entities.
3. Choose status codes and error bodies consistently. Prefer RFC 9457 Problem Details where supported by the stack. Avoid leaking stack traces or internal identifiers.
4. Design pagination, filtering, sorting, and field selection with bounded limits and stable ordering.
5. Make retryable write operations idempotent where duplicate execution would cause harm. Define idempotency-key scope, retention, and payload mismatch behaviour.
6. Set explicit request size, timeout, and rate limits. Validate content type and uploaded media separately.
7. Define API evolution strategy: additive changes, deprecation policy, and versioning only when necessary.
8. Publish OpenAPI and test contract compatibility.
9. Add authorization tests for each operation and object, not just authentication tests.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Request and response schemas documented.
- [ ] Validation failures use stable error structure.
- [ ] Sensitive fields never appear in responses by accident.
- [ ] Pagination and filters are bounded.
- [ ] Idempotency and retry semantics are explicit.
- [ ] Authorization is checked per action and object.

## Guardrails
Do not expose entity IDs as authorization. Do not return 200 for every outcome. Do not silently change response semantics. Do not allow unbounded page sizes, arbitrary sort expressions, or unrestricted filter grammar.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://www.rfc-editor.org/rfc/rfc9457
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html
- https://spec.openapis.org/oas/latest.html
