---
name: mcp-authorization-engineering
description: Implements version-aware MCP transport authorization and per-operation enforcement. Use when securing protected MCP clients and servers. Do not use when implementing MCP tool schemas or generic application login.
---

# Mcp Authorization Engineering

## Activation

Activate when securing protected MCP clients and servers.

Positive example: "Validate audience-bound access tokens for a protected MCP server."

Also applicable: "Test MCP scopes and reject token passthrough."

## When not to use

- Route "Implement a new MCP resource or tool contract." to `mcp-engineering`.
- Route "Implement application SSO." to `authentication-sso`.

## Workflow

1. Inspect negotiated MCP revision, transport and authorization metadata and identify protected resources.
2. Configure compatible OAuth flow and validate issuer, expiry, audience and scopes server-side.
3. Enforce resource and tool-level authorization with distinct downstream credentials and safe token storage.
4. Run isolated valid, expired, wrong-audience and insufficient-scope fixtures and record version-specific behavior.

## Success criteria (measurable)

- [ ] Invalid tokens reach zero protected operations.
- [ ] No downstream token passthrough occurs.
- [ ] Tests cover per-resource and tool scope denial.

## Guardrails

- Never disclose tokens, disable validation, or test against third-party systems without explicit authorization.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://modelcontextprotocol.org/docs/2026-07-28/tutorials/security/authorization
- https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/basic/authorization/security-considerations.mdx
