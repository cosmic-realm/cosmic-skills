'use strict';
const {skills}=require('../registry/skills.json');
const packs=require('../packs/packs.json');
const registry=require('../registry/profiles.json');
const ids=Object.keys(registry.profiles);
const allowedKeys=new Set(['description','packs','include','exclude']);
function resolveNames(p){
 const set=new Set(p.packs.flatMap(k=>packs[k]));
 for(const n of p.include||[])set.add(n);
 for(const n of p.exclude||[])set.delete(n);
 return set;
}
function validateProfiles(data=registry) {
 if(data.schema_version!==1||!data.profiles||typeof data.profiles!=='object'||Array.isArray(data.profiles))throw Error('invalid profile registry');
 const names=new Set(skills.map(s=>s.name));
 for(const [id,p] of Object.entries(data.profiles)){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)||!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).some(k=>!allowedKeys.has(k)))throw Error('invalid profile: '+id);
  if(typeof p.description!=='string'||!p.description.trim()||!Array.isArray(p.packs)||!p.packs.length||new Set(p.packs).size!==p.packs.length||p.packs.some(k=>!Object.hasOwn(packs,k)||!Array.isArray(packs[k])||packs[k].some(n=>!names.has(n))))throw Error('invalid profile: '+id);
  for(const field of ['include','exclude']){
   if(p[field]!==undefined&&(!Array.isArray(p[field])||new Set(p[field]).size!==p[field].length||p[field].some(n=>!names.has(n))))throw Error('invalid profile '+field+': '+id);
  }
  const inc=new Set(p.include||[]);
  if((p.exclude||[]).some(n=>inc.has(n))||resolveNames(p).size===0)throw Error('conflicting or empty profile: '+id);
 }
 if(!Object.hasOwn(data.profiles,'complete')||resolveNames(data.profiles.complete).size!==skills.length)throw Error('complete profile must cover the catalogue');
 return data;
}
function selectProfile(id){
 validateProfiles();
 if(!Object.hasOwn(registry.profiles,id))throw Error('unknown profile: '+id+'. Allowed: '+ids.join(', '));
 const selected=resolveNames(registry.profiles[id]);
 return skills.filter(s=>selected.has(s.name));
}
function listProfiles(){validateProfiles();return ids.map(id=>({id,...registry.profiles[id],skills:selectProfile(id).map(s=>s.name)}));}
module.exports={validateProfiles,selectProfile,listProfiles};
