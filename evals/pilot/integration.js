'use strict';
// Explicit additive P7 integration; P5 baseline snapshot remains unchanged.
const commands=['validate','plan','rehearse','review','analyze','report'];
const scripts={...Object.fromEntries(commands.map(c=>['pilot:'+c,'node evals/pilot/cli.js '+c])),'release:readiness':'node evals/pilot/cli.js release-readiness'};
const files=['docs/pilot/engineering.md','evals/pilot/cli.js','evals/pilot/common.js','evals/pilot/controls.js','evals/pilot/custody.js','evals/pilot/evidence.js','evals/pilot/integration.js','evals/pilot/p6-baseline.json','evals/pilot/planning.js','evals/pilot/private-slots.json','evals/pilot/readiness.js','evals/pilot/rehearsal.js','evals/pilot/statistics.js','registry/evaluation-policy.json','test/pilot.test.js'];
module.exports={scripts,files};
