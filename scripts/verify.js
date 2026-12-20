#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const { hashDir, validateCatalog }=require('../bin/integrity');
const { parseFrontmatter }=require('./frontmatter');
const ROOT=path.resolve(__dirname,'..');
const file=path.join(ROOT,'registry','skills.json');
const data=JSON.parse(fs.readFileSync(file,'utf8'));
const update=process.argv.includes('--update');
if(!update) validateCatalog(data.skills);
require('../bin/adapters').validateRegistry();
require('../bin/profiles').validateProfiles();
const errors=[];
const discovered=[];
function walkSkills(dir) {
 for(const e of fs.readdirSync(dir,{withFileTypes:true})) {
  const p=path.join(dir,e.name);
  if(e.isSymbolicLink()) throw new Error('symlink: '+p);
  if(e.isDirectory()) walkSkills(p);
  else if(e.name==='SKILL.md') discovered.push(path.relative(ROOT,dir).split(path.sep).join('/'));
 }
}
walkSkills(path.join(ROOT,'skills'));
const listed=data.skills.map(s=>s.path).sort();
if(discovered.sort().join('|')!==listed.join('|')) errors.push('skills/ and registry do not match');
const packs=require('../packs/packs.json');
const names=new Set(data.skills.map(s=>s.name));
for(const [pack,members] of Object.entries(packs)){
 if(!Array.isArray(members)||!members.length||new Set(members).size!==members.length||members.some(n=>!names.has(n))) errors.push('invalid pack: '+pack);
}
for(const s of data.skills) {
 if(s.path!==`skills/${s.domain}/${s.name}` || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.domain)) errors.push('invalid skill path: '+s.name);
 if(!packs[s.pack]?.includes(s.name)||!packs[s.domain]?.includes(s.name)) errors.push('missing pack membership: '+s.name);
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
const seen=new Set();
for(const skill of data.skills){
 const dir=path.join(ROOT,skill.path); const bad=m=>errors.push(`${skill.name}: ${m}`);
 if(seen.has(skill.name)) bad('duplicate catalog entry'); seen.add(skill.name);
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill.name) || skill.name.length>64) bad('invalid skill name');
 if(!fs.existsSync(path.join(dir,'SKILL.md'))){bad('missing SKILL.md');continue;}
 const content=fs.readFileSync(path.join(dir,'SKILL.md'),'utf8');
 let name, desc;
 try { ({name, description:desc}=parseFrontmatter(content)); } catch(e) { bad('invalid YAML: '+e.message); continue; }
 if(desc!==skill.description) bad('registry description mismatch');
 if(name!==skill.name) bad(`frontmatter name mismatch: ${name}`);
 if(!desc || desc.length>1024 || /[<>]/.test(desc)) bad('description must be 1-1024 chars and contain no angle brackets');
 if(Buffer.byteLength(content)>24000) bad('SKILL.md exceeds 24,000 bytes');
 const required=['## Activation','## When not to use','## Workflow','## Success criteria (measurable)','## Guardrails','## Context budget','## References'];
 for(const heading of required) if(!content.includes(heading)) bad(`missing required section ${heading}`);
 if(!/Positive example:/i.test(content)) bad('missing positive activation example');
 const negative=(content.match(/^-\s+/gm)||[]).length;
 const noUse=(content.match(/^-\s+(?:Do not activate|Route )/gmi)||[]).length;
 if(noUse<2) bad('requires at least two explicit negative routing examples');
 const criteria=(content.match(/^- \[ \] /gm)||[]).length;
 if(criteria<3) bad('requires at least three measurable checkbox success criteria');
 const estimatedTokens=Math.ceil(content.trim().split(/\s+/).length*1.35);
 if(estimatedTokens>1200) bad(`context footprint ${estimatedTokens} estimated tokens exceeds 1,200`);
 if(!/Use (?:when|for|before|during|after) .*Do not use when/i.test(desc)) bad('description must include a positive trigger and a negative boundary');
 const hash=hashDir(dir); if(update) skill.sha256=hash; else if(skill.sha256!==hash) bad('checksum mismatch; run node scripts/verify.js --update after reviewing changes');
}
if(errors.length){console.error(errors.map(x=>'FAIL '+x).join('\n'));process.exit(1);}
if(update) fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
console.log(`OK ${data.skills.length} skills validated; checksums ${update?'updated':'matched'}.`);
