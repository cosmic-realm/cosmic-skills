# P1 Skill Routing and Evaluation Engineering

This infrastructure supports the 272 canonical portable skills without inserting
an extra mandatory router or changing native activation. The supplementary
registry `registry/routing.json` captures checksum-linked scope boundaries and
explicit legacy handoffs; lexical relations are candidates for human review,
not approved dispatch edges. The local intent inspector, conflict report and
ranking diagnostic are advisory, including their heuristic ambiguity flag.

## Twelve modules

1. Routing registry: scope, provenance and related skill identifiers.
2. Advisory intent inspector: lexical candidates and domains; not an LLM router.
3. Primary/support selection contracts: required/allowed/forbidden labels and
   explicit primary evidence, without overriding native agents.
4. Conflict report: related lexical candidates and explicit alternatives.
5. No-skill/clarification contracts: complete telemetry or reviewed decision.
6. Dataset engineering: legacy preservation, versioned synthetic-draft shards,
   authored scenario seeds and coverage/partition validation.
7. Harness: deterministic validate, diagnose, normalize, score and compare commands.
8. Adapter contracts: Claude and Gemini native modeled events, Codex conservative
   read evidence, reviewed import for Antigravity and other clients.
9. Activation trace collection: attempt, matched success/failure, separate read
   evidence and explicit partial/invalid/unobservable conditions.
10. Outcome scoring: small example evidence artifact suite and deterministic JSON
    or SHA-256 checks, not a claim of application correctness.
11. Regression optimization: comparable cohort, exact trial IDs, reviewed
    before/after failures and inconclusive results; description edits deferred.
12. Reporting/budget controls: offline CI, per-domain and per-skill counts,
    reproducible dataset fingerprint and bounded **planning-only** live manifests.

## Threat model and boundaries

Case labels are stored outside the test project and never sent with prompts in a
future live pilot. Use disposable, synthetic projects, least privileges, no live
customer data or production credentials, no destructive commands, no network
unless required and explicitly approved. The evaluator assumes local trace
integrity; do not treat user-generated or model-generated claims as trusted
activation evidence. The reviewed import is explicitly a human trust boundary.
Trace schemas vary by client version; verify real events against official
documentation and a small authorized pilot. No real provider calls occurred
during P1 offline implementation.

Dataset validation uses custom cross-reference validation alongside published
JSON schemas (not a general-purpose JSON Schema engine). Synthetic case labels
are provisional and held-out means reserved from local tuning, not a hidden
independently collected test set. The skill bodies, P0 installer and earlier
regressions are unchanged. No model accuracy, cost savings, live-tool
compatibility or quality improvement is represented as achieved.

## Research references

- Agent Skills description optimization:
  https://agentskills.io/skill-creation/optimizing-descriptions
- Skill output quality:
  https://agentskills.io/skill-creation/evaluating-skills
- OpenAI systematic skill evals:
  https://developers.openai.com/blog/eval-skills
- OpenAI evaluation best practices:
  https://developers.openai.com/api/docs/guides/evaluation-best-practices
- Claude Code skills and non-interactive mode:
  https://code.claude.com/docs/en/skills
  https://code.claude.com/docs/en/headless
- Gemini activation and streaming JSON:
  https://geminicli.com/docs/tools/activate-skill/
  https://geminicli.com/docs/cli/headless/
- Google Antigravity skills:
  https://antigravity.google/docs/skills/
- Agent trial evaluation methodology:
  https://www.anthropic.com/research/demystifying-evals-for-ai-agents

Before real trials, separately approve session/token/time budgets and verify
current CLI output schemas. Start with 100 cases × three trials × one tool/profile.
