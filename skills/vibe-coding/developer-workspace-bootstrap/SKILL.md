---
name: developer-workspace-bootstrap
description: Establishes a reproducible development workspace from repository-pinned tools and safe setup procedures. Use when preparing an isolated local development environment to build and run code. Do not use when provisioning dedicated QA environments or operating production infrastructure.
---

# Developer Workspace Bootstrap

## Activation

Activate when preparing an isolated local development environment to build and run code.

Positive example: "Bootstrap a Spring Boot and React workspace using project lockfiles."

Also applicable: "Verify fresh developer setup without relying on undocumented global dependencies."

## When not to use

- Route "Provision a dedicated shared QA environment." to `test-environment-management`.
- Route "Design production cloud networking." to `cloud-infrastructure-architecture`.

## Workflow

1. Inspect toolchain versions, package managers, lockfiles, container definitions and CI before installing anything.
2. Document prerequisites and safe scoped setup commands, use approved package sources and dummy environment settings.
3. Initialize an isolated workspace without altering existing user files or global state unnecessarily.
4. Run documented build and representative smoke tests, record versions and distinguish environmental blockers from code defects.

## Success criteria (measurable)

- [ ] Toolchain and dependency versions match project requirements.
- [ ] Fresh setup has repeatable commands and smoke-test results.
- [ ] Missing secrets or services are explicitly reported.

## Guardrails

- Do not run unreviewed installers or install invented packages, and never copy production credentials into development.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://reproducible-builds.org/docs/perimeter/
- https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
