'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {verifySource,validateCatalog}=require('../bin/integrity');
const {skills}=require('../registry/skills.json');
const ROOT=path.resolve(__dirname,'..');
const method='ceil-whitespace-words-times-1.35-v1';
const words=s=>s.trim()?s.trim().split(/\s+/u).length:0;
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
function measure(s){
 const w=words(s);
 return {bytes:Buffer.byteLength(s,'utf8'),characters:[...s].length,words:w,estimatedTokens:Math.ceil(w*135/100)};
}
// Raw text measurements, not an assertion about any provider tokenizer.
function components(s,root=ROOT){
 const dir=verifySource(root,s),file=path.join(dir,'SKILL.md');
 const bytes=fs.readFileSync(file),text=bytes.toString('utf8');
 if(!Buffer.from(text).equals(bytes))throw Error('invalid UTF-8: '+s.name);
 const m=text.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/);
 if(!m)throw Error('missing frontmatter: '+s.name);
 const body=text.slice(m[0].length),sections={};
 const headings=[...body.matchAll(/^## ([^\r\n]+)\r?\n/gm)];
 for(let i=0;i<headings.length;i++){
  const h=headings[i],name=h[1];
  if(Object.hasOwn(sections,name))throw Error('duplicate context section: '+s.name+' '+name);
  const content=body.slice(h.index+h[0].length,headings[i+1]?.index??body.length);
  sections[name]={...measure(content),sha256:digest(content.trim())};
 }
 const metadata=s.name+' '+s.description;
 return {name:s.name,domain:s.domain,source_sha256:s.sha256,text_sha256:digest(bytes),
  metadata_sha256:digest(metadata),name_sha256:digest(s.name),body_sha256:digest(body),
  metadata:measure(metadata),nameOnly:measure(s.name),body:measure(body),document:measure(text),sections};
}
function buildRegistry(catalog=skills,root=ROOT){
 validateCatalog(catalog);
 return {schema_version:1,method,metadataFormat:'name + single space + description; excludes paths and formatting',skills:catalog.map(s=>components(s,root))};
}
function validateRegistry(data,root=ROOT){
 const expected=buildRegistry(skills,root);
 if(JSON.stringify(data)!==JSON.stringify(expected))throw Error('stale or invalid context registry; regenerate only from verified canonical sources');
 return expected;
}
function sum(rows,field){
 return rows.reduce((a,r)=>{for(const k of Object.keys(a))a[k]+=r[field][k];return a;},{bytes:0,characters:0,words:0,estimatedTokens:0});
}
function serializeRegistry(data){
 const {skills:rows,...header}=data;
 return JSON.stringify(header).slice(0,-1)+',\n"skills":[\n'+rows.map(r=>JSON.stringify(r)).join(',\n')+'\n]}\n';
}
module.exports={ROOT,method,serializeRegistry,words,measure,digest,components,buildRegistry,validateRegistry,sum};
