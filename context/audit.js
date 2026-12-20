'use strict';
const {sum,measure}=require('./measurement');
const {skills,similarity,clauses}=require('../evals/lib/catalog');
const {listProfiles}=require('../bin/profiles');
function audit(registry){
 const rows=registry.skills,byName=new Map(rows.map(r=>[r.name,r]));
 const groups={};
 for(const r of rows)for(const [section,m] of Object.entries(r.sections)){
   const group=groups[section]??=new Map(),key=m.sha256;
   const entry=group.get(key)||{sha256:key,skills:[],wordsPerCopy:m.words};
   entry.skills.push(r.name);group.set(key,entry);
 }
 const repeated=Object.entries(groups).flatMap(([section,group])=>[...group.values()].filter(x=>x.skills.length>1).map(x=>({section,...x,action:'review-only; preserve standalone guardrails'})));
 const descriptions=skills.map(s=>{
   const c=clauses(s.description),candidate='Use when '+c.trigger+'. Do not use when '+c.exclusion+'.';
   const original=byName.get(s.name).metadata.estimatedTokens,proposed=measure(s.name+' '+candidate).estimatedTokens;
   return {name:s.name,characters:[...s.description].length,estimatedTokens:original,
    candidate:proposed<original?{description:candidate,estimatedTokens:proposed,estimatedDelta:original-proposed,warning:'Scope summary removed; human must verify meaning and routing before any edit.'}:null,
    action:'review; no automatic edits'};
 }).sort((a,b)=>b.characters-a.characters||a.name.localeCompare(b.name));
 const overlaps=[];
 for(let i=0;i<skills.length;i++)for(let j=i+1;j<skills.length;j++){
   const score=similarity(skills[i].description,skills[j].description);
   if(score>=0.45)overlaps.push({skills:[skills[i].name,skills[j].name],score:Number(score.toFixed(4)),action:'review-only; not semantic duplication'});
 }
 const total=sum(rows,'metadata').estimatedTokens;
 return {schema_version:1,method:registry.method,skillCount:rows.length,document:sum(rows,'document'),metadata:sum(rows,'metadata'),body:sum(rows,'body'),overBudget:rows.filter(r=>r.document.estimatedTokens>1200).map(r=>r.name),domains:[...new Set(rows.map(r=>r.domain))].sort().map(domain=>{const rs=rows.filter(r=>r.domain===domain);return {domain,skills:rs.length,metadata:sum(rs,'metadata'),document:sum(rs,'document')};}),profiles:listProfiles().map(p=>{const rs=p.skills.map(n=>byName.get(n)),m=sum(rs,'metadata');return {id:p.id,skills:rs.length,metadata:m,estimatedMetadataReduction:1-m.estimatedTokens/total};}),descriptionReview:descriptions,overlapReview:overlaps,repeatedSections:repeated,disclosureReview:rows.map(r=>({skill:r.name,documentEstimate:r.document.estimatedTokens,optionalReferenceSectionEstimate:r.sections.References?.estimatedTokens??0,action:r.document.estimatedTokens>1000?'review optional resources only; preserve mandatory sections':'retain compact canonical document'})),canonicalChanges:0};
}
module.exports={audit};
