# Independent validation and execution infrastructure

This increment preserves the merged P7 tree except explicitly reviewed integration
paths (package commands/allowlist, CI, governance integration, README, changelog).
No provider client, network operation, real sandbox launch, private dataset,
verified reviewer, package signing, publication or release tag is introduced.

## Twelve workstreams

1. Onboard reviewer keys using distinct approver-signed, dated evidence references.
2. Reject duplicate identities/keys, self-approval and declared conflicts; external
   identity, authority and conflict verification remains mandatory.
3. Track per-skill source and review attestations bound to canonical content;
   critical skills need two reviewers. A signed claim does not establish truth.
4. Verify domain-separated, salted HMAC commitments in memory, without emitting
   task bytes or salt. Custodian independently freezes tasks and keeps raw
   content, verifier and oracle outside Git, CI and package artifacts.
5. Generate restricted sandbox probe arguments, never execute them. A trusted
   independently reviewed image and daemon, containment/escape probes, isolated
   grader, network broker and kill/cleanup supervisor are deployment blockers.
6. Pin agent binary, grader, image digest, runtime, settings, permissions and
   environment to the P7 experiment configuration.
7. Use existing deterministic public fixture grading, not agent-controlled tests.
   Hidden private grader execution is not implemented.
8. Reserve maximum session cost, then worst-case request cost and tokens before
   synthetic settlement; reconcile actual usage before releasing reservations.
9. Validate complete integer usage, including reasoning as part of output,
   and reject duplicates, unknown records, overages and inconsistent totals.
10. Persistent stop state; interrupted reservations remain active on restart,
    prohibiting a new session. No automatic retry or stale-lock removal.
11. Report only synthetic metrics and explicit blockers; P7 readiness remains
    blocked. No inferred independent verification or quality uplift.
12. Offline regression tests across existing Linux/macOS/Windows Node matrix.

## Operating boundaries

Run `npm run execution:validate` for preservation and readiness; run
`npm run execution:rehearse` for 144 synthetic sessions and no provider calls.
The CLI accepts no live command, credentials, arbitrary task or shell input.
The sandbox proposal is a fixed argument vector, not an executable CLI. The
probe image does not exist yet. Docker flags are not evidence of isolation.
Before approving a future live implementation, test network denial, mounted
secrets, symlinks, process limits, timeout termination, output limits, cleanup,
and hostile code on a dedicated isolated host; verify independently.

The local hash-chained journal uses exclusive locks, exclusive writes, file
fsync and directory fsync on POSIX. It is an operator-owned temporary directory,
not a distributed or adversary-resistant database. Windows directory durability
is not guaranteed. A malicious operator may truncate or rewrite it, so external
anchoring, durable external storage, provider-side quotas and an independently
verified broker are mandatory before real spend. Crash locks and incomplete
records block recovery; an operator should preserve evidence and require
fresh authorization, never delete a lock to restart automatically. No actual
provider cancellation or external budget enforcement is implemented.

Token costs use integer microUSD, round upwards, pessimistically include
non-token fees per request and reserve worst-case token rates. Uncertain usage
halts the ledger. No paid sessions are authorized by these controls.

Owners must independently verify identity/authority, source and author identity,
blind-set contamination, evidence signatures and actual sandbox controls.
No signed attestation, synthetic score, hash or policy flag is a substitute
for these checks. Do not commit actual private inputs or reviewer identity PII.

## References

- Docker CLI run: https://docs.docker.com/reference/cli/docker/container/run/
- Node filesystem: https://nodejs.org/api/fs.html
- OpenAI token counting: https://developers.openai.com/api/docs/guides/token-counting
- P7 experiment and readiness: [engineering.md](engineering.md)
