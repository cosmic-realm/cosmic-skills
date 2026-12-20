'use strict';
const {loadCases}=require('../lib/dataset');
const {skills,rank}=require('../lib/catalog');
const {selectProfile}=require('../../bin/profiles');
const {shortlist}=require('../../context/planner');
const {sum}=require('../../context/measurement');
function benchmark(registry,{cases=loadCases(),limit=10,profile='complete'}={}){
 const byName=new Map(registry.skills.map(r=>[r.name,r]));
 const profileNames=new Set(selectProfile(profile).map(s=>s.name));
 const rows=[];
 for(const c of cases){
  const advisory=shortlist(c.prompt,{limit,profile}),selected=advisory.candidates.map(r=>r.skill);
  const baseline=rank(c.prompt).filter(r=>r.score>0).slice(0,limit).map(r=>r.skill);
  const required=c.expected.required,forbidden=c.expected.forbidden;
  rows.push({split:c.split,kind:c.kind,required:required.length,baselineHits:required.filter(n=>baseline.includes(n)).length,candidateHits:required.filter(n=>selected.includes(n)).length,profileHits:required.filter(n=>profileNames.has(n)).length,forbiddenCandidates:forbidden.filter(n=>selected.includes(n)).length,completeRequired:required.length?Number(required.every(n=>selected.includes(n))):null,baselineComplete:required.length?Number(required.every(n=>baseline.includes(n))):null,candidateMetadata:sum(selected.map(n=>byName.get(n)),'metadata').estimatedTokens,ambiguous:advisory.ambiguous});
 }
 const groups={};
 for(const r of rows){
  const key=r.split+':'+r.kind;
  const g=groups[key]??={cases:0,required:0,baselineHits:0,candidateHits:0,profileHits:0,forbiddenCandidates:0,completeRequired:0,baselineComplete:0,requiredCases:0,candidateMetadata:0,ambiguous:0};
  g.cases++;for(const k of ['required','baselineHits','candidateHits','profileHits','forbiddenCandidates','candidateMetadata'])g[k]+=r[k];
  if(r.completeRequired!==null){g.requiredCases++;g.completeRequired+=r.completeRequired;g.baselineComplete+=r.baselineComplete;}g.ambiguous+=Number(r.ambiguous);
 }
 return {schema_version:1,method:'offline-candidate-coverage-not-activation',labels:'provisional; not reviewed gold labels',cases:rows.length,limit,profile,fullCatalogue:skills.length,profileMetadata:sum(registry.skills.filter(r=>profileNames.has(r.name)),'metadata'),groups,liveExecution:false};
}
module.exports={benchmark};
