---
name: fastapi-engineering
description: Implements FastAPI routes, Pydantic boundaries, dependency injection, ASGI lifespan and asynchronous persistence. Use when adding or reviewing FastAPI endpoints. Do not use when the main task is Python language code or identity provider administration.
---

# Fastapi Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Build a FastAPI tenant API with request models and dependency-scoped database sessions".
Positive example: "Test FastAPI application startup and cleanup".

## When not to use
- Route "Refactor Python collections" to `python-engineering`.
- Route "Configure Keycloak realm clients" to `keycloak-engineering`.

## Workflow
1. Check installed FastAPI, Starlette, Pydantic and ASGI server versions; follow compatible model validation and serialization APIs.
2. Use routers and explicit response schemas; validate request size/types and avoid returning database objects or sensitive attributes.
3. Use dependency injection for verified principal, authorization and database session lifecycle; scope every tenant query and map errors to consistent HTTP responses.
4. Initialize shared pools in lifespan and close on exit; use async endpoints only with nonblocking I/O or isolate blocking calls.
5. Test lifespan with context-managed TestClient or equivalent async lifespan tooling; override dependencies only in tests and restore overrides. Verify OpenAPI, auth, invalid inputs, tenant isolation and connection cleanup.

## Success criteria (measurable)
- [ ] OpenAPI and response schemas match behavior.
- [ ] Cross-tenant and malformed inputs denied.
- [ ] Lifespan and connection cleanup tested.

## Guardrails
Do not treat generated docs as authorization; do not block async endpoints with synchronous I/O or expose stack traces. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://fastapi.tiangolo.com/advanced/lifespan/
- https://fastapi.tiangolo.com/advanced/testing-lifespan/
- https://fastapi.tiangolo.com/tutorial/dependencies/
