---
name: ai-supply-chain-security
description: Review provenance of AI artifacts. Use when admitting models, plugins or datasets. Do not use when reviewing runtime tool grants.
---

# AI Supply Chain Security

## Activation

Positive example: Gate a model release on artifact provenance.

## When not to use

- Do not activate for “Limit tool scopes.”
- Do not activate for “Measure model latency.”

## Workflow

1. Inventory origin, license, version and digest for each artifact and transitive dependency.
2. Verify attestations against approved identities and compare digests with trusted release records before loading.
3. Test mismatched bytes and unknown publishers in an isolated admission check.

## Success criteria (measurable)

- [ ] Every admitted artifact has a verified identity.
- [ ] Modified fixture is rejected.
- [ ] Previous approved digest is recorded.

## Guardrails

Do not execute untrusted loaders during review. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://slsa.dev/
