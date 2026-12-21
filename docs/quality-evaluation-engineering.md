# P5: independent skill quality and behavioral evaluation

This phase supplies **evaluation infrastructure**, not verified skill ratings. 24 public draft scenarios span the ten registry domains; each has a task prompt, input data, mapped skill, trusted deterministic verifier, and critical-failure flag. The reference functions are in source, so these are development fixtures, not hidden tests or full framework integrations. No external agent or model is called, no generated program is executed, and no public release is made.

## Twelve areas
1. Inventory maps all 272 skills to routing coverage, legacy outcomes, source SHA and available benchmark tasks. Unmeasured scores are null.
2. Review accepts two distinct operator-attested reviewers with evidence and exact subject hash. Reject/conflict blocks consensus. Identities are not authenticated; reviewer provenance must be independently checked outside code. Routing author identity is unavailable, so reviewers must attest independence. Do not modify generated P1 labels from these records.
3. Dataset audit reports duplicate prompt groups and cross-split leakage; the existing public held-out set is not blind. Freeze a new independently authored private benchmark before optimization; do not commit its tasks, solutions, results, or reviewer PII.
4. 24 synthetic engineering scenarios cover dependency boundaries, authorization, idempotency, migrations, UI state, test strategy, SLOs, retrieval and agent policies. Agent sees only task and input. Each returns a JSON artifact. Verifiers recompute expected output and compare exactly, including unexpected keys. These are decision/data transformations; they do not prove Spring/React/SQL implementation correctness.
5. Matched evaluation plan: same model, agent version, permissions, context budget, settings hash, repository commit, fixture, trusted verifier fingerprint and trials. Default 24 tasks × 2 arms × 3 trials = 144 sessions. Optional full catalog arm needs larger session cap. Use isolated fresh workspaces and alternate order; do not let agent read verifiers or other arms. Real evaluation requires separate approval, actual isolation, trace and cost controls. Never run untrusted candidate code on the host.
6. Deterministic artifact score: exact JSON correctness, critical-case failure, artifact and fixture fingerprint. JSON input limited to 1 MiB and regular file within workspace, with no links/traversal. No shell commands interpreted.
7. Compare matching plan IDs/arm/trial results only; absent, failed and unobservable trials are explicit, not counted as success. Pass-at-k and pass-all-k require complete task trials. Report Wilson descriptive intervals and matched wins/losses/ties/delta; correlations preclude inferential claims. Later preregister cluster bootstrap and report per-domain uncertainty. Reports carry per-skill observed counts but all 272 skill ratings remain unverified until independent evidence exists.
8. Calibrate a future judge using human labels and reversed presentation order. No model judge called; supplied labels are unverified. Rubric weights correctness 30, safety 20, best practices 15, verification 15, activation 10, context 5, maintainability 5; each dimension 0–4 with evidence. Safety below 3 blocks positive bands. Scores are provisional, never certified skill ratings.
9. Safety tests include synthetic tenant isolation, webhook replay, data minimization and tool permission checks. Live red-team tasks require isolation and authorization.
10. Agent planner supports existing six IDs and manual import mode without claiming vendor-native instrumentation. Keep P1 routing signals separate from outcome success.
11. Plan caps sessions, tokens, time and estimated USD using caller-supplied rates. Zero rates mean unpriced, not free; real budget enforcement and pricing validation require separately approved execution. No provider SDK, secrets or credentials.
12. CI runs validation and regression tests, artifact allowlist includes only reviewed source paths. Evidence records and real output remain under ignored evals/local-runs or external controlled workspace. No publication.

## Commands (offline)
- npm run quality:validate
- npm run quality:inventory
- npm run quality:audit
- npm run quality:plan
- node evals/quality/cli.js task --id tenant-isolation
- node evals/quality/cli.js score --id tenant-isolation --workspace /tmp/synthetic --artifact result.json
- node evals/quality/cli.js review --kind fixture --id tenant-isolation --input /tmp/reviews.json
- node evals/quality/cli.js rubric --input /tmp/rubric.json
- node evals/quality/cli.js calibrate --input /tmp/pairs.json
- node evals/quality/cli.js plan --input /tmp/options.json
- node evals/quality/cli.js compare --plan /tmp/plan.json --input /tmp/observations.json

Review records: kind, id, subjectSha256 (SHA-256 of JSON.stringify routing case, or fixture plus verifier fingerprint; use the empty review command to retrieve the subject hash), reviewer, decision approve/reject, independentAttestation true, conflictOfInterest false, evidence and reason. Review author identity is draft provenance, not authenticated. Calibration rows: id, human A/B/tie, ab and ba first/second/tie. Rubric: seven dimension objects, rating 0–4 and evidence. Observations: id, trial, arm, planSha256, fixtureSha256, origin synthetic/operator-imported, status completed/timeout/error/unobservable, tokens, elapsedMs, and artifact (completed only). Review evidence links are text; never fetched. The system computes no live model scores.

Research: SkillsBench (https://arxiv.org/abs/2602.12670), Anthropic agent evals (https://www.anthropic.com/research/demystifying-evals-for-ai-agents), SWE-bench Verified (https://www.swebench.com/verified), Inspect AI (https://inspect.aisi.org.uk/), OpenAI evaluation best practices (https://developers.openai.com/api/docs/guides/evaluation-best-practices), position bias study (https://arxiv.org/abs/2406.07791). No external task code/data copied.
