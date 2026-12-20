# Skill routing and evaluation

## Baselines and status

The historical `routing-cases.json` (1,030 prompts, 486 positive and 544 negative) is unchanged.
It contains one or two positive and two negative examples per skill; some negative
examples explicitly tell the model where to route. Keep it as a regression reference,
not an unbiased behavioral benchmark.

The additional versioned dataset is sharded by domain under `datasets/development/`
and `datasets/held-out/`. It has **2,064 labelled draft cases**: 816 positive, 816
negative, 272 ambiguous, 60 no-skill, 60 multi-skill and 40 untrusted-context scenarios.
There are 584 reserved-partition records and 2,062 distinct prompt texts; identical
negative text can legitimately exclude different skills. Each skill has three positives,
three negatives and one ambiguous case. Provenance distinguishes historical derivatives,
metadata boundaries, authored scenarios and composites. The 272 scenario seeds are
authored new positive scenarios; the other cases are constructed or adapted, **not
independently reviewed gold labels**. The reserved partition is public and some composites
and negative boundaries derive from known sources; it is not a blind generalization test.
Before tuning or release claims, have a domain reviewer check labels, freeze semantic
families and create a fresh independently authored blind test set. Do not automatically
promote synthetic drafts to reviewed. Exact cross-partition prompt and family checks
are enforced, but paraphrase/semantic leakage is not ruled out.

## Offline commands (no model access)

```sh
npm ci --ignore-scripts
npm test
npm run eval:validate
npm run eval:diagnose
node evals/cli.js inspect --prompt "Compare retrieval relevance"
node evals/cli.js conflicts
node evals/cli.js fingerprint
npm run eval:plan -- --agent gemini --limit 100 --trials 3 --max-sessions 300
```

The planner creates an approval-required session manifest only. It cannot spawn an
agent, make a network call, access credentials or incur model usage. The operator
must separately approve and conduct a bounded external live pilot; no live process
launcher, credential wiring or paid CI is enabled in this PR. Planned token caps are
estimates, not enforced provider limits. A live integration must enforce stop
conditions before claiming budget guarantees. Avoid automatic retries and retain
raw traces in a private controlled workspace, not Git.

```sh
# Normalize a locally captured JSONL stream. Only attest complete coverage after
# proving the client/version emits the entire activation sequence.
node evals/cli.js normalize --agent gemini --case rag-evaluation-p-hold --trial 1 --trace /tmp/capture.jsonl
# Write one normalized observation per line to a local observations file.
node evals/cli.js score --observations /tmp/observations.jsonl
node evals/cli.js score --observations /tmp/observations.jsonl --run-metadata /tmp/run.json
node evals/cli.js compare --baseline /tmp/baseline.json --candidate /tmp/candidate.json
```

The modeled trace contracts are fixture-tested independently of vendor execution.
Gemini/Claude correlate native tool requests with results; successful Codex plain
file reads remain file-read evidence, not confirmed native activation. Antigravity, Cursor/Grok Build and Copilot
use operator-reviewed import with an evidence reference.
Without an explicit `--complete-coverage` operator attestation, negative absence
and all-cases success cannot be inferred. Incomplete attempts, errors and missing
telemetry have explicit statuses. Unknown provider schemas require adaptation and
validation against actual traces before coverage can be attested.

Inspect the agent evidence contract with `node evals/cli.js capabilities --agent copilot`.
Cursor and Copilot accept only explicitly reviewed observations, not unverified
vendor event formats. Record agent version, model, surface, scope and fixture/settings
fingerprints for any independently authorized live pilot. Offline mock traces
cannot establish native discovery or activation.

## Evaluation method

- `required`: all required skills loaded, no forbidden or unexpected skills.
- `exclusion`: the focus skill must not activate; alternatives are unlabeled.
- `clarify`: explicit reviewed clarification decision, no unrelated activations.
- `none`: no Cosmic skill loaded in a fully observed run.
- Positive recall, specificity, unnecessary activations and primary/no-skill
  accuracy use eligible observations; absent evidence is not success.
  Primary role is only scored when actually recorded. Reports expose null
  denominators, invalid/unobservable trials, per-domain/per-skill counts and
  case coverage. Exact case pass is stricter than the unnecessary-activation rate.
- Use the same model, agent version, permissions/settings, dataset fingerprint,
  fixture fingerprint, profile and trial count. Run metadata also records the
  repository commit; the comparator checks cohort and trial coverage.
- Proposed gates are recall >=90%, specificity >=95%, no-skill accuracy >=95%;
  strive for 95/98/98 respectively, <=1 extra activation on applicable cases.
  No performance thresholds are asserted until real, reviewed trials exist.
- The lightweight outcome suite in `datasets/outcomes.json` contains **11 toy
  artifact checks** spanning ten domains. It checks file content deterministically,
  not end-to-end engineering correctness. Extend with reproducible real project
  fixtures and independent reviewers before claiming quality uplift.
- Repeat representative cases with and without a skill, and with the full
  catalog versus the appropriate domain profile. Discovery truncation and
  unsupported events must be reported separately from routing mistakes.

Run outcome checks with `node evals/cli.js outcome --spec /tmp/spec.json --workspace /tmp/isolated-artifacts`
(one object from the outcome suite). No arbitrary shell commands are accepted.
Review and update `scenario-seeds.json` and generator sources before running
`node scripts/build-routing-dataset.js`; generated checksums should be reviewed.
The generator overwrites the generated dataset and routing registry; do not put
independent blind or manually adjudicated labels in generated shards.

See [routing architecture and limitations](../docs/routing-evaluation-engineering.md).
