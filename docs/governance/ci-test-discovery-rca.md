# CI test discovery incident — 2026-12-26

## Impact and evidence

The main-branch Validate skills workflow [50803030755](https://github.com/cosmic-realm/cosmic-skills/actions/runs/50803030755) failed in `npm test` on Ubuntu and Windows with Node 22 and 24. The skill verifier had already reported all 284 source checksums matched. The Node 26 Ubuntu test job reported 328 passing tests (including its native discovery behavior); its success did not establish compatibility with older supported runtimes. The candidate job also passed: it did not run the full matrix suite. The earlier main run 50786571252 had a cancelled macOS job, distinct from this defect.

## Root cause

Commit 71b5b77edb5fa96683671288de2d2bcec82f770b changed the package test script to `node scripts/verify.js && node --test test`. The bare directory argument is resolved as a module on the failing supported runtime versions, rather than a portable test-file selection. Node 24.24.0 reproduces the exact MODULE_NOT_FOUND locally. The previous shell-expanded wildcard is also not a reliable cross-shell contract. The contributing process gap was relying on a test command validated on one runtime without an invariant guarding cross-platform discovery.

## Corrective and preventive action

- Use a dependency-free Node launcher that discovers conventional `*.test.js`, `*.test.cjs` and `*.test.mjs` files recursively below `test/`, excluding fixture/dependency directories. Sort the explicit file list and spawn the installed Node executable without a shell.
- Fail on missing/empty suites, nonregular test entries, child-launch errors, abnormal termination and nonzero test execution; do not allow an implicit fallback or silent success. No test cases are removed. Fixture helpers are not standalone tests. The launcher also clears inherited NODE_TEST_CONTEXT (observed nested Node 24 runner returned status 0 without executing files); regression tests actually execute passing and failing nested suites.
- Enforce the full verifier-plus-launcher command in governance policy; regression tests cover discovery, ignored helpers, nested files, paths containing spaces, actual child pass/fail, launch errors and command drift. Existing local-verification tests retain their separate explicit-file CI invocation.
- Retain the complete nine-environment matrix and candidate check. The repair must pass every matrix environment before merge. No runtime dependency, skill, MCP, profile, release security or publication change is needed.
- Keep the historic evidence/migration records immutable; the new exact checksum migration covers only reviewed source files changed by this repair.

Node test runner reference: https://nodejs.org/docs/latest-v22.x/api/test.html#running-tests-from-the-command-line and https://nodejs.org/docs/latest-v24.x/api/test.html#running-tests-from-the-command-line.
