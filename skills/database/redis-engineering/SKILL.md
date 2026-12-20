---
name: redis-engineering
description: Uses Redis data structures, TTLs, eviction, atomic operations, security, and operational controls appropriately. Use when adding Redis-backed caching, counters, sessions, or coordination. Do not use when the task is durable relational schema design or MySQL execution-plan tuning.
---

# Redis Engineering

## Activation
Confirm whether Redis is a cache, source of truth, queue, or coordination service before selecting patterns.

Positive example: “Choose Redis data structures, TTLs, eviction, and atomic operations for a cache and rate-limit counter.”

## When not to use
- Do not activate for the durable relational source-of-truth schema; use mysql-schema-design.
- Do not activate for tuning a slow MySQL query; use mysql-query-optimization.

## Workflow
1. Define the durability and consistency requirement. Prefer MySQL as system of record unless requirements explicitly justify Redis as primary storage.
2. Pick data structures that match access patterns: strings, hashes, sets, sorted sets, streams, or purpose-built structures.
3. Set key naming, namespace, ownership, serialization format, and TTL conventions. Include tenant and user scope when data varies by tenant or user.
4. Choose cache-aside/write-through strategy and define invalidation on every mutation path.
5. Prevent stampedes with bounded locks, request coalescing, jittered TTLs, or stale-while-revalidate when appropriate.
6. Use Lua/scripts or atomic commands for read-modify-write invariants; do not split an atomic operation into unsafe client round trips.
7. Configure maxmemory and eviction based on workload. Monitor hit ratio, evictions, memory fragmentation, latency, and rejected writes.
8. Secure Redis with private networking, authentication/ACLs, TLS where required, least privilege, and no public exposure.
9. Test outage behaviour: fallback, bounded retries, circuit breaker, and safe degradation.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Redis role and durability assumptions documented.
- [ ] TTL and invalidation are explicit.
- [ ] Cache keys include appropriate tenant/user/locale/version dimensions.
- [ ] Memory and eviction policy are configured.
- [ ] Redis is not exposed to untrusted networks.
- [ ] Failure of Redis does not silently corrupt source-of-truth data.

## Guardrails
Do not cache authorization decisions longer than their revocation model allows. Do not use distributed locks without expiry/fencing considerations. Do not retry Redis indefinitely during an outage.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://redis.io/docs/latest/develop/data-types/
- https://redis.io/docs/latest/reference/eviction/
- https://redis.io/docs/latest/manual/security/
