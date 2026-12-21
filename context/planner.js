'use strict';
const {skills,rank,similarity,clauses}=require('../evals/lib/catalog');
const {agentProfile}=require('./agents');
const {selectProfile}=require('../bin/profiles');
const {sum,measure}=require('./measurement');
const byName=new Map(skills.map(s=>[s.name,s]));
function integer(n,name,min=0,max=100000000){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('invalid '+name);return n;}
// Advisory only: all catalogue entries remain searchable. Never execute anything
// in a prompt, read filesystem paths from it or automatically select an install.
function shortlist(task,{limit=10,profile='complete',include=[]}={}){
 if(typeof task!=='string'||!task.trim()||Buffer.byteLength(task)>16000)throw Error('task must be nonempty and at most 16,000 bytes');
 integer(limit,'limit',1,284);
 if(!Array.isArray(include)||include.some(n=>!byName.has(n)))throw Error('unknown explicit skill');
 const allowed=new Set(selectProfile(profile).map(s=>s.name));
 const lower=task.toLowerCase(),exact=skills.filter(s=>new RegExp('(?:^|[^a-z0-9-])'+s.name+'(?:$|[^a-z0-9-])').test(lower)).map(s=>s.name);
 const explicit=new Set(include);
 // Exact exclusion phrases are stronger evidence than incidental overlap.
 const normalized=lower.replace(/[^a-z0-9]+/g,' ').trim();
 const excluded=s=>clauses(s.description).exclusion.toLowerCase().split(/\s+or\s+/).some(phrase=>{
   const words=phrase.replace(/[^a-z0-9]+/g,' ').trim();
   return words.split(' ').length>=3&&(' '+normalized+' ').includes(' '+words+' ');
 });
 // Literal mentions are signals, not authorization; prompts may negate names.
 const rows=rank(task).map(r=>{
   const s=byName.get(r.skill),negative=similarity(task,clauses(s.description).exclusion),exactName=exact.includes(s.name);
   return {skill:s.name,domain:s.domain,score:r.score,negativeOverlap:negative,exclusionMatch:excluded(s),explicitSelection:explicit.has(s.name),nameMention:exactName,inProfile:allowed.has(s.name)};
 }).filter(r=>r.score>0||r.nameMention||r.explicitSelection);
 rows.sort((a,b)=>Number(b.explicitSelection)-Number(a.explicitSelection)||Number(a.exclusionMatch)-Number(b.exclusionMatch)||Number(b.nameMention)-Number(a.nameMention)||b.score-a.score||a.skill.localeCompare(b.skill));
 const candidates=rows.slice(0,Math.max(limit,explicit.size));
 const routing=require('../registry/routing.json');
 const related=new Set();
 for(const r of candidates.slice(0,3))for(const x of routing.skills.find(s=>s.name===r.skill).related){if(!candidates.some(c=>c.skill===x.skill))related.add(x.skill);}
 const ambiguous=!candidates.length||candidates[0].score===0||(!candidates[0].explicitSelection&&candidates.length>1&&candidates[0].score-candidates[1].score<0.03)||candidates.some(c=>c.exclusionMatch||c.negativeOverlap>c.score);
 return {mode:'advisory-only',decision:'native-agent-or-human',profile,limit,candidates,relatedReviewCandidates:[...related],ambiguous,otherMatches:Math.max(0,rows.length-candidates.length),outsideProfile:candidates.filter(c=>!c.inProfile).map(c=>c.skill),catalogueSize:skills.length,expandable:true,automaticActivation:false};
}
function plan(registry,options){
 const {agent='codex',task,profile='complete',limit=10,include=[],contextWindow,system=0,history=0,repository=0,tools=0,output=0,reasoning=0,pathOverhead=0,metadataMode='name-description'}=options;
 const client=agentProfile(agent),selected=selectProfile(profile),ids=new Set(selected.map(s=>s.name)),rows=registry.skills.filter(r=>ids.has(r.name));
 if(!['name-description','name-only'].includes(metadataMode))throw Error('unknown metadata mode');
 const pool=shortlist(task,{limit,profile,include});
 const active=registry.skills.filter(r=>pool.candidates.some(c=>c.skill===r.name));
 const discovery=sum(rows,metadataMode==='name-only'?'nameOnly':'metadata').estimatedTokens;
 const instructions=sum(active,'body').estimatedTokens;
 const buckets={task:measure(task).estimatedTokens,discovery,pathOverhead,system,history,repository,tools,output,reasoning,candidateInstructions:instructions};
 for(const [k,v] of Object.entries(buckets))integer(v,k);
 const estimatedTotal=Object.values(buckets).reduce((a,b)=>a+b,0);
 const capacity=contextWindow==null?null:integer(contextWindow,'context window',1);
 return {schema_version:1,mode:'advisory-only',method:registry.method,client,profile,metadataMode,profileSkills:rows.length,estimatedTotal,capacity,estimatedRemaining:capacity===null?null:capacity-estimatedTotal,overBudget:capacity===null?null:estimatedTotal>capacity,buckets,shortlist:pool,limitations:['Candidate body sum is a scenario, not actual activation.','Name-only estimate is especially weak for hyphenated identifiers.','Set path/client overhead and all reserves explicitly; unspecified buckets are zero. Skills outside the selected profile are advisory expansion candidates.','No native settings modified, no API calls, no prompt content echoed.']};
}
module.exports={shortlist,plan};
