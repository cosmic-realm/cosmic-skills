'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {safePath,stat}=require('../../bin/integrity');
// Read-only deterministic outcomes, no evaluation of agent-supplied commands.
function scoreOutcome(spec,workspace){
 if(!spec||typeof spec.id!=='string'||!Array.isArray(spec.checks)||!spec.checks.length||new Set(spec.checks.map(c=>c.id)).size!==spec.checks.length)throw Error('invalid or empty outcome specification');
 const base=fs.realpathSync(workspace);
 const checks=spec.checks.map(check=>{
  if(typeof check.id!=='string'||!['sha256','json-equals'].includes(check.type)||check.type==='sha256'&&!/^[a-f0-9]{64}$/.test(check.expected)||check.type==='json-equals'&&(!Array.isArray(check.keys)||check.keys.some(k=>typeof k!=='string')))throw Error('invalid outcome check');
  if(typeof check.path!=='string'||path.isAbsolute(check.path))throw Error('invalid artifact path');
  const file=safePath(base,path.resolve(base,check.path)),s=stat(file);
  if(!s?.isFile()||s.size>1024*1024)return {id:check.id,status:'missing-or-unsafe'};
  const bytes=fs.readFileSync(file),digest=crypto.createHash('sha256').update(bytes).digest('hex');
  let pass=false;
  if(check.type==='sha256')pass=digest===check.expected;
  else if(check.type==='json-equals'){
   try{
    let value=JSON.parse(bytes);
    for(const key of check.keys){if(!value||!Object.hasOwn(value,key))throw Error('missing field');value=value[key];}
    pass=require('node:util').isDeepStrictEqual(value,check.expected);
   }catch{}
  }else throw Error('unsupported outcome check');
  return {id:check.id,status:pass?'pass':'fail',sha256:digest};
 });
 return {id:spec.id,passed:checks.every(x=>x.status==='pass'),checks};
}
module.exports={scoreOutcome};
