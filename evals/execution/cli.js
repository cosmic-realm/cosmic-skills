'use strict';
const {assert,today,readBytes}=require('../pilot/common');
const {preserve}=require('../pilot/readiness');
const {run}=require('./runner');
const coreFiles=['budget.js','custody.js','journal.js','review.js','runner.js','sandbox.js','usage.js'];
function baseline(){
 const p=preserve();
 for(const name of coreFiles)readBytes('evals/execution/'+name);
 return {mode:'invariant-checks',counts:p.counts};
}
function main(args){
 assert.equal(args.length,1);
 if(args[0]==='validate')return {status:'passed',baseline:baseline(),liveExecution:'disabled',publication:'disabled',independentReviews:0,modelCalls:0,privateTasksCreated:0,blockers:['actual-sandbox-isolation','trusted-reviewer-identities','private-task-custody','live-provider-broker','external-budget-and-cancellation-verification']};
 if(args[0]==='rehearse')return run(today());
 throw Error('offline validate and rehearse only');
}
if(require.main===module){try{console.log(JSON.stringify(main(process.argv.slice(2)),null,2));}catch(e){console.error('Execution infrastructure: '+e.message);process.exitCode=1;}}
module.exports={main,baseline};
