# P6 maintenance, governance and lifecycle engineering

## Scope and evidence

P6 adds no canonical skills or topic packs. The P5 snapshot in
`governance/p5-baseline.json` records the exact merged revision and SHA-256 of 385
existing canonical, tooling, evaluation, compatibility and release files.
`governance:validate` fails if one changes or disappears. A future intentional
migration must update this snapshot and related registries in a separately reviewed
PR, documenting the old and new digests. It is a local regression baseline, not a
signed attestation or a substitute for GitHub review.

The lifecycle registry covers every canonical skill exactly once. `sourceSha256`
binds to the catalog's skill-directory digest; the references are extracted verbatim
from its SKILL.md, not newly certified as authoritative. Initial owner and review
fields are null. Risk is a deterministic initial triage heuristic: security domain
or sensitive terms in the name => critical; AI, DevOps, frontend, database and vibe
coding otherwise => high; other skills => standard. It does not measure actual
vulnerability or replace human review. Changes to the heuristic need policy review.

Review intervals are 30/90/180 calendar days by risk, starting with actual review
evidence. Unknown dates have no fabricated due date and are queued now. A review
entry has reviewer (lower-case GitHub-style ID), date (UTC YYYY-MM-DD),
subjectSha256, evidence (short private-safe reference) and decision (accept or
changes-required). A sourceReview uses the same fields except version (version or
scope checked) instead of decision. Use the audit's sourceSubjectSha256, binding the
skill digest and exact URL set. Review evidence expires at the computed date and
is stale if its subject hash differs. These are operator attestations, not
authenticated identities. Source URLs are syntactically checked offline; no web
requests, API calls, commands from source text, or link resolution occur. An owner
may perform separately approved read-only documentation rechecks, record exact
versions and propose updates. Never invent evidence.

## Operating procedures

| Cadence | Action |
|---|---|
| Per PR | Preserve baseline or document approved migration; validate metadata, CI, evidence and changed paths |
| Weekly (manual) | Run health report, triage unowned/stale/critical skills, queue independent reviews |
| Monthly | Review Dependabot version/security alerts, compare upstream advisories and exact action SHAs, revalidate current-base CI |
| Quarterly | Review ownership, Node/agent documentation and runtime end-of-life dates, rollback runbook |
| Before release | Verify current release candidate, SBOM, manifest and checksums; review independent security and model evidence |

The weekly check is manual by design. Existing push and PR workflows now validate
governance in all nine environments. No new scheduled external workflow, telemetry,
live calls or automated repository-setting updates. Offline reports cannot verify
effective branch protection, current advisory coverage or CI execution; inspect
GitHub separately. Node schedule checked 2026-12-21 against
[Node.js Release WG](https://github.com/nodejs/Release/blob/main/schedule.json).
Dates are documented snapshots, not guarantees. Node 22/24/26 and Linux, macOS
and Windows are configured; native activation for every agent remains unverified.
An approaching EOL warning starts 180 days before the recorded support end.

## Dependency maintenance

Minor/patch version updates are grouped within each ecosystem; major and security
updates are reviewed separately. Verify release notes, source SHA, action runtime,
runner support, lockfile and advisory coverage. Require current-main test matrix,
candidate integrity and rollback plan before explicit approval. The P6 register
records Dependabot PRs 14–17 as pending as of the baseline, not a live PR query.
Checkout and setup-node are priority review candidates; test artifact upload and
download together (archive format, digest, missing/tampered artifact, retention).
Preserve checkout credential isolation and the release candidate's local-only
publication guard. For a later setup-node upgrade, explicitly disable automatic
package-manager caching and adjust the reviewed workflow contract. No auto-merge.
See [Dependabot options](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference).

## Independent evaluation procedure

P5 fixtures and public held-out routing cases remain visible, not blind. The P6
queue lists every fixture and routing case, prioritized by criticality, with exact
subject digests; it also lists skills awaiting review/source evidence.
For review attestations use a JSON array at `evals/local-runs/reviews.json`
(gitignored; never distribute it). Each row has kind (fixture/routing), id,
subjectSha256, reviewer (lowercase ID), date, independentAttestation (true),
conflictOfInterest (false), evidence, reason, decision (approve/reject).
Two distinct non-author approvals on the same digest yield operator-attested
consensus only; any rejection blocks consensus. Unknown identities, routing
authors and independence are not authenticated. Stale records do not count.
Keep raw evidence private; reports show only counts, IDs and digests, not text
or reviewer identities from input. A genuinely blind future set must be created
and held by independent custodians, separated by scenario family, with hashes,
access records and leakage checks; do not reuse this public held-out set as blind.
Model runs and external graders require separate approval. No scores are generated
from attestations alone.

## Commands (repository checkout with existing dev dependency)

```sh
npm ci --ignore-scripts
npm run governance:validate
npm run governance:audit
npm run governance:review-queue
npm run governance:compatibility
npm run governance:report
npm run governance:release-readiness
npm run governance:review-queue -- --reviews evals/local-runs/reviews.json
npm run governance:report -- --as-of 2026-12-21
```

JSON stdout is intended for local automation, redirect or summarize as desired.
The audit date defaults to UTC today; use --as-of for reproducible snapshots no
earlier than the documented baseline. Reports flag unknown, stale, disagreement
and blocked publication separately. Validation means structural and integrity
checks passed; it does not assert reviewed skills, fetched advisories, verified
identities or release approval. Governance commands target the checkout (not the
installed package) because they inspect CI configuration, lockfile and tests.

## Release and rollback

No version bump/tag/publication. Retain P4 exact allowlist, private manifest,
reproducible candidate, SBOMs, checksums and unsigned provenance readiness. Run
release:validate, release:build, release:verify and release:smoke to verify the
local candidate; keep the SHA and CI run URL in release decision evidence. Do not
invent signatures or real release versions. Keep prior verified artifacts privately
where permitted, confirm rollback and installer ownership behavior using release
smoke. For an issue, stop further promotions, locate affected revisions, propose a
revert PR, re-run matrix, compare manifests and notify affected operators privately.
Publication readiness stays false until separate human decisions and independent
security, quality, activation and provenance evidence are obtained.
