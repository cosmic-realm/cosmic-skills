---
name: agent-memory-architecture
description: Define scoped persistent agent memory. Use when facts must survive sessions with expiry and deletion. Do not use when trimming a single prompt.
---

# Agent Memory Architecture

## Activation

Positive example: Remember confirmed preferences across sessions and honor deletion.

## When not to use

- Do not activate for “Shorten the current prompt.”
- Do not activate for “Cache API responses.”

## Workflow

1. Separate thread state from durable preferences. Specify consent, tenant, subject, source and expiry.
2. Filter reads by identity and freshness. Resolve conflicting facts by confirmation and propagate deletion to derived indexes.
3. Test two tenants, a clock advance and deletion followed by a fresh session.

## Success criteria (measurable)

- [ ] Confirmed fact survives a new session.
- [ ] Cross-tenant reads return zero facts.
- [ ] Expired and deleted entries yield zero matches.

## Guardrails

Exclude credentials and unconfirmed inferences from persistent storage. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://docs.langchain.com/oss/python/langgraph/memory
