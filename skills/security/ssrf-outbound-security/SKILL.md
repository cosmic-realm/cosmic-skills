---
name: ssrf-outbound-security
description: Secures application-initiated network requests through destination validation, egress boundaries and controlled redirects. Use when implementing or reviewing URL fetchers and outbound service integrations. Do not use when debugging general DNS/TLS connectivity or broad API reviews.
---

# SSRF and Outbound Security

## Activation

Activate when implementing or reviewing URL fetchers and outbound service integrations.

Positive example: "Secure a document import service that fetches approved external URLs."

Also applicable: "Ensure an outbound integration cannot access unintended internal services."

## When not to use

- Route "Diagnose DNS resolution of a known backend." to `networking-dns-tls`.
- Route "Review all API authorization risks." to `api-security-review`.

## Workflow

1. Inventory code paths that initiate outbound requests and classify fixed trusted destinations versus user-influenced URLs; identify expected protocols and routing.
2. Prefer named integration routes and strict scheme, host and port allowlists; validate resolved destination against policy and ensure connection uses the validated destination, accounting for redirect and DNS behavior.
3. Apply network-level egress restrictions, timeouts, response-size limits and separate credentials; avoid forwarding authorization headers across trust boundaries.
4. Test with controlled local mock endpoints and synthetic disallowed destination classes; verify redirect behavior, bounded responses and observable denial without contacting sensitive systems.

## Success criteria (measurable)

- [ ] Outbound destinations and protocols have documented allow policy.
- [ ] Local tests verify intended allow/deny outcomes including redirects and untrusted inputs.
- [ ] Egress and resource limits are reviewed with evidence or explicit gaps.

## Guardrails

- Never probe internal metadata services or arbitrary real hosts, bypass egress controls, or fetch unapproved URLs as a test.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- https://top10proactive.owasp.org/the-top-10/c10-stop-server-side-request-forgery/
