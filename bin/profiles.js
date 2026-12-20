'use strict';
const {skills}=require('../registry/skills.json');
const packs=require('../packs/packs.json');
const registry=require('../registry/profiles.json');
const ids=Object.keys(registry.profiles);
function validateProfiles(data=registry) {
 if(data.schema_version!==1||!data.profiles||typeof data.profiles!=='object'||Array.isArray(data.profiles))throw Error('invalid profile registry');
 const names=new Set(skills.map(s=>s.name));
 for(const [id,p] of Object.entries(data.profiles)){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)||!p||typeof p.description!=='string'||!p.description.trim()||!Array.isArray(p.packs)||!p.packs.length||new Set(p.packs).size!==p.packs.length||p.packs.some(k=>!Object.hasOwn(packs,k)||!Array.isArray(packs[k])||packs[k].some(n=>!names.has(n))))throw Error('invalid profile: '+id);
 }
 if(!Object.hasOwn(data.profiles,'complete')||new Set(data.profiles.complete.packs.flatMap(k=>packs[k])).size!==skills.length)throw Error('complete profile must cover the catalogue');
 return data;
}
function selectProfile(id){
 validateProfiles();
 if(!Object.hasOwn(registry.profiles,id))throw Error('unknown profile: '+id+'. Allowed: '+ids.join(', '));
 const names=new Set(registry.profiles[id].packs.flatMap(k=>packs[k]));
 return skills.filter(s=>names.has(s.name));
}
function listProfiles(){return ids.map(id=>({id,...registry.profiles[id],skills:selectProfile(id).map(s=>s.name)}));}
module.exports={validateProfiles,selectProfile,listProfiles};
