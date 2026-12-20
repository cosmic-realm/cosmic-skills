---
name: networking-dns-tls
description: Diagnoses host and cloud connectivity across routing, DNS, transport, TLS, reverse proxies and load balancers. Use when a service endpoint cannot be resolved or reached or has certificate errors. Do not use when the problem is Kubernetes-specific service routing or browser CORS.
---

# Networking DNS and TLS

## Activation

Activate when a service endpoint cannot be resolved or reached or has certificate errors.

Positive example: "Diagnose intermittent TLS failures between an API gateway and a service."

Also applicable: "Identify whether a failing private endpoint is DNS, routing, firewall or listener related."

## When not to use

- Route "Debug CoreDNS and pod NetworkPolicy." to `kubernetes-networking`.
- Route "Fix frontend cross-origin request handling." to `frontend-api-integration`.

## Workflow

1. Draw source, destination, resolver, route, firewall, proxy and TLS termination boundaries; record expected hostname, port and protocol.
2. Check resolver responses and TTL from the actual client network, routes and listener status, then bounded TCP connection and HTTPS checks; compare known-good path.
3. Inspect certificate chain, SAN, expiry, trust store and SNI; identify the boundary where the observed behavior diverges without disabling TLS verification.
4. Plan a scoped correction, verify both allowed and denied paths and record propagation/cache effects and rollback.

## Success criteria (measurable)

- [ ] Evidence locates the failing network layer and client vantage point.
- [ ] Hostname and trust validation succeed without bypass options.
- [ ] Expected allowed and denied connections are verified or clearly blocked from testing.

## Guardrails

- Probe only authorized hosts and ports; do not disable certificate checks or open firewalls broadly to diagnose connectivity.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://www.rfc-editor.org/rfc/rfc1035
- https://www.rfc-editor.org/rfc/rfc8446
- https://curl.se/docs/sslcerts.html
