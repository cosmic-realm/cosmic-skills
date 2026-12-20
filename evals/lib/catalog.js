'use strict';
const {skills}=require('../../registry/skills.json');
const byName=new Map(skills.map(s=>[s.name,s]));
const tokens=s=>[...new Set(s.toLowerCase().match(/[a-z0-9]+/g)||[])].filter(x=>!['the','a','an','when','use','for','and','or','to','of','in','with','does','not','is','only','task'].includes(x));
function clauses(description){
  const [positive,negative='']=description.split(/Do not use when\s+/i);
  const trigger=positive.match(/Use (?:when|for|before|during|after) (.+?)\.?\s*$/i)?.[1]||positive;
  return {positive:positive.trim(),trigger:trigger.replace(/\.$/,''),exclusion:negative.replace(/\.$/,'').trim()};
}
function similarity(a,b){
  const x=new Set(tokens(a)),y=new Set(tokens(b));return [...x].filter(t=>y.has(t)).length/(new Set([...x,...y]).size||1);
}
function rank(prompt, catalog=skills){
  return catalog.map(s=>({skill:s.name,score:similarity(prompt,s.name.replaceAll('-',' ')+' '+clauses(s.description).positive)})).sort((a,b)=>b.score-a.score||a.skill.localeCompare(b.skill));
}
function buildRegistry(legacy){
  const cases=new Map(legacy.cases.map(c=>[c.skill,c]));
  return {schema_version:1,skills:skills.map(s=>{
    const c=clauses(s.description), explicit=new Set();
    for(const p of cases.get(s.name).negative)for(const n of p.match(/\b[a-z0-9]+(?:-[a-z0-9]+)+\b/g)||[])if(n!==s.name&&byName.has(n))explicit.add(n);
    const related=[...explicit].map(skill=>({skill,reason:'legacy-explicit-handoff'}));
    for(const candidate of rank(c.positive).filter(x=>x.skill!==s.name&&x.score>0&&!explicit.has(x.skill)).slice(0,3))
      related.push({skill:candidate.skill,reason:'lexical-review-candidate',similarity:Number(candidate.score.toFixed(4))});
    return {name:s.name,domain:s.domain,source_sha256:s.sha256,trigger:c.trigger,exclusion:c.exclusion,related};
  })};
}
module.exports={skills,byName,clauses,similarity,rank,buildRegistry};

// Review candidates only: this diagnostic must never intercept tool activation.
function inspectIntent(prompt){
 if(typeof prompt!=='string'||!prompt.trim())throw Error('nonempty prompt required');
 const candidates=rank(prompt).filter(r=>r.score>0).slice(0,5);
 return {mode:'advisory-only',candidates:candidates.map(r=>({...r,domain:byName.get(r.skill).domain})),
   possibleAmbiguity:candidates.length>1&&candidates[0].score-candidates[1].score<0.03,
   decision:'native-agent-or-human'};
}
function conflicts(registry){
 const names=new Map(registry.skills.map(s=>[s.name,s]));
 const pairs=new Map();
 for(const s of registry.skills)for(const edge of s.related){
  const key=[s.name,edge.skill].sort().join('|');
  const p=pairs.get(key)||{skills:key.split('|'),relations:[]};
  p.relations.push({from:s.name,to:edge.skill,reason:edge.reason,...(edge.similarity!=null?{similarity:edge.similarity}:{})});pairs.set(key,p);
 }
 return [...pairs.values()].filter(p=>p.skills.every(n=>names.has(n))).sort((a,b)=>b.relations.length-a.relations.length||a.skills.join('|').localeCompare(b.skills.join('|')));
}
module.exports.inspectIntent=inspectIntent;
module.exports.conflicts=conflicts;
