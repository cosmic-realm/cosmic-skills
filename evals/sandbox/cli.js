'use strict';
const {expectedFileHash}=require('../../governance/foundation-migration');
const {assert,read,readBytes,sha,crypto}=require('../pilot/common');
const {baseline:prior}=require('../execution/cli');
const {laptop,limits,endpoints}=require('./profile');
const {localPreflight}=require('./transport');
const {build}=require('./image');
const {run}=require('./supervisor');
const {imagePattern}=require('./contract');
function baseline(s=read('evals/sandbox/pr21-baseline.json')){
 assert.equal(s.commit,'91f10689c7c29304eb1169e872bbcf95a4a2853b');assert.equal(s.tree,'86006fc2dd8bbd729864030159d2c8e7dbc6d76a');
 assert.equal(Object.keys(s.files).length,455);assert.deepEqual(Object.keys(s.integration).sort(),['.github/workflows/validate.yml','CHANGELOG.md','README.md','governance/maintenance.js','package.json']);
 for(const [f,h] of Object.entries(s.files)){assert.ok(sha(h));assert.equal(crypto.createHash('sha256').update(readBytes(f)).digest('hex'),expectedFileHash(f,h),'PR21 baseline mismatch: '+f);}
 for(const h of Object.values(s.integration))assert.ok(sha(h));
 return {baselineFiles:455,unchangedFiles:Object.entries(s.files).filter(([f,h])=>expectedFileHash(f,h)===h).length,reviewedMigrations:Object.entries(s.files).filter(([f,h])=>expectedFileHash(f,h)!==h).length,integrationPaths:5,counts:prior().counts};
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
