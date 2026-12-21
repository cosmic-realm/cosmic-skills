# Cosmic Skills governance

The repository owner (`@cosmic-realm`) makes final merge, release and policy decisions.
Contributors submit a PR with evidence; reviewers disclose conflicts, verify the
exact revision and record a recommendation. A maintainer approval is not proof of
independent review. If no independent reviewer is available, record that gap rather
than self-approve or invent one. The role list does not grant GitHub permissions.

## Decision boundaries

Ordinary changes require current-base offline CI and a documented maintainer
decision. High-risk changes (security, identity, data isolation, execution permissions,
release or governance) also require a threat/impact assessment and independent
review where available; unresolved risk blocks release readiness. No automatic
dependency merging, skill removal, breaking migration, package publication, release
tag, paid/live model evaluation or repository settings change. Each needs explicit
owner authorization. A PR cannot authorize its own publication or settings change.

Proposed branch controls, **not activated**: PR-only main, no force pushes or
deletion, strict up-to-date required CI (candidate and the nine matrix jobs),
resolved review conversations, dismissal of stale approvals. Select GitHub Actions
as check source; verify exact job names and effective rules in settings. Introduce
a mandatory independent approval only after an eligible second maintainer exists;
a sole maintainer cannot approve their own PR. Preserve an explicitly documented
owner-controlled recovery path; never create bypass credentials. See
[GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets).
A CODEOWNERS file routes requests, not enforcement. No settings API is used by P6.

## Skill lifecycle

Keep canonical names, packs, activation behavior and checksums intact. Lifecycle
metadata is an advisory overlay. Active, review-required and deprecated are distinct
from review evidence. Deprecation needs an explicit decision, active replacement,
migration rationale and 90-day minimum notice before consideration of removal.
No aliases enter the canonical router and no automatic uninstallation occurs.
A separate breaking-change proposal must address packs, adapters, profiles,
routing/context datasets, evaluation regressions, compatibility and rollback.

See [maintenance engineering](docs/governance/engineering.md) for the registry,
review schedule, validation commands and operational procedure.
