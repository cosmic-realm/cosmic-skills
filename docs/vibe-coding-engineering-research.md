# AI-Assisted Development and Vibe Coding Engineering research and routing notes

Research date: 2026-12-20. Baseline: 248 skills including three dedicated Vibe Coding workflows. The 24 additions extend, rather than replace, existing domain skills. All existing skill bytes and memberships are preserved; only the vibe-coding aggregate grows.

## Design and research decisions

- Spec Kit separates durable project policies, specification, planning, implementation and conformance; the new skills distinguish initial specification (existing), change control, architectural decision records, and evidence of conformance. See [Spec Kit](https://github.github.com/spec-kit/) and [ADRs](https://adr.github.io/).
- Coding clients vary in instruction discovery and effective permissions. Repository instructions communicate intent, while runtime restrictions and automated hooks provide enforcement. Verify installed versions and avoid claims of universal compatibility. See [Codex workflow guide](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex), [Claude hooks](https://code.claude.com/docs/en/hooks) and [Copilot instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions).
- Worktrees and revision-aware handoffs isolate task changes; a worktree alone does not sandbox commands. Preserve dirty user work and never force cleanup. See [Git worktree](https://git-scm.com/docs/git-worktree).
- AI package hallucination poses supply-chain risk, including import-to-package identity ambiguity. Verify installed or official versions before adoption; vulnerability analysis remains in existing SCA skills. See [USENIX study](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen).
- Small code changes, independent tests and scoped reviews are preferable to bulk unverified regeneration. See [Google engineering practices](https://google.github.io/eng-practices/review/developer/small-cls.html) and [GitHub review guide](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code).
- Task benchmarks, skill routing, configuration regression and productivity studies are separate measurement purposes. SWE-bench uses controlled evaluation environments; public tasks may be nonrepresentative or contaminated. METR reported limitations in its later productivity experiment; measure total effort and quality without claiming universal gains. See [SWE-bench](https://www.swebench.com/SWE-bench/) and [METR update](https://metr.org/blog/2026-02-24-uplift-update/).

## Per-skill evidence and routing boundaries


### specification-planning-engineering

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `repository-onboarding` | [Reference 1](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex), [Reference 2](https://reproducible-builds.org/docs/perimeter/) | optimizing context for an already understood task or designing architecture; hand off to `agent-context-engineering` or `backend-architecture`. |
| `project-constitution-engineering` | [Reference 1](https://github.github.com/spec-kit/), [Reference 2](https://csrc.nist.gov/Pubs/sp/800/218/Final) | writing one feature specification or configuring a particular agent client; hand off to `spec-driven-planning` or `coding-agent-instructions`. |
| `architecture-decision-records` | [Reference 1](https://adr.github.io/), [Reference 2](https://github.github.com/spec-kit/how-to/sdd.html) | designing an entire system or generating a feature specification; hand off to `system-design` or `spec-driven-planning`. |
| `spec-change-control` | [Reference 1](https://github.github.com/spec-kit/how-to/sdd.html), [Reference 2](https://github.com/github/spec-kit/blob/main/docs/concepts/spec-persistence.md) | drafting a first specification or decomposing unchanged requirements; hand off to `spec-driven-planning` or `task-breakdown`. |
| `implementation-spike-engineering` | [Reference 1](https://github.github.com/spec-kit/), [Reference 2](https://reproducible-builds.org/docs/perimeter/) | building a production feature or measuring an established service under load; hand off to `vibe-coding` or `performance-load-testing`. |

### coding-agent-workspace

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `coding-agent-instructions` | [Reference 1](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex), [Reference 2](https://code.claude.com/docs/en/output-styles), [Reference 3](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) | writing durable project policy or authoring a portable SKILL.md package; hand off to `project-constitution-engineering` or `agent-skills-engineering`. |
| `coding-agent-permissions` | [Reference 1](https://code.claude.com/docs/en/hooks), [Reference 2](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/autopilot) | implementing a sandbox runtime or application tool authorization policy; hand off to `agent-sandbox-engineering` or `agent-hooks-policy`. |
| `developer-workspace-bootstrap` | [Reference 1](https://reproducible-builds.org/docs/perimeter/), [Reference 2](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) | provisioning dedicated QA environments or operating production infrastructure; hand off to `test-environment-management` or `cloud-infrastructure-architecture`. |
| `git-worktree-engineering` | [Reference 1](https://git-scm.com/docs/git-worktree), [Reference 2](https://git-scm.com/docs/git-diff) | delegating tasks among agents or configuring deployment GitOps; hand off to `ai-agent-orchestration` or `gitops-delivery`. |
| `coding-agent-session-handoff` | [Reference 1](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex), [Reference 2](https://git-scm.com/docs/git-diff) | compressing live prompt context or persisting application agent checkpoints; hand off to `agent-context-engineering` or `agent-checkpoint-engineering`. |

### ai-assisted-implementation

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `ai-prototype-hardening` | [Reference 1](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code), [Reference 2](https://csrc.nist.gov/Pubs/sp/800/218/Final) | conducting an overall production readiness audit or designing a greenfield architecture; hand off to `production-readiness` or `system-design`. |
| `ai-assisted-refactoring` | [Reference 1](https://martinfowler.com/books/refactoring.html), [Reference 2](https://google.github.io/eng-practices/review/developer/small-cls.html) | fixing a specific defect or incrementally replacing a legacy subsystem; hand off to `debugging-root-cause` or `ai-legacy-modernization`. |
| `ai-legacy-modernization` | [Reference 1](https://developers.openai.com/cookbook/examples/codex/code_modernization), [Reference 2](https://martinfowler.com/bliki/OriginalStranglerFigApplication.html) | refactoring a small module or migrating a database engine; hand off to `ai-assisted-refactoring` or `database-engine-migration`. |
| `ai-dependency-api-verification` | [Reference 1](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen), [Reference 2](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code) | scanning known dependency vulnerabilities or choosing a generic documentation source; hand off to `sca-dependency-security` or `docs-source-verification`. |
| `ai-regression-recovery` | [Reference 1](https://git-scm.com/docs/git-bisect), [Reference 2](https://git-scm.com/docs/git-worktree) | debugging an unrelated defect or reviewing a healthy patch; hand off to `debugging-root-cause` or `ai-generated-code-audit`. |

### ai-code-verification

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `ai-generated-code-audit` | [Reference 1](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code), [Reference 2](https://google.github.io/eng-practices/review/) | performing ordinary general code review or a focused security assessment; hand off to `code-review` or `secure-code-review`. |
| `ai-test-integrity-review` | [Reference 1](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code), [Reference 2](https://google.github.io/eng-practices/review/) | generating new test cases or diagnosing ordinary nondeterministic tests; hand off to `ai-assisted-testing` or `test-suite-reliability`. |
| `spec-implementation-conformance` | [Reference 1](https://github.github.com/spec-kit/), [Reference 2](https://github.com/github/spec-kit/blob/main/docs/concepts/spec-persistence.md) | writing a feature specification or deriving standalone QA test cases; hand off to `spec-driven-planning` or `test-case-design`. |
| `change-verification-evidence` | [Reference 1](https://reproducible-builds.org/docs/perimeter/), [Reference 2](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks) | designing QA strategy or running production-readiness assessments; hand off to `qa-test-strategy` or `production-readiness`. |
| `ai-assisted-pr-delivery` | [Reference 1](https://google.github.io/eng-practices/review/developer/small-cls.html), [Reference 2](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks) | conducting code review itself or designing CI pipelines; hand off to `code-review` or `ci-test-quality-gates`. |

### coding-agent-evaluation

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `coding-agent-benchmarking` | [Reference 1](https://www.swebench.com/SWE-bench/), [Reference 2](https://www.swebench.com/SWE-bench/reference/harness/) | evaluating generic agent tool trajectories or measuring skill selection; hand off to `agent-evaluation` or `skill-routing-evaluation`. |
| `skill-routing-evaluation` | [Reference 1](https://developers.openai.com/api/docs/guides/evaluation-best-practices), [Reference 2](https://agentskills.io/home) | writing a skill package or structurally matching fixture coverage; hand off to `agent-skills-engineering` or `coding-agent-benchmarking`. |
| `ai-development-productivity` | [Reference 1](https://metr.org/blog/2026-02-24-uplift-update/), [Reference 2](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) | benchmarking autonomous patch correctness or optimizing inference token usage; hand off to `coding-agent-benchmarking` or `ai-token-optimization`. |
| `coding-agent-config-regression` | [Reference 1](https://code.claude.com/docs/en/hooks), [Reference 2](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) | authoring instructions or measuring general skill routing accuracy; hand off to `coding-agent-instructions` or `skill-routing-evaluation`. |

## Validation and limitations

The structural routing fixtures contain two positive and two negative prompts per new skill. These verify routing coverage and metadata, not real agent skill selection. Validate the full registry, baseline checksums, install/uninstall, dry-run, overlapping packs and customized legacy skills. Actual agent routing benchmarks, client compatibility tests, paid inference and productivity studies require separately authorized workloads, budget and observable instrumentation; none is claimed from repository tests.
