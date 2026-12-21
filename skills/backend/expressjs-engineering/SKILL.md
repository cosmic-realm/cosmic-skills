---
name: expressjs-engineering
description: Implements Express.js API routing, middleware, request validation, error handling and secure proxy behavior. Use when adding or debugging Express HTTP handlers. Do not use when the task is generic Node process management or FastAPI endpoints.
---

# Expressjs Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Build an Express tenant API with validated requests and error middleware".
Positive example: "Correct Express proxy trust and rate limits".

## When not to use
- Route "Fix a Node worker shutdown" to `nodejs-engineering`.
- Route "Create a FastAPI dependency" to `fastapi-engineering`.

## Workflow
1. Check installed Express major version and existing router conventions; confirm async error behavior for that version.
2. Place bounded parsers, correlation and authentication before protected routes; validate params, body and query with a schema; reject unexpected fields.
3. Authorize tenant and resource access in services using verified identity, not caller-supplied tenant headers. Use parameterized persistence.
4. Configure trust proxy only for known hops and test forwarded headers; allowlist CORS origins and map errors to safe responses via final error middleware.
5. Test authenticated and unauthenticated routes, malformed input, cross-tenant requests, async failures, rate limits and body size; use an isolated test server.

## Success criteria (measurable)
- [ ] Malformed and unauthorized requests rejected.
- [ ] Cross-tenant access negative test passes.
- [ ] Async failures use documented error contract.

## Guardrails
Never trust arbitrary forwarded headers or use unrestricted credentialed CORS; do not return stack traces or tokens. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://expressjs.com/en/advanced/best-practice-security.html
- https://expressjs.com/en/guide/error-handling.html
- https://expressjs.com/en/guide/behind-proxies.html
