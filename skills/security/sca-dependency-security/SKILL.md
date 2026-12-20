---
name: sca-dependency-security
description: Analyzes application dependencies and known vulnerability advisories, then plans compatible remediation. Use when reviewing direct or transitive dependency CVEs or configuring software composition analysis. Do not use when verifying signed build provenance or prioritizing all asset vulnerabilities.
---

# SCA and Dependency Security

## Activation

Activate when reviewing direct or transitive dependency CVEs or configuring software composition analysis.

Positive example: "Evaluate transitive Maven dependency advisories and propose safe upgrades."

Also applicable: "Add dependency auditing to a JavaScript lockfile-based project."

## When not to use

- Route "Verify a container image provenance attestation." to `software-supply-chain-security`.
- Route "Prioritize vulnerabilities across application and infrastructure inventory." to `vulnerability-management`.

## Workflow

1. Identify ecosystems, lockfiles, resolved dependency graph, artifact versions and scanner database freshness; use supported tools and record configuration.
2. Match reported advisories to exact resolved packages and versions; examine vendor advisory, affected usage, exposure and fix availability; distinguish confirmed from uncertain matches.
3. Choose minimal compatible upgrades or dependency removal, evaluate transitive changes and release notes; run relevant tests and regenerate lockfiles/SBOM when applicable.
4. Record findings, evidence, recommended fix, owner and deadline; maintain scoped expiring exceptions and retest scanner results after remediation.

## Success criteria (measurable)

- [ ] Resolved dependency identity and advisory source/version are recorded.
- [ ] Remediation proposals include compatibility and test evidence or pending validation.
- [ ] Exceptions have rationale, owner, expiry and compensating controls.

## Guardrails

- Do not execute untrusted dependency scripts with secrets, blindly update major versions in production, or treat clean scanner output as proof of no vulnerabilities.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://owasp.org/projects/dependency-check
- https://docs.github.com/en/code-security/concepts/supply-chain-security/about-dependency-review
