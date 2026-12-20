---
name: rate-limiting-quotas
description: Designs secure API rate limits and per-tenant SaaS quotas using Redis atomic counters, token buckets, burst handling, and fair usage controls. Use for public APIs, multi-tenant backends, and paid plans. Do not use when the task is authentication flows or tenant data-isolation architecture.
---

# Rate Limiting Quotas

## Activation
Protect both individual endpoints and shared system capacity.

Positive example: “Add per-tenant Redis-backed API quotas with bursts, atomic counters, and plan-specific usage limits.”

## When not to use
- Do not activate for user login, SSO, or identity proofing; use authentication-sso.
- Do not activate for tenant database isolation and organization membership; use saas-multi-tenancy.

## Workflow
1. Identify abuse and capacity goals: brute force protection, API fairness, provider quotas, expensive operations, concurrent jobs, storage or billing entitlements.
2. Choose dimensions deliberately: IP, user, API key, tenant, route, and global capacity. Avoid using IP alone for authenticated SaaS quotas.
3. Choose fixed window, sliding window, token bucket, or leaky bucket based on burst and fairness requirements.
4. Use atomic Redis scripts/commands for distributed counters and token buckets. Define key TTLs and safe fail-open/fail-closed behaviour for Redis outage.
5. Return consistent 429 responses and `Retry-After` where meaningful. Document quota headers and reset semantics.
6. Separate rate limits (request frequency) from product entitlements (plan features/usage allowances). Enforce entitlements server-side.
7. Protect high-cost operations with concurrency limits, queue quotas and workload isolation in addition to HTTP rate limits.
8. Ensure tenant identity comes from verified authentication and membership. Do not let clients choose arbitrary quota buckets.
9. Monitor allowed/denied requests, top tenants, saturation and false positives; provide safe administrative override and audit.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Authenticated tenant identity determines tenant quota key.
- [ ] Atomic updates work across replicas.
- [ ] Burst, reset and retry semantics are documented.
- [ ] Redis outage behaviour is explicit.
- [ ] Plan entitlements are distinct from abuse throttles.
- [ ] Noisy-neighbour and global protection are both covered.

## Guardrails
Do not trust client-supplied tenant IDs for quota attribution. Do not use non-atomic GET-then-SET counters for distributed limits. Do not make critical services fail open by default without risk analysis.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://redis.io/docs/latest/develop/data-types/
- https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html
