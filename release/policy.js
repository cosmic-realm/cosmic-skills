'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {safePath,stat,verifySource,validateCatalog}=require('../bin/integrity');
const assert=require('node:assert/strict');
const read=(root,file)=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const hash=(bytes,algorithm='sha256')=>crypto.createHash(algorithm).update(bytes).digest('hex');
const semver=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+[0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*)?$/;
function validPath(p){
  return typeof p==='string' && p.split('/').every(x=>/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(x)&&!x.endsWith('.')&&!/^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(x)) &&
    !/(?:^|\/)(?:local-runs|node_modules|dist|credentials|secrets)(?:\/|$)/i.test(p) && !/\.(?:log|pem|key|p12|pfx|tgz|tmp)$/i.test(p);
}
function files(root){
  const p=read(root,'package.json');
  assert.equal(p.name,'cosmic-skills');assert.equal(p.private,true,'publication must remain disabled');
  assert.ok(semver.test(p.version),'invalid SemVer');
  assert.equal(p.bin['cosmic-skills'],'bin/install.js');
  for(const k of ['dependencies','optionalDependencies','peerDependencies'])assert.equal(Object.keys(p[k]||{}).length,0,'runtime dependency added');
  assert.ok(!p.publishConfig,'publication configuration not authorized');
  const list=['package.json',...p.files].sort();
  assert.equal(new Set(list.map(x=>x.toLowerCase())).size,list.length,'duplicate or case collision');
  for(const f of list){
    assert.ok(validPath(f),'unsafe package path: '+f);
    const target=safePath(root,path.join(root,f));
    assert.ok(stat(target)?.isFile(),'allowlist must list regular files: '+f);
  }
  return list;
}
function validate(root){
  const list=files(root),p=read(root,'package.json'),l=read(root,'package-lock.json');
  assert.equal(l.name,p.name);assert.equal(l.version,p.version);assert.equal(l.packages[''].version,p.version);
  for(const k of ['name','license','bin','engines','devDependencies'])assert.deepEqual(l.packages[''][k],p[k]);
  for(const [k,v] of Object.entries(l.packages))if(k){
    assert.equal(v.dev,true);assert.match(v.integrity,/^sha512-[A-Za-z0-9+/]{86}==$/);
    assert.ok(v.license,'dependency license missing');assert.match(v.resolved,/^https:\/\/registry\.npmjs\.org\//);
  }
  const catalog=read(root,'registry/skills.json').skills;
  validateCatalog(catalog);
  for(const s of catalog){
    const dir=verifySource(root,s);
    function walk(folder){for(const n of fs.readdirSync(folder)){
      const file=path.join(folder,n),st=stat(file);
      if(st.isDirectory())walk(file);
      else assert.ok(list.includes(path.relative(root,file).split(path.sep).join('/')),'missing canonical asset: '+file);
    }}
    walk(dir);
  }
  const counts={skills:catalog.length,packs:Object.keys(read(root,'packs/packs.json')).length,agents:Object.keys(read(root,'registry/agents.json').agents).length,profiles:Object.keys(read(root,'registry/profiles.json').profiles).length};
  assert.deepEqual(counts,{skills:284,packs:58,agents:6,profiles:7});
  for(const f of ['LICENSE','SOURCES.md','README.md','CHANGELOG.md','RELEASING.md'])assert.ok(list.includes(f),'missing release document '+f);
  return {name:p.name,version:p.version,counts,files:list,publication:'disabled'};
}
module.exports={read,hash,semver,validPath,files,validate};
