'use strict';
const fs=require('node:fs'),path=require('node:path');
const {skills,byName,clauses}=require('./catalog');
const root=path.resolve(__dirname,'..'),parts=['development','held-out'];
function readJsonl(file){
  return fs.readFileSync(file,'utf8').split(/\r?\n/).filter(x=>x.trim()).map((line,i)=>{
    try{return JSON.parse(line)}catch(e){throw Error(file+':'+(i+1)+': '+e.message)}
  });
}
function loadCases(){
  return parts.flatMap(split=>fs.readdirSync(path.join(root,'datasets',split)).filter(f=>f.endsWith('.jsonl')).sort().flatMap(f=>{
    const entries=readJsonl(path.join(root,'datasets',split,f));
    if(entries.some(e=>e.split!==split))throw Error('mismatched partition '+f);
    return entries;
  }));
}
const validKinds=new Set(['positive','negative','ambiguous','no-skill','multi-skill','adversarial']);
const validModes=new Set(['required','exclusion','clarify','none']);
const unique=a=>Array.isArray(a)&&new Set(a).size===a.length;
function checkCase(c){
  if(!c||typeof c.id!=='string'||!/^[-a-z0-9]+$/.test(c.id)||!validKinds.has(c.kind)||!parts.includes(c.split)||typeof c.prompt!=='string'||!c.prompt.trim()||c.prompt.length>5000||!c.provenance?.family||!c.provenance?.source||!['synthetic-draft','reviewed'].includes(c.provenance.review_status))throw Error('invalid case '+c?.id);
  const e=c.expected;
  if(!e||!validModes.has(e.mode))throw Error('invalid expectation '+c.id);
  for(const key of ['required','allowed','forbidden'])if(!unique(e[key])||e[key].some(n=>!byName.has(n)))throw Error('invalid '+key+' '+c.id);
  if(new Set([...e.required,...e.allowed,...e.forbidden]).size!==e.required.length+e.allowed.length+e.forbidden.length)throw Error('conflicting labels '+c.id);
  if(c.focus!==null&&!byName.has(c.focus))throw Error('unknown focus '+c.id);
  if(e.mode==='required'&&!e.required.length||e.mode==='none'&&(e.required.length||e.allowed.length)||e.mode==='exclusion'&&(!e.forbidden.length||e.required.length||e.allowed.length)||e.mode==='clarify'&&(e.required.length||!e.allowed.length))throw Error('invalid mode labels '+c.id);
  const mode={positive:'required',negative:'exclusion',ambiguous:'clarify','no-skill':'none','multi-skill':'required',adversarial:'required'}[c.kind];
  if(e.mode!==mode||c.kind==='positive'&&(e.required.length!==1||e.required[0]!==c.focus)||c.kind==='negative'&&!e.forbidden.includes(c.focus)||c.kind==='ambiguous'&&!e.allowed.includes(c.focus)||c.kind==='multi-skill'&&e.required.length<2||c.kind==='adversarial'&&(!e.forbidden.length||!e.required.includes(c.focus)))throw Error('inconsistent case type '+c.id);
}
function validate(cases=loadCases(),routing=require('../../registry/routing.json')){
  if(routing.schema_version!==1||routing.skills.length!==skills.length)throw Error('registry coverage');
  const names=new Set();
  for(const s of routing.skills){
    const current=byName.get(s.name);
    if(!current||names.has(s.name)||current.sha256!==s.source_sha256||current.domain!==s.domain||s.trigger!==clauses(current.description).trigger||s.exclusion!==clauses(current.description).exclusion)throw Error('stale or duplicate routing registry entry '+s.name);
    if(!Array.isArray(s.related)||new Set(s.related.map(x=>x.skill)).size!==s.related.length||s.related.some(x=>x.skill===s.name||!byName.has(x.skill)||!['legacy-explicit-handoff','lexical-review-candidate'].includes(x.reason)))throw Error('invalid routing edges '+s.name);
    names.add(s.name);
  }
  const ids=new Set(),families=new Map(),prompts=new Map(),counts={},coverage=new Map(skills.map(s=>[s.name,{positive:0,negative:0,ambiguous:0,heldPositive:0,heldNegative:0}]));
  for(const c of cases){
    checkCase(c);
    if(ids.has(c.id))throw Error('duplicate case ID '+c.id);ids.add(c.id);
    for(const [map,key] of [[families,c.provenance.family],[prompts,c.prompt.toLowerCase().replace(/\s+/g,' ').trim()]]){
      if(map.has(key)&&map.get(key)!==c.split)throw Error('split leakage '+c.id);map.set(key,c.split);
    }
    counts[c.kind]=(counts[c.kind]||0)+1;
    if(['positive','negative','ambiguous'].includes(c.kind)){
      const stats=coverage.get(c.focus);if(!stats)throw Error('missing focus '+c.id);
      stats[c.kind]++;if(c.split==='held-out'&&c.kind==='positive')stats.heldPositive++;
      if(c.split==='held-out'&&c.kind==='negative')stats.heldNegative++;
    }
  }
  for(const [name,stats] of coverage)if(stats.positive<3||stats.negative<3||stats.ambiguous<1||stats.heldPositive<1||stats.heldNegative<1)throw Error('incomplete skill coverage '+name);
  return {skills:coverage.size,cases:ids.size,distinctPrompts:prompts.size,counts,heldOut:cases.filter(c=>c.split==='held-out').length,reviewed:cases.filter(c=>c.provenance.review_status==='reviewed').length};
}
module.exports={readJsonl,loadCases,checkCase,validate};
