'use strict';
const path = require('node:path');
const {stat,safePath} = require('./integrity');
const registry = require('../registry/agents.json');
const {agents,legacy_all} = registry;
const ids = Object.keys(agents);
const relative = /^\.[a-z0-9-]+(?:\/[a-z0-9-]+)*\/skills$/;
function validateRegistry(data=registry) {
  if (data.schema_version!==1 || !data.agents || !Array.isArray(data.legacy_all)) throw Error('invalid agent registry');
  const keys=Object.keys(data.agents);
  if (new Set(data.legacy_all).size!==data.legacy_all.length || data.legacy_all.some(k=>!keys.includes(k))) throw Error('invalid legacy tools');
  for (const [id,a] of Object.entries(data.agents)) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || !a.label || !Array.isArray(a.surfaces) || !a.surfaces.length ||
        !Array.isArray(a.executables) || a.executables.some(e=>! /^[a-z0-9-]+$/.test(e)) ||
        !/^https:\/\//.test(a.source) || a.activation!=='unverified' || typeof a.precedence!=='string') throw Error('invalid agent: '+id);
    for (const scope of ['project','global']) {
      const aliases=a[scope+'_aliases'];
      if (!Array.isArray(aliases) || ![a[scope],...aliases].every(p=>typeof p==='string'&&relative.test(p)) ||
          new Set([a[scope],...aliases]).size!==aliases.length+1) throw Error('invalid agent paths: '+id);
    }
  }
}
validateRegistry();
function selectTools(value) {
  if(value==='all') return [...legacy_all];
  if(value==='all-supported') return [...ids];
  const picked=[...new Set(value.split(',').map(s=>s.trim()).filter(Boolean))];
  if(!picked.length || picked.some(x=>!ids.includes(x))) throw Error('unknown or empty tool: '+value+'. Allowed: '+ids.join(', '));
  return picked;
}
function resolveRoot(base,relativePath) {
  const dir=safePath(base,path.join(base,...relativePath.split('/')));
  if(stat(dir)&&!stat(dir).isDirectory()) throw Error('not a directory: '+dir);
  return dir;
}
// Registry paths are exact lowercase ASCII; aliases share an identical physical path.
// No symlink is followed and no home/environment is inferred from a project.
function targets(base,scope,selected) {
  const map=new Map();
  for(const id of selected) {
    const dir=resolveRoot(base,agents[id][scope]);
    map.set(dir,[...(map.get(dir)||[]),id]);
  }
  return map;
}
function consumers(relativePath,scope) {
  return ids.filter(id=>[agents[id][scope],...agents[id][scope+'_aliases']].includes(relativePath));
}
function relativeRoot(base,dir) {return path.relative(base,dir).split(path.sep).join('/');}
module.exports={registry,agents,ids,validateRegistry,selectTools,resolveRoot,targets,consumers,relativeRoot};
