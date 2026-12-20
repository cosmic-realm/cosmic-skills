---
name: artifact-registry-management
description: Manages immutable artifact identities, registry permissions, promotion and retention for container and package artifacts. Use when designing or maintaining artifact repositories and lifecycle policy. Do not use when authoring Dockerfiles or verifying provenance policy.
---

# Artifact Registry Management

## Activation

Activate when designing or maintaining artifact repositories and lifecycle policy.

Positive example: "Design registry retention and promotion for versioned container images."

Also applicable: "Audit which digest is deployed and protect it from garbage collection."

## When not to use

- Route "Create a multi-stage Dockerfile." to `devops-docker`.
- Route "Verify a build attestation and SBOM policy." to `software-supply-chain-security`.

## Workflow

1. Inventory registries, package formats, consumers, tag mutability, digest support, historical releases and access scopes.
2. Define namespace ownership, immutable version conventions, digest-based deployment, metadata and promotion between trust boundaries; prefer promotion of existing artifacts over rebuilds.
3. Model retention exclusions for deployed and rollback artifacts, legal holds and referrers; estimate impact using dry-run or inventory query.
4. Verify permissions, digest resolution, promotion equality and rollback availability; test cleanup on a disposable repository before approval.

## Success criteria (measurable)

- [ ] Deployed release maps to a verified immutable artifact identifier.
- [ ] Registry read/write permissions and retention exclusions are documented and tested.
- [ ] Cleanup simulation preserves live and rollback artifacts.

## Guardrails

- Do not delete registry packages or overwrite tags used by consumers without approval; do not expose registry tokens.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://github.com/opencontainers/distribution-spec
- https://docs.docker.com/dhi/core-concepts/digests/
