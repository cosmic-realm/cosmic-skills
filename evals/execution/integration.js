'use strict';
const files=['docs/pilot/execution-infrastructure.md','evals/execution/budget.js','evals/execution/cli.js','evals/execution/custody.js','evals/execution/integration.js','evals/execution/journal.js','evals/execution/p7-baseline.json','evals/execution/review.js','evals/execution/runner.js','evals/execution/sandbox.js','evals/execution/usage.js','test/execution.test.js'];
const scripts={'execution:validate':'node evals/execution/cli.js validate','execution:rehearse':'node evals/execution/cli.js rehearse'};
module.exports={files,scripts};
