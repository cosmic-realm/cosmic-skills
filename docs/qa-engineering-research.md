# QA engineering research and routing

Research reviewed on 2026-12-20 for the 28 new QA skills. Existing testing, frontend, security, DevOps and AI engineering skills remain unchanged. The new pack covers risk-based manual QA, automated test development, enterprise services and advanced verification for Java/Spring, React and multi-tenant SaaS applications.

## Source and scope decisions

- ISTQB CTFL v4.0.1 and Advanced Test Automation Engineering v2 provide the terminology and test design, planning, defect management and architecture baseline. Test strategy selects coverage; test-case design specifies concrete inputs and expected outcomes; exploratory testing discovers unknown behavior.
- Playwright and Cypress have separate runner skills because locators, lifecycle and retry semantics differ. E2E testing defines cross-layer business journeys, while component testing addresses isolated visible behavior. Choose runners using the installed version and existing project conventions.
- Postman and REST Assured support functional API tests; Pact verifies independently evolving consumer/provider contracts; WireMock simulates dependency behavior. Keep simulated versus real integration evidence distinct.
- Database integrity checks verify durable invariants using relevant database versions. Tenant-isolation tests span browser state, APIs, caches, files and asynchronous jobs. Security regression uses known findings and explicit policies in authorized test scope; it is separate from broad security assessment.
- WCAG 2.2 and W3C evaluation guidance support manual and automated checks. Never claim full conformance from automated scans. Performance thresholds must reflect relevant workload and agreed SLOs rather than universal values.
- k6 and JMeter provide workload and threshold references. Property-based testing focuses on invariants and reproducible counterexamples; PIT and Stryker measure test effectiveness through mutations. Distinguish code coverage, mutation score and actual product outcomes.
- ISTQB Testing with Generative AI addresses ways to apply AI in test activities; independent test oracles, execution, privacy and human review remain important. Existing agent-evaluation and rag-evaluation skills already cover model-specific outcome and retrieval evaluation.
- Test execution, automation framework maintenance and quality gates support actual evidence. A retry-pass, skip or quarantine is not an unconditional pass.

## Skill-level references and routing boundaries

### Manual QA and Test Management

| Skill | Primary task | Route adjacent tasks to | Sources |
|---|---|---|---|
| [qa-test-strategy](../skills/qa/qa-test-strategy/SKILL.md) | Plans risk-based QA scope, test levels, coverage, responsibilities and release evidence. | `test-case-design`, `ci-test-quality-gates` | [1](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/), [2](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) |
| [test-case-design](../skills/qa/test-case-design/SKILL.md) | Derives traceable test cases using equivalence partitions, boundary analysis, decision tables and state transitions. | `qa-test-strategy`, `exploratory-testing` | [1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf), [2](https://cucumber.io/docs/gherkin/reference/) |
| [exploratory-testing](../skills/qa/exploratory-testing/SKILL.md) | Runs time-boxed investigation charters to discover behavior, defects and unknown risks. | `test-case-design`, `defect-triage` | [1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf), [2](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/) |
| [defect-triage](../skills/qa/defect-triage/SKILL.md) | Reproduces, reports and prioritizes software defects with evidence, impact and verification criteria. | `debugging-root-cause`, `regression-testing` | [1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf), [2](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/) |
| [regression-testing](../skills/qa/regression-testing/SKILL.md) | Selects and maintains smoke, sanity and regression suites based on change impact and prior failures. | `ci-test-quality-gates`, `test-suite-reliability` | [1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf), [2](https://playwright.dev/docs/best-practices) |
| [test-data-management](../skills/qa/test-data-management/SKILL.md) | Designs synthetic, isolated and reproducible test datasets, factories, seeding and cleanup. | `database-integrity-testing`, `test-environment-management` | [1](https://playwright.dev/docs/browser-contexts), [2](https://java.testcontainers.org/), [3](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) |
| [test-environment-management](../skills/qa/test-environment-management/SKILL.md) | Plans and maintains reproducible QA environments, versioned dependencies, configuration, health checks and teardown. | `test-data-management`, `testing-testcontainers` | [1](https://java.testcontainers.org/), [2](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) |
| [acceptance-testing](../skills/qa/acceptance-testing/SKILL.md) | Defines business acceptance scenarios and supports UAT with observable outcomes and traceability. | `test-case-design`, `playwright-testing` | [1](https://cucumber.io/docs/gherkin/reference/), [2](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) |

### Automation Testing

| Skill | Primary task | Route adjacent tasks to | Sources |
|---|---|---|---|
| [test-automation-architecture](../skills/qa/test-automation-architecture/SKILL.md) | Designs maintainable automation layers, runner boundaries, fixtures, shared helpers and test execution conventions. | `playwright-testing`, `ci-test-quality-gates` | [1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTAL-TAE_Syllabus_v2.0.pdf), [2](https://playwright.dev/docs/best-practices) |
| [playwright-testing](../skills/qa/playwright-testing/SKILL.md) | Implements resilient Playwright browser tests, fixtures, locators, assertions and diagnostics. | `end-to-end-testing`, `cypress-testing` | [1](https://playwright.dev/docs/best-practices), [2](https://playwright.dev/docs/locators), [3](https://playwright.dev/docs/test-retries) |
| [cypress-testing](../skills/qa/cypress-testing/SKILL.md) | Implements Cypress end-to-end and component tests with isolated state, retryable assertions and network controls. | `playwright-testing`, `frontend-component-testing` | [1](https://docs.cypress.io/app/core-concepts/best-practices), [2](https://docs.cypress.io/app/core-concepts/test-isolation), [3](https://docs.cypress.io/app/core-concepts/retry-ability) |
| [frontend-component-testing](../skills/qa/frontend-component-testing/SKILL.md) | Tests JavaScript and React component behavior with the existing unit or component runner, including Vitest and Testing Library. | `react-engineering`, `playwright-testing` | [1](https://vitest.dev/guide/), [2](https://testing-library.com/docs/guiding-principles/), [3](https://storybook.js.org/docs) |
| [end-to-end-testing](../skills/qa/end-to-end-testing/SKILL.md) | Designs and verifies complete business journeys across UI, APIs, persistence and asynchronous effects. | `playwright-testing`, `api-functional-testing` | [1](https://playwright.dev/docs/best-practices), [2](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) |
| [visual-regression-testing](../skills/qa/visual-regression-testing/SKILL.md) | Creates controlled screenshot baselines, visual comparisons and review procedures for unintended UI changes. | `frontend-design`, `cross-browser-testing` | [1](https://playwright.dev/docs/test-snapshots), [2](https://storybook.js.org/docs) |
| [cross-browser-testing](../skills/qa/cross-browser-testing/SKILL.md) | Plans and executes browser, viewport and device compatibility checks for real user journeys. | `visual-regression-testing`, `css-engineering` | [1](https://playwright.dev/docs/test-projects), [2](https://playwright.dev/docs/best-practices), [3](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) |
| [test-suite-reliability](../skills/qa/test-suite-reliability/SKILL.md) | Diagnoses intermittent test failures, nondeterminism, state leakage and unreliable retry behavior. | `regression-testing`, `debugging-root-cause` | [1](https://playwright.dev/docs/test-retries), [2](https://docs.cypress.io/app/core-concepts/test-isolation), [3](https://playwright.dev/docs/best-practices) |

### API, Database and Enterprise QA

| Skill | Primary task | Route adjacent tasks to | Sources |
|---|---|---|---|
| [api-functional-testing](../skills/qa/api-functional-testing/SKILL.md) | Verifies REST or HTTP endpoint functionality, schema, validation, errors and observable effects using existing API testing tools. | `api-contracts-openapi`, `api-security-review` | [1](https://rest-assured.io/docs/usage/), [2](https://learning.postman.com/docs/postman-cli/postman-cli-run-collection), [3](https://learning.postman.com/docs/collections/using-newman-cli/installing-running-newman) |
| [contract-testing](../skills/qa/contract-testing/SKILL.md) | Verifies consumer-provider compatibility using executable interaction contracts and version-aware provider verification. | `api-functional-testing`, `api-contracts-openapi` | [1](https://docs.pact.io/), [2](https://docs.pact.io/pact_broker/can_i_deploy) |
| [service-virtualization](../skills/qa/service-virtualization/SKILL.md) | Creates controlled HTTP or service substitutes to test external dependencies, error responses, delays and unavailable integrations. | `contract-testing`, `chaos-engineering` | [1](https://wiremock.org/docs/stubbing/), [2](https://docs.pact.io/) |
| [database-integrity-testing](../skills/qa/database-integrity-testing/SKILL.md) | Verifies persisted invariants, constraints, transaction outcomes, migration data integrity and reconciliation using realistic databases. | `mysql-schema-design`, `testing-testcontainers` | [1](https://www.postgresql.org/docs/current/ddl-constraints.html), [2](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-model.html), [3](https://java.testcontainers.org/) |
| [saas-tenant-isolation-testing](../skills/qa/saas-tenant-isolation-testing/SKILL.md) | Verifies cross-tenant and role boundaries across application data, caches, files, background work and UI. | `saas-multi-tenancy`, `api-security-review` | [1](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [2](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/) |

### Advanced QA and Quality Engineering

| Skill | Primary task | Route adjacent tasks to | Sources |
|---|---|---|---|
| [performance-load-testing](../skills/qa/performance-load-testing/SKILL.md) | Designs and runs bounded load, stress, spike and soak tests using k6, JMeter or equivalent tools. | `backend-performance-profiling`, `chaos-engineering` | [1](https://grafana.com/docs/k6/latest/testing-guides/api-load-testing/), [2](https://grafana.com/docs/k6/latest/using-k6/thresholds/), [3](https://jmeter.apache.org/usermanual/best-practices.html) |
| [security-regression-testing](../skills/qa/security-regression-testing/SKILL.md) | Turns confirmed security fixes and explicit policies into scoped, repeatable negative and positive regression tests. | `api-security-review`, `frontend-security` | [1](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/), [2](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) |
| [accessibility-testing](../skills/qa/accessibility-testing/SKILL.md) | Designs and executes accessibility regression checks using automated scanning and manual assistive-technology scenarios. | `web-accessibility`, `visual-regression-testing` | [1](https://www.w3.org/TR/WCAG22/), [2](https://www.w3.org/WAI/test-evaluate/), [3](https://playwright.dev/docs/accessibility-testing) |
| [property-based-testing](../skills/qa/property-based-testing/SKILL.md) | Designs generated-input tests for invariants, state models and edge cases with reproducible counterexamples. | `test-case-design`, `mutation-testing` | [1](https://fast-check.dev/docs/introduction/what-is-property-based-testing/), [2](https://jqwik.net/docs/current/user-guide.html) |
| [mutation-testing](../skills/qa/mutation-testing/SKILL.md) | Measures assertion effectiveness by running tests against controlled code mutations using PIT, Stryker or equivalent tooling. | `property-based-testing`, `tdd` | [1](https://pitest.org/), [2](https://stryker-mutator.io/docs/), [3](https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/) |
| [ci-test-quality-gates](../skills/qa/ci-test-quality-gates/SKILL.md) | Designs risk-based test stages, pass and fail thresholds, reports and test evidence for continuous integration. | `ci-cd-github-actions`, `regression-testing` | [1](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax), [2](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts), [3](https://grafana.com/docs/k6/latest/using-k6/thresholds/) |
| [ai-assisted-testing](../skills/qa/ai-assisted-testing/SKILL.md) | Uses generative AI to draft, review and improve software test cases, scripts, data and defect analysis with independent verification. | `agent-evaluation`, `rag-evaluation` | [1](https://istqb.org/certifications/gen-ai/), [2](https://istqb.org/certifications/certified-tester-ai-testing-ct-ai/), [3](https://developers.openai.com/api/docs/guides/evaluation-best-practices) |

## Representative evaluation scenarios

| Product | Example scenario | Specialist skills |
|---|---|---|
| CRM | Tenant A cannot read tenant B customer records or exports | saas-tenant-isolation-testing, api-functional-testing |
| Sprint management | Forbidden status transition and concurrent edits | test-case-design, end-to-end-testing |
| Document reader | Cancel upload, invalid file, inaccessible dialog | exploratory-testing, accessibility-testing, frontend-file-handling |
| Store transaction | Duplicate request rejection and ledger consistency | database-integrity-testing, property-based-testing |
| Scheduled integration | Timeout, safe retry and contract drift | service-virtualization, contract-testing |
| AI applications | Independently check AI-drafted test cases, then verify agent behaviors separately | ai-assisted-testing, agent-evaluation, rag-evaluation |

## Evaluation plan

The 56 positive and 56 negative new QA prompts form regression fixtures. Run each against a fixed agent/model version, permissions and repository snapshot using the existing evaluation protocol. Record activated skills, applicable criterion evidence, false positives and misses. Configuration and installer tests are deterministic repository checks only. Live activation accuracy, actual application testing outcomes, framework-specific runtime compatibility and manual assistive-technology outcomes remain unmeasured until executed in suitable authorized projects.
