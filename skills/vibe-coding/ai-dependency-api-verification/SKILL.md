---
name: ai-dependency-api-verification
description: Verifies AI-proposed library identities versions imports and API signatures before adopting code. Use when checking generated code for fabricated dependencies or unsupported API calls. Do not use when scanning known dependency vulnerabilities or choosing a generic documentation source.
---

# Ai Dependency Api Verification

## Activation

Activate when checking generated code for fabricated dependencies or unsupported API calls.

Positive example: "Check whether an AI-suggested npm package actually exists and is appropriate."

Also applicable: "Verify a generated Java SDK method against the installed dependency."

## When not to use

- Route "Scan installed dependencies for CVEs." to `sca-dependency-security`.
- Route "Research current framework documentation generally." to `docs-source-verification`.

## Workflow

1. Inventory added imports and manifest or lockfile diffs, resolve standard library and import-to-package mapping for the exact runtime.
2. Check approved official registry and source identity, version, license and documented API signature before installing.
3. Prefer existing compatible dependencies, run type checks or isolated minimal compilation using approved versions.
4. Review transitive and lockfile changes and hand off vulnerability analysis to SCA when warranted.

## Success criteria (measurable)

- [ ] Every new dependency maps to approved package identity and version.
- [ ] Referenced API signatures are verified against installed or official versioned evidence.
- [ ] Unverified packages are not installed.

## Guardrails

- Never install a hallucinated, typo-similar or untrusted package to test whether it is legitimate; do not execute unknown install scripts.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen
- https://docs.github.com/en/copilot/tutorials/review-ai-generated-code
