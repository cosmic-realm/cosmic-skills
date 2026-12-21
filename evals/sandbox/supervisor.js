'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const {assert,sha,integer}=require('../pilot/common');
const {laptop,limits}=require('./profile');
const {createArgs,inspect,grade,label,imagePattern}=require('./contract');
const {inspectImage}=require('./image');
const isId=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
function readContainer(t,name){const rows=JSON.parse(t.call(['container','inspect',name]).toString());assert.ok(Array.isArray(rows)&&rows.length===1);return rows[0];}
function sample(s){
 assert.ok(s&&typeof s==='object');const cpu=String(s.CPUPerc),memory=String(s.MemPerc),pids=String(s.PIDs);
 assert.match(cpu,/^\d+(?:\.\d+)?%$/);assert.match(memory,/^\d+(?:\.\d+)?%$/);assert.match(pids,/^\d+$/);
 const a=Number(cpu.slice(0,-1)),b=Number(memory.slice(0,-1)),c=Number(pids);assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&integer(c,0,100000));return {cpuPercent:a,memoryPercent:b,pids:c};
}
function cleanup(t,name,nonce,expectedId){
 const rows=t.call(['container','ls','-aq','--no-trunc','--filter','name=^/'+name+'$']).toString().trim().split(/\s+/).filter(Boolean);
 if(!rows.length){assert.equal(expectedId,null,'owned container disappeared before cleanup');return;}
 assert.equal(rows.length,1);const id=rows[0];assert.ok(isId(id));if(expectedId)assert.equal(id,expectedId);
 const c=readContainer(t,id);assert.equal(c.Name,'/'+name);assert.equal(c.Config.Labels[label],nonce);assert.equal(c.Id,id);
 t.call(['container','rm','--force',id]);
 assert.equal(t.call(['container','ls','-aq','--no-trunc','--filter','name=^/'+name+'$']).toString().trim(),'','cleanup not verified');
}
async function run(t,image,p=laptop,{lockPath=path.join(os.tmpdir(),'cosmic-offline-sandbox.lock')}={}){
 p=limits(p);assert.match(image,imagePattern);fs.mkdirSync(lockPath,{mode:0o700});
 const nonce=crypto.randomBytes(32).toString('hex'),name='cosmic-probe-'+crypto.randomBytes(16).toString('hex');
 let id=null,attempted=false,cleanupOk=false,primaryError=null;
 try{
  const imageEvidence=inspectImage(t,image);
  attempted=true;id=t.call(createArgs(image,name,nonce,p)).toString().trim();assert.ok(isId(id),'invalid container ID');
  const config=inspect(readContainer(t,id),id,image,name,nonce,p);
  const start=Date.now(),peaks={cpuPercent:0,memoryPercent:0,pids:0};
  const result=await t.attached(['container','start','-ai',id],Buffer.from(nonce+'\n'),p,x=>{const s=sample(x);for(const k of Object.keys(peaks))peaks[k]=Math.max(peaks[k],s[k]);});
  const elapsedMs=Date.now()-start;assert.ok(elapsedMs<=p.timeoutMs+1000,'wall clock exceeded');
  const final=readContainer(t,id);inspect(final,id,image,name,nonce,p);
  assert.equal(final.State.Running,false);assert.equal(final.State.OOMKilled,false);assert.equal(final.State.ExitCode,0);
  assert.ok(result.samples>0,'resource sampling unavailable');assert.ok(peaks.pids<=p.pids,'process budget violated');
  const evidence=grade(result.stdout,nonce);
  cleanup(t,name,nonce,id);cleanupOk=true;
  return {classification:'benign-offline-docker-probe',image:imageEvidence,config,evidence,elapsedMs,resourceSamples:result.samples,peaks,cleanupVerified:true,modelCalls:0,liveExecution:'disabled',hostIsolationVerified:false};
 }catch(err){
  primaryError=err;throw err;
 }finally{
  if(!attempted)cleanupOk=true;
  if(attempted&&!cleanupOk){
   try{cleanup(t,name,nonce,isId(id)?id:null);cleanupOk=true;}
   catch(cleanupError){
    const detail=[primaryError?.message,cleanupError?.message].filter(Boolean).join('; cleanup error: ');
    throw Error('sandbox cleanup not verified; lock retained for manual incident review'+(detail?' ('+detail+')':''));
   }
  }
  if(cleanupOk)fs.rmdirSync(lockPath);
 }
}
module.exports={run,cleanup,sample};
