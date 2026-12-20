---
name: frontend-api-integration
description: Implements typed browser HTTP clients, response mapping, cancellation, error handling and backend contract consumption. Use when wiring a frontend to REST endpoints or fixing transport-level failures. Do not use when designing backend endpoints or remote-data cache policy.
---

# Frontend API Integration

## Activation

Activate when wiring a frontend to REST endpoints or fixing transport-level failures.

Positive example: "Connect a React CRM to Spring Boot customer endpoints with typed results and normalized error states."

Also applicable: "Fix cancelled searches and distinguish unauthorized, forbidden, validation and connectivity errors."

## When not to use

- Route "Define a new backend endpoint and its OpenAPI response schema." to `api-contracts-openapi`.
- Route "Set query freshness and invalidate cached customers after mutations." to `frontend-data-fetching`.

## Workflow

1. Inspect existing API specs, base URL, auth strategy, CORS, content formats, pagination and errors; reproduce against a test or mock endpoint.
2. Reuse a configured client; encode query parameters, pass cancellation signals and check status before parsing the expected body; handle empty 204 responses.
3. Validate or map external JSON at runtime, normalize errors without losing status and correlation identifiers, and expose safe messages.
4. Coordinate authentication with frontend-authentication; use credentials only for intended origins and bounded retries only for safe or explicitly idempotent operations.
5. Test success, malformed response, 400, 401, 403, 429, network failure and abort as applicable; verify the actual server contract and UI recovery.

## Success criteria (measurable)

- [ ] Contract tests show correct method, path, headers, payload and status mapping.
- [ ] Cancelled or stale responses cannot overwrite the current view; retries have a bounded policy.
- [ ] Correct unauthorized and forbidden behavior is demonstrated without exposing secrets or raw server errors.

## Guardrails

- Do not disable CORS protections, embed credentials, automatically retry unsafe mutations or log tokens or sensitive response bodies.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
