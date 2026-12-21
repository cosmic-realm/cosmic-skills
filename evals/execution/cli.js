'use strict';
const {expectedFileHash}=require('../../governance/foundation-migration');
const {assert,today,read,readBytes,sha,crypto}=require('../pilot/common');
const {preserve}=require('../pilot/readiness');
const {run}=require('./runner');
function baseline(s=read('evals/execution/p7-baseline.json')){
 assert.equal(s.commit,'13991e1b3b9e5a297fea1d1f75886ec85645d515');assert.equal(s.tree,'e66728e0afd2cb7339dda790b0430b39371b1844');
 assert.equal(Object.keys(s.files).length,443);
 assert.deepEqual(Object.keys(s.integration).sort(),['.github/workflows/validate.yml','CHANGELOG.md','README.md','governance/maintenance.js','package.json']);
 for(const [f,h] of Object.entries(s.files)){assert.ok(sha(h));assert.equal(crypto.createHash('sha256').update(readBytes(f)).digest('hex'),expectedFileHash(f,h),'P7 baseline mismatch: '+f);}
 for(const h of Object.values(s.integration))assert.ok(sha(h));
 return {baselineFiles:443,unchangedFiles:Object.entries(s.files).filter(([f,h])=>expectedFileHash(f,h)===h).length,reviewedMigrations:Object.entries(s.files).filter(([f,h])=>expectedFileHash(f,h)!==h).length,integrationPaths:5,counts:preserve().counts};
}
function main(args){
 assert.equal(args.length,1);
 if(args[0]==='validate')return {status:'passed',baseline:baseline(),liveExecution:'disabled',publication:'disabled',independentReviews:0,modelCalls:0,privateTasksCreated:0,blockers:['actual-sandbox-isolation','trusted-reviewer-identities','private-task-custody','live-provider-broker','external-budget-and-cancellation-verification']};
 if(args[0]==='rehearse')return run(today());
 throw Error('offline validate and rehearse only');
}
if(require.main===module){try{console.log(JSON.stringify(main(process.argv.slice(2)),null,2));}catch(e){console.error('Execution infrastructure: '+e.message);process.exitCode=1;}}
module.exports={main,baseline};
