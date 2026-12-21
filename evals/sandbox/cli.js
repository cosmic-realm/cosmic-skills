'use strict';
const {assert,readBytes}=require('../pilot/common');
const {baseline:prior}=require('../execution/cli');
const {laptop,limits,endpoints}=require('./profile');
const {localPreflight}=require('./transport');
const {build}=require('./image');
const {run}=require('./supervisor');
const {imagePattern}=require('./contract');
function baseline(){
 const p=prior();
 for(const name of ['probe.c','Dockerfile'])readBytes('evals/sandbox/'+name);
 return {mode:'invariant-checks',counts:p.counts};
}
async function main(args,env=process.env){
 if(args.length===1&&args[0]==='validate')return {status:'passed',baseline:baseline(),profile:limits(),liveExecution:'disabled',modelCalls:0,hostIsolationVerified:false};
 if(args.length===2&&args[0]==='preflight'){
  assert.ok(endpoints.has(args[1]));return {...localPreflight(args[1],laptop).info,modelCalls:0,liveExecution:'disabled'};
 }
 if(args.length===4&&args[0]==='probe'&&args[1]==='--approved-offline-probe'){
  assert.ok(endpoints.has(args[2]));assert.match(args[3],imagePattern);
  const {t}=localPreflight(args[2],laptop);return run(t,args[3]);
 }
 // Actual benign hosted-CI probe only; never builds or imports an image on the
 // user's laptop automatically. No arbitrary entrypoint, build context or task.
 if(args.length===1&&args[0]==='ci-probe'){
  assert.ok(env.GITHUB_ACTIONS==='true'&&env.RUNNER_OS==='Linux'&&env.RUNNER_ENVIRONMENT==='github-hosted','hosted Linux CI required');
  const {t}=localPreflight('unix:///var/run/docker.sock',laptop);const i=build(t);
  try{return await run(t,i.image);}finally{t.call(['image','rm',i.image]);}
 }
 throw Error('sandbox commands: validate, preflight LOCAL_ENDPOINT, probe --approved-offline-probe LOCAL_ENDPOINT IMAGE_ID; live execution disabled');
}
if(require.main===module)main(process.argv.slice(2)).then(x=>console.log(JSON.stringify(x,null,2))).catch(e=>{console.error('Sandbox: '+e.message);process.exitCode=1;});
module.exports={main,baseline};
