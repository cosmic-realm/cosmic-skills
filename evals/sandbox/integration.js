'use strict';
const files=['docs/pilot/local-sandbox.md','evals/sandbox/Dockerfile','evals/sandbox/cli.js','evals/sandbox/contract.js','evals/sandbox/image.js','evals/sandbox/integration.js','evals/sandbox/pr21-baseline.json','evals/sandbox/probe.c','evals/sandbox/profile.js','evals/sandbox/supervisor.js','evals/sandbox/transport.js','test/sandbox.test.js'];
const scripts={'sandbox:validate':'node evals/sandbox/cli.js validate','sandbox:preflight':'node evals/sandbox/cli.js preflight','sandbox:probe':'node evals/sandbox/cli.js probe','sandbox:ci-probe':'node evals/sandbox/cli.js ci-probe'};
module.exports={files,scripts};
