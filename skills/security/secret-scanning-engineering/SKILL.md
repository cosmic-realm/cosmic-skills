---
name: secret-scanning-engineering
description: Configures repository credential detection, push protection and safe exposure-remediation workflows. Use when detecting hardcoded keys in authorized repositories or tuning secret scanning gates. Do not use when deploying a secret manager or rotating infrastructure secrets.
---

# Secret Scanning Engineering

## Activation

Activate when detecting hardcoded keys in authorized repositories or tuning secret scanning gates.

Positive example: "Configure secret scanning and synthetic test patterns on a repository."

Also applicable: "Review a reported credential exposure without printing the token."

## When not to use

- Route "Integrate workload credentials with a secret manager." to `infrastructure-secrets-management`.
- Route "Design application encryption key rotation." to `cryptography-key-management`.

## Workflow

1. Confirm repository ownership, data handling and scan scope including tracked content and approved history; select available detector and version with authorized output handling.
2. Use redaction and scoped tool permissions, configure detector patterns and precise exceptions; avoid uploading source, tokens or unredacted logs to third parties.
3. Validate detection using fake nonfunctional fixtures in a temporary branch or disposable repo; evaluate expected false positives and CI/push gate behavior.
4. For a suspected real exposure, document location and type only, privately notify the owner and coordinate authorized revocation/rotation and follow-up; history cleanup is separately approved and does not revoke credentials.

## Success criteria (measurable)

- [ ] Scanner output is redacted and scope/versions documented.
- [ ] Fake credential tests show expected detection and safe pass/fail behavior.
- [ ] Suspected real exposure has a private remediation owner and no secret value in evidence.

## Guardrails

- Never disclose, test, validate against a provider, reuse or transmit a discovered secret. Do not rewrite shared Git history or revoke live credentials without approval.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.github.com/en/code-security/concepts/secret-security/push-protection
- https://github.com/gitleaks/gitleaks
