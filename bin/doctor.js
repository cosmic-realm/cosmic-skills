'use strict';
const fs=require('node:fs'),path=require('node:path');
const {stat,safePath,fingerprint,verifySource}=require('./integrity');
const {readRaw,parseManifest,assertIdle}=require('./transaction');
const {agents,resolveRoot,consumers}=require('./adapters');
function executableHint(names, env=process.env) {
  const extensions=process.platform==='win32'?['.exe','.cmd','.bat','']:[''];
  for(const dir of (env.PATH||env.Path||'').split(path.delimiter).filter(p=>path.isAbsolute(p)))
    for(const name of names) for(const ext of extensions) {
      try { const p=path.join(dir,name+ext); if(fs.statSync(p).isFile()) return true; } catch {}
    }
  return false;
}
function inspectRoot(base,relativePath,scope,catalog,chosen) {
  const row={path:relativePath,consumers:consumers(relativePath,scope),state:'absent',skills:[],warnings:[]};
  try {
    const dir=resolveRoot(base,relativePath);
    if(!stat(dir))return row;
    row.state='present';
    assertIdle(dir);
    const manifest=parseManifest(readRaw(dir));
    const entries=fs.readdirSync(dir);
    for(const name of entries) {
      const normalized=name.normalize('NFC').toLowerCase();
      if(name!==normalized && catalog.has(normalized) && (!chosen||chosen.has(normalized)))
        row.warnings.push('case or Unicode path collision: '+name);
    }
    const names=new Set([...entries.filter(n=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n)),...Object.keys(manifest)]);
    for(const name of [...names].sort()) {
      if(chosen && !chosen.has(name))continue;
      const expected=catalog.get(name),owned=Object.hasOwn(manifest,name);
      try {
        const fp=fingerprint(safePath(dir,path.join(dir,name)));
        if(!owned && !fp?.startsWith('dir:') && !expected)continue;
        const state=!fp?'missing':!owned?'unmanaged':fp!=='dir:'+manifest[name]?'modified':!expected?'retired':manifest[name]===expected.sha256?'current':'outdated';
        row.skills.push({name,state});
      }catch(e){row.skills.push({name,state:'unsafe'});row.warnings.push(name+': '+e.message);}
    }
  } catch(e){row.state='unsafe';row.warnings.push(e.message);}
  return row;
}
function diagnose({root,base,scope,selected,catalog,chosen}) {
  const byName=new Map(catalog.map(s=>[s.name,s])), sourceErrors=[];
  for(const s of catalog) if(!chosen||chosen.has(s.name)) try{verifySource(root,s);}catch(e){sourceErrors.push(s.name+': '+e.message);}
  const paths=new Set(selected.flatMap(id=>[agents[id][scope],...agents[id][scope+'_aliases']]));
  const roots=[...paths].map(p=>inspectRoot(base,p,scope,byName,chosen));
  const clients=selected.map(id=>({id,executableHint:executableHint(agents[id].executables),activation:'unverified',paths:[agents[id][scope],...agents[id][scope+'_aliases']]}));
  const duplicates=[];
  for(const client of clients){
    const occurrences=new Map();
    for(const r of roots.filter(r=>client.paths.includes(r.path))) for(const s of r.skills.filter(s=>s.state!=='missing'&&s.state!=='unsafe')) {
      const list=occurrences.get(s.name)||[];list.push(r.path);occurrences.set(s.name,list);
    }
    for(const [name,locations] of occurrences) if(locations.length>1)duplicates.push({agent:client.id,name,locations});
  }
  const unsafe=sourceErrors.length>0||roots.some(r=>r.warnings.length);
  return {schema_version:1,scope,runtime:{node:process.version,platform:process.platform,supported:[22,24,26].includes(+process.versions.node.split('.')[0])},status:unsafe?'unsafe':'inspected',sourceErrors,clients,roots,duplicates,limitations:['Read-only filesystem inspection, not native agent discovery or activation.','Only selected scope and documented local roots; parent, plugin, managed, remote and cloud scopes not scanned.','Executable filename hints are not version or authentication checks.']};
}
function format(report){
  return ['Cosmic Skills compatibility doctor ('+report.scope+')','Runtime: '+report.runtime.node+' / '+report.runtime.platform+'; tested LTS line: '+report.runtime.supported,
    'Source integrity: '+(report.sourceErrors.length?report.sourceErrors.join('; '):'passed'),
    ...report.clients.map(c=>c.id+': executable hint '+(c.executableHint?'found':'not found')+'; activation unverified'),
    ...report.roots.map(r=>r.path+' ['+r.consumers.join(', ')+']: '+r.state+'; '+r.skills.map(s=>s.name+'='+s.state).join(', ')+(r.warnings.length?' WARNING '+r.warnings.join('; '):'')),
    ...report.duplicates.map(d=>'Possible shadow: '+d.agent+' '+d.name+' at '+d.locations.join(', ')),...report.limitations].join('\n');
}
module.exports={diagnose,format};
