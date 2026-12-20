---
name: software-supply-chain-security
description: Secures ordinary software builds and artifact admission with SBOMs, provenance, signing and verification policies. Use when reviewing build integrity or implementing artifact admission gates. Do not use when evaluating AI model provenance or managing registry retention.
---

# Software Supply Chain Security

## Activation

Activate when reviewing build integrity or implementing artifact admission gates.

Positive example: "Require trusted build provenance and signed container digests before deployment."

Also applicable: "Add SBOM and vulnerability review to a Java build release."

## When not to use

- Route "Review provenance of a downloadable model or agent plugin." to `ai-supply-chain-security`.
- Route "Set retention rules for a package registry." to `artifact-registry-management`.

## Workflow

1. Map source, dependency resolution, builder, runner trust, artifact storage and consumers; identify threat model and required provenance assurance.
2. Pin trusted build inputs, separate untrusted PR execution, create SBOM and vulnerability scan with recorded database/version, generate provenance and sign immutable digests using approved identity.
3. Verify signature, certificate identity/issuer, subject digest, provenance builder/source and policy at admission; distinguish signature validity from trust and SBOM presence from absence of vulnerabilities.
4. Test valid, unsigned, tampered and wrong-identity artifacts in sandbox; record exceptions, expiry and remediation and avoid claiming SLSA level without full evidence.

## Success criteria (measurable)

- [ ] Artifact digest is bound to verifiable provenance and expected signer identity.
- [ ] Policy rejects unsigned/tampered or wrong-identity test artifacts.
- [ ] SBOM and scanner results have version, review owner and exception policy.

## Guardrails

- Never publish credentials or bypass security admission to make a build green; avoid automatic deployment of untrusted artifacts.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://slsa.dev/spec/v1.2/tracks
- https://docs.sigstore.dev/cosign/verifying/verify/
- https://cyclonedx.org/specification/overview/
