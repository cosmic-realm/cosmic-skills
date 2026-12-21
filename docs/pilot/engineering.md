# P7 — Independent benchmark pilot and final release readiness

This is an **offline contract and synthetic rehearsal**, not a live runner,
a private dataset, an authenticated reviewer registry, a sandbox implementation,
a provider billing integration, or a publication workflow. No model calls,
credentials, signing of packages, release tags or publication are authorized.
The package remains private and P0–P6 remain in force. P7 uses original
synthetic P5 tasks only; no external benchmark task code/data was copied.

## Preservation and scope

The P6 baseline snapshot records the exact merged P6 commit/tree and SHA-256
of 428 of its 433 tracked files. Five integration paths are explicitly excluded
from equality: README, CHANGELOG, package.json, governance/maintenance.js and
the validation workflow. Their old hashes are recorded for review, not used
as current hashes. The original P5 snapshot is unchanged and still checks 385
files. Governance's exact command/allowlist and workflow contract are extended
only for the explicit P7 additions. The 272 skills, 57 packs, six adapters, five
profiles, all P5/P6 evidence, and all existing tests remain unchanged.

## Twelve modules and operator procedure

1. **Review evidence.** A trusted operator provides an external identity/key
   registry and signed Ed25519 envelopes for review records. Key reuse, unknown
   roles, wrong signatures, duplicate/self-review, stale hashes, conflicting
   declarations and rejection fail closed or block consensus. Two distinct
   eligible approvals are required; a supplied key is not proof of real-world
   identity, independent review or truth. External verification of identity,
   conflict, authority and review evidence is mandatory. Tests create ephemeral
   dummy evidence keys only; no release/package is signed.
2. **Private custody.** 24 slots are reserved (two per ten domains, extra
   backend, security, AI and DevOps cases). All are unassigned. A separate
   independent custodian must obtain the real tasks externally, freeze the
   manifest, create salted commitments to task/family/verifier/oracle,
   maintain access logs and separate solutions, and attest to leakage review.
   Never store raw tasks, answers, reviewer PII, keys or manifests in Git,
   CI logs, public releases or package artifacts. Use restricted external
   storage; local input is only `evals/local-runs/<name>.json`, which is
   ignored, not an access-control boundary. The validator checks exact
   commitment collisions, not semantic duplication or leakage. Salted
   commitments cannot detect cross-set overlap with different salts; the
   custodian must separately compare content/families within the trusted enclave.
3. **Real engineering tasks.** External authors must use original synthetic
   repos and realistic requirements, pin runtime/environment/source content,
   author a separate reference implementation and deterministic verifier,
   and confirm correct solutions pass, wrong/partial solutions fail,
   tests cannot be tampered with, and tasks are solvable without secret info.
   Include tenant isolation, accessibility, data integrity, regression,
   rollback, permission and retrieval requirements across domains. The
   signed custody receipt binds task design assessment, access log and
   leakage assessment digests; no real projects or solutions are generated here.
4. **Controlled experiment.** A single frozen agent/model/configuration,
   repository commit, catalog, settings, environment, permissions, dataset
   and seed. Randomized task order by seeded hash; balanced alternating arm
   order across tasks/trials. Two arms, same project/input/test/total budget,
   fresh sessions; no skill versus targeted skills. Optional larger or
   full-catalog runs are outside this plan. Public canary: 4 × 2 × 1 = 8,
   excluded from blind result. Proposed private pilot: 24 × 2 × 3 = 144.
   All plans return execution-disabled. No pricing or approval is implied.
5. **Sandbox contract.** Disposable nonprivileged execution and isolated grader,
   read-only inputs/skills, no host mounts, credentials or network, bounded
   CPU/memory/disk/processes/time. The structured contract does NOT create or
   inspect a sandbox. Future execution needs independent isolation validation,
   including provider connectivity through a least-privilege isolated broker
   outside the candidate sandbox. Never execute untrusted code on the host.
6. **Activation.** Four stage arrays: installed, discovered, loaded, applied.
   Complete coverage requires consistent containment, exact arm installation
   and trace digest. Partial/unknown coverage cannot earn credit. Provider
   events or operator annotation need independent verification; no native
   activation claims. P1 routing evaluation is distinct from constrained
   targeted-skill activation; a full-catalog false activation trial is future work.
7. **Approvals and budgets.** Plans bind integer microUSD rates, pricing digest,
   max calls/sessions/tokens/time/spend and non-token fee ceiling. Zero pricing
   is accepted only for synthetic rehearsal. Worst case rounds up and reserves
   before each planned session; unreconciled telemetry or overrun stops the
   synthetic ledger. The signed approval contract binds exact plan/dataset/
   budget, scope, nonce and UTC expiry; only simulate-only approvals are
   accepted. No live approval is accepted, even if signed. Nonce/replay and
   accounting state are in-memory simulation only: production needs durable
   atomic reserves, retries/tool fees, rate and billing verification, broker
   cancellation and reconciliation before separate authorization. No SDK,
   subprocess, network, provider call or credential read in the pilot modules.
8. **Analysis.** Planned-session success (missing/error/timeout/unobservable
   not success), complete matched wins/losses/ties, per-domain task means,
   pass-at-k/all-k, observed tokens/time/cost with completeness counts, activation
   precision and recall. Repeated trials are clustered within task; seeded
   10,000-replicate percentile bootstrap of task-level paired deltas only
   with complete evidence. Proposed +5 percentage points and lower 95%
   bound above zero, zero observed critical failures, and complete evidence
   are numerical pilot thresholds, not certification. Missing coverage
   suppresses intervals and definitive classification. 24 clusters may
   be underpowered; no universal or individual causal claim.
9. **Human calibration.** Reuse P5 seven-dimension rubric and reversed-order
   judge calibration. Independent humans must grade blind outputs and resolve
   disagreement, verify role/identity, and freeze rubric before any run.
   No LLM judge is called. A synthetic label never establishes human agreement.
10. **Quality classification.** 272 scorecards remain unverified/null,
    with mapped task and observed counts. Report candidate regression,
    incomplete or inconclusive/threshold-met-unverified at cohort level.
    No automatic skill rewrite, promotion, removal, or fabricated rating.
11. **Release evidence.** An external dossier binds exact source commit,
    candidate artifact/manifest/runtime and development SBOM/evaluation/
    rollback/provenance digests, candidate and nine unique successful matrix
    job references and role-separated signed security/release review records.
    The contract validates shape, consistency and signatures against supplied
    keys only. It does not query CI, inspect external artifacts, verify trust
    roots or authenticate provenance. Use existing release:verify on the
    exact candidate, separately verify real provenance and security reviews.
    No signing, publication, settings changes or tags.
12. **Decision gates.** All old governance blockers remain; P7 adds private
    dataset, independent review/evidence, isolation and persistent budget
    controls blockers. Offline readiness remains blocked/false regardless
    of caller-supplied dossier. Explicitly resolve pending dependency PR
    decisions and complete source/skill review evidence (57 critical first),
    then separately approve controlled evaluation and any publication.

## Commands (repository checkout only)

```sh
npm run pilot:validate
npm run pilot:plan
npm run pilot:rehearse
npm run pilot:report
npm run release:readiness
npm run pilot:plan -- --input evals/local-runs/private-plan.json
npm run pilot:review -- --input evals/local-runs/reviews.json
npm run pilot:analyze -- --input evals/local-runs/observations.json
npm run release:readiness -- --input evals/local-runs/dossier.json
```

Defaults are offline public synthetic fixture rehearsal; no fabricated private
dataset or reviewer evidence is included. Local inputs are explicit bounded
regular files under the ignored directory; no URLs or symlinks. Commands print
only local JSON, never persist private evidence or upload reports. Treat
private plan/report output as sensitive and do not paste into public logs.

Input contracts: plan input = manifest/options; review = manifest/records/trust,
optional custody envelope; analyze = plan/manifest/observations; dossier =
dossier/trust/records. See exact validators for fields. Signed envelope contains
signer, payload, signature (base64 Ed25519 signature over UTF-8 canonical JSON
with lexicographically sorted object keys). Trust entries include id, role,
publicKey (Ed25519 PEM), identityEvidenceSha256; use an externally reviewed trust
root. Do not confuse signature possession with real-world identity or authority.
UTC dates are YYYY-MM-DD; approval times are ISO milliseconds UTC.
Costs are nonnegative integer microUSD, not actual billing.

## Sources and limitations

- [SkillsBench](https://arxiv.org/abs/2602.12670): matched condition design,
  variability of curated skill effects, deterministic verifiers.
- [Anthropic agent evaluation](https://www.anthropic.com/research/demystifying-evals-for-ai-agents):
  trials, traces, outcomes and graders.
- [OpenAI evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices):
  calibrated human evaluation and task-specific metrics.
- [Coding evaluation contamination](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/),
  [task-quality audit](https://openai.com/index/separating-signal-from-noise-coding-evaluations/):
  public results and task quality are not unquestionable.
- [Inspect sandboxing](https://inspect.aisi.org.uk/sandboxing.html):
  separation of agent and scorer execution.
- [Position bias](https://arxiv.org/abs/2406.07791): balanced judge presentations.
- [SLSA provenance](https://slsa.dev/spec/v1.2/build-provenance):
  verify actual artifact provenance, not unsigned assertions.

These are methodology references, not external certification or proof
that Cosmic Skills improves model performance.
