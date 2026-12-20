'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const ROOT=path.resolve(__dirname,'..');
const {MANIFEST,TX}=require('../bin/transaction');
const {hashDir}=require('../bin/integrity');
const {skills}=require('../registry/skills.json');
const tdd=skills.find(s=>s.name==='tdd');
const java=skills.find(s=>s.name==='java-engineering');
function temp(t) {
  const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-hardening-'));
  t.after(()=>fs.rmSync(d,{recursive:true,force:true}));
  return d;
}
function run(d,args,root=ROOT,preload=null) {
  return spawnSync(process.execPath,[...(preload?['--require',preload]:[]),path.join(root,'bin/install.js'),...args],{cwd:d,encoding:'utf8'});
}
function target(d){return path.join(d,'.agents','skills');}
function setup(d){fs.mkdirSync(target(d),{recursive:true});return target(d);}
function manifest(dir){return path.join(dir,MANIFEST);}
function checkFailure(r,pattern){assert.equal(r.status,1,r.stdout+'\n'+r.stderr);assert.match(r.stderr,pattern);}
function copySource(t){
  const root=temp(t);
  for(const name of ['bin','registry','packs'])fs.cpSync(path.join(ROOT,name),path.join(root,name),{recursive:true});
  for(const s of [tdd,java]){
    const dest=path.join(root,s.path);fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.cpSync(path.join(ROOT,s.path),dest,{recursive:true});
  }
  return root;
}
function symlink(t,src,dest,type){
  try{fs.symlinkSync(src,dest,type);}
  catch(e){if(['EPERM','EACCES','ENOSYS'].includes(e.code)){t.skip('symlinks unavailable');return false;}throw e;}
  return true;
}
test('parent redirection is rejected before any destination writes, including --force',t=>{
  const d=temp(t),outside=temp(t);
  if(!symlink(t,outside,path.join(d,'.agents'),'junction'))return;
  checkFailure(run(d,['--skill','tdd','--force']),/symlink/i);
  assert.deepEqual(fs.readdirSync(outside),[]);
  assert.ok(!fs.existsSync(path.join(d,'.claude')));
});
test('explicit symlink project root is rejected',t=>{
  const d=temp(t),outside=temp(t),link=path.join(d,'link');
  if(!symlink(t,outside,link,'junction'))return;
  checkFailure(run(d,['--dir',link,'--skill','tdd']),/real directory/);
});
test('manifest symlink and dangling manifest symlink are rejected without modifying sentinel',t=>{
  const d=temp(t),dir=setup(d),outside=temp(t),sentinel=path.join(outside,'sentinel');
  fs.writeFileSync(sentinel,'{"skills":{}}');
  if(!symlink(t,sentinel,manifest(dir),'file'))return;
  for(const flag of ['--force','--uninstall','--dry-run'])
    checkFailure(run(d,['--tool','codex','--skill','tdd',flag]),/symlink/i);
  assert.equal(fs.readFileSync(sentinel,'utf8'),'{"skills":{}}');
  fs.unlinkSync(sentinel);
  checkFailure(run(d,['--tool','codex','--skill','tdd']),/symlink/i);
  assert.ok(!fs.existsSync(sentinel));
});
test('hardlinked manifest is replaced rather than written through',t=>{
  const d=temp(t),dir=setup(d),outside=temp(t),sentinel=path.join(outside,'sentinel');
  fs.writeFileSync(sentinel,'{"skills":{}}');
  try{fs.linkSync(sentinel,manifest(dir));}catch(e){if(['EPERM','EXDEV'].includes(e.code)){t.skip('hardlinks unavailable');return;}throw e;}
  assert.equal(run(d,['--tool','codex','--skill','tdd']).status,0);
  assert.equal(fs.readFileSync(sentinel,'utf8'),'{"skills":{}}');
  assert.equal(JSON.parse(fs.readFileSync(manifest(dir))).skills.tdd,tdd.sha256);
});
test('unsafe target and nested link are rejected even under force/uninstall',t=>{
  const d=temp(t),dir=setup(d),outside=temp(t);
  fs.writeFileSync(path.join(outside,'SKILL.md'),'sentinel');
  const dest=path.join(dir,'tdd');
  if(!symlink(t,outside,dest,'junction'))return;
  checkFailure(run(d,['--tool','codex','--skill','tdd','--force']),/symlink/);
  fs.rmSync(dest,{recursive:true});
  fs.mkdirSync(dest);
  if(!symlink(t,path.join(outside,'SKILL.md'),path.join(dest,'SKILL.md'),'file'))return;
  checkFailure(run(d,['--tool','codex','--skill','tdd','--uninstall']),/symlink/);
  assert.equal(fs.readFileSync(path.join(outside,'SKILL.md'),'utf8'),'sentinel');
});
test('invalid manifest structures and hashes fail closed before installation',t=>{
  const d=temp(t),dir=setup(d);
  for(const raw of ['null','{"skills":null}','{"skills":[]}','{"skills":{"tdd":"bad"}}','{"skills":{"../x":"'+tdd.sha256+'"}}','{"skills":{},"unexpected":true}']){
    fs.writeFileSync(manifest(dir),raw);
    checkFailure(run(d,['--tool','codex','--skill','tdd','--force']),/manifest/);
    assert.equal(fs.readFileSync(manifest(dir),'utf8'),raw);
    assert.ok(!fs.existsSync(path.join(dir,'tdd')));
  }
});
test('tampered source fails every install mode and preflight prevents partial pack writes',t=>{
  const d=temp(t),root=copySource(t);
  assert.equal(run(d,['--tool','codex','--skill','tdd'],root).status,0);
  fs.appendFileSync(path.join(root,tdd.path,'SKILL.md'),'tampered');
  for(const flags of [[],['--force'],['--dry-run'],['--update'],['--check-updates']])
    checkFailure(run(d,['--tool','codex','--skill','tdd',...flags],root),/source checksum mismatch/);
  const fresh=temp(t);
  checkFailure(run(fresh,['--skill','tdd,java-engineering'],root),/source checksum mismatch/);
  assert.deepEqual(fs.readdirSync(fresh),[]);
  assert.equal(hashDir(path.join(target(d),'tdd')),tdd.sha256);
});
test('source directory symlink and registry traversal fail before writes',t=>{
  const d=temp(t),root=copySource(t),src=path.join(root,tdd.path),outside=temp(t);
  fs.renameSync(src,path.join(outside,'source'));
  if(!symlink(t,path.join(outside,'source'),src,'junction'))return;
  checkFailure(run(d,['--skill','tdd'],root),/symlink/);
  const registry=path.join(root,'registry/skills.json');
  const data=JSON.parse(fs.readFileSync(registry));
  data.skills.find(s=>s.name==='tdd').path='../elsewhere';
  fs.writeFileSync(registry,JSON.stringify(data));
  checkFailure(run(d,['--skill','tdd'],root),/invalid.*registry/);
  assert.deepEqual(fs.readdirSync(d),[]);
});
test('identical reinstall does not rewrite target or manifest',t=>{
  const d=temp(t),args=['--tool','codex','--skill','tdd'];
  assert.equal(run(d,args).status,0);
  const file=path.join(target(d),'tdd/SKILL.md'),m=manifest(target(d));
  fs.utimesSync(file,100,100);fs.utimesSync(m,100,100);
  const r=run(d,args);
  assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/current +tdd/);
  assert.equal(fs.statSync(file).mtimeMs,100000);assert.equal(fs.statSync(m).mtimeMs,100000);
});
function patch(t,code){const p=path.join(temp(t),'inject.cjs');fs.writeFileSync(p,code);return p;}
const injectRename=body=>`const fs=require('node:fs'),path=require('node:path');const real=fs.renameSync;
fs.renameSync=(a,b)=>{${body};return real(a,b);};`;
test('failed second promotion rolls back first skill and leaves no ownership manifest',t=>{
  const d=temp(t),p=patch(t,injectRename("if(a.includes(path.sep+'stage'+path.sep)&&path.basename(b)==='tdd')throw Error('injected promotion failure')"));
  const r=run(d,['--tool','codex','--skill','java-engineering,tdd'],ROOT,p);
  checkFailure(r,/injected promotion failure/);
  assert.deepEqual(fs.readdirSync(target(d)),[]);
});
test('failed manifest publication restores force-replaced user bytes and original manifest',t=>{
  const d=temp(t),dir=setup(d),dest=path.join(dir,'tdd');
  fs.mkdirSync(dest);fs.writeFileSync(path.join(dest,'SKILL.md'),'user content');
  const original='{"skills":{}}\n';fs.writeFileSync(manifest(dir),original);
  const p=patch(t,injectRename("if(path.basename(b)==='"+MANIFEST+"')throw Error('injected manifest failure')"));
  checkFailure(run(d,['--tool','codex','--skill','tdd','--force'],ROOT,p),/injected manifest failure/);
  assert.equal(fs.readFileSync(path.join(dest,'SKILL.md'),'utf8'),'user content');
  assert.equal(fs.readFileSync(manifest(dir),'utf8'),original);
  assert.ok(!fs.existsSync(path.join(dir,TX)));
});
test('crash after promotion leaves journal; recovery restores previous state and permits reinstall',t=>{
  const d=temp(t),dir=setup(d),p=patch(t,injectRename("if(a.includes(path.sep+'stage'+path.sep)){real(a,b);process.exit(77)}"));
  assert.equal(run(d,['--tool','codex','--skill','tdd'],ROOT,p).status,77);
  assert.ok(fs.existsSync(path.join(dir,TX,'journal.json')));
  checkFailure(run(d,['--tool','codex','--skill','tdd']),/active transaction/);
  const r=run(d,['--tool','codex','--recover']);assert.equal(r.status,0,r.stderr);
  assert.deepEqual(fs.readdirSync(dir),[]);
  assert.equal(run(d,['--tool','codex','--skill','tdd']).status,0);
  assert.equal(run(d,['--tool','codex','--recover']).status,0);
});
test('crash after manifest publication rolls back ownership and files',t=>{
  const d=temp(t),p=patch(t,injectRename("if(path.basename(b)==='"+MANIFEST+"'){real(a,b);process.exit(77)}"));
  assert.equal(run(d,['--tool','codex','--skill','tdd'],ROOT,p).status,77);
  assert.ok(fs.existsSync(manifest(target(d))));
  const r=run(d,['--tool','codex','--recover']);assert.equal(r.status,0,r.stderr);
  assert.deepEqual(fs.readdirSync(target(d)),[]);
});
test('crash after committed journal retains installation on recovery',t=>{
  const d=temp(t),p=patch(t,injectRename("if(path.basename(b)==='journal.json'&&JSON.parse(fs.readFileSync(a)).state==='committed'){real(a,b);process.exit(77)}"));
  assert.equal(run(d,['--tool','codex','--skill','tdd'],ROOT,p).status,77);
  const r=run(d,['--tool','codex','--recover']);assert.equal(r.status,0,r.stderr);
  assert.equal(hashDir(path.join(target(d),'tdd')),tdd.sha256);
  assert.equal(JSON.parse(fs.readFileSync(manifest(target(d)))).skills.tdd,tdd.sha256);
  assert.ok(!fs.existsSync(path.join(target(d),TX)));
});
test('recovery refuses edited targets rather than destroying new user content',t=>{
  const d=temp(t),p=patch(t,injectRename("if(a.includes(path.sep+'stage'+path.sep)){real(a,b);process.exit(77)}"));
  assert.equal(run(d,['--tool','codex','--skill','tdd'],ROOT,p).status,77);
  const file=path.join(target(d),'tdd/SKILL.md');fs.writeFileSync(file,'user edit');
  checkFailure(run(d,['--tool','codex','--recover']),/target changed/);
  assert.equal(fs.readFileSync(file,'utf8'),'user edit');
  assert.ok(fs.existsSync(path.join(target(d),TX,'journal.json')));
});
test('uninstall failure restores the removed skill and manifest',t=>{
  const d=temp(t),args=['--tool','codex','--skill','tdd'];
  assert.equal(run(d,args).status,0);
  const m=manifest(target(d)),before=fs.readFileSync(m,'utf8');
  const p=patch(t,"const fs=require('node:fs'),path=require('node:path');const real=fs.unlinkSync;fs.unlinkSync=p=>{if(path.basename(p)==='"+MANIFEST+"')throw Error('injected unlink failure');return real(p)}");
  checkFailure(run(d,[...args,'--uninstall','--confirm-shared-removal'],ROOT,p),/injected unlink failure/);
  assert.equal(hashDir(path.join(target(d),'tdd')),tdd.sha256);
  assert.equal(fs.readFileSync(m,'utf8'),before);
  assert.ok(!fs.existsSync(path.join(target(d),TX)));
});
test('failure during staging leaves managed targets unchanged',t=>{
  const d=temp(t),args=['--tool','codex','--skill','tdd'];
  assert.equal(run(d,args).status,0);
  const m=manifest(target(d)),before=fs.readFileSync(m,'utf8');
  const p=patch(t,"const fs=require('node:fs'),path=require('node:path');const real=fs.writeFileSync;fs.writeFileSync=(a,b,o)=>{real(a,b,o);if(typeof a==='string'&&a.includes(path.sep+'stage'+path.sep))throw Error('injected staging failure')}");
  checkFailure(run(d,['--tool','codex','--skill','java-engineering,tdd'],ROOT,p),/staging failure/);
  assert.equal(hashDir(path.join(target(d),'tdd')),tdd.sha256);
  assert.equal(fs.readFileSync(m,'utf8'),before);
  assert.ok(!fs.existsSync(path.join(target(d),'java-engineering')));
  assert.ok(!fs.existsSync(path.join(target(d),TX)));
});
test('staged checksum is verified before promotion',t=>{
  const d=temp(t);
  const p=patch(t,"const fs=require('node:fs'),path=require('node:path');const real=fs.writeFileSync;fs.writeFileSync=(a,b,o)=>{real(a,b,o);if(typeof a==='string'&&a.includes(path.sep+'stage'+path.sep))real(a,'corrupt',{flag:'a'})}");
  checkFailure(run(d,['--tool','codex','--skill','tdd'],ROOT,p),/staged checksum mismatch/);
  assert.deepEqual(fs.readdirSync(target(d)),[]);
});
test('interruption after backing up existing folder restores original user files',t=>{
  const d=temp(t),dir=setup(d),dest=path.join(dir,'tdd');
  fs.mkdirSync(dest);fs.writeFileSync(path.join(dest,'SKILL.md'),'original user content');
  const p=patch(t,injectRename("if(b.includes(path.sep+'backup'+path.sep)){real(a,b);process.exit(77)}"));
  assert.equal(run(d,['--tool','codex','--skill','tdd','--force'],ROOT,p).status,77);
  assert.ok(!fs.existsSync(dest));
  const r=run(d,['--tool','codex','--recover']);assert.equal(r.status,0,r.stderr);
  assert.equal(fs.readFileSync(path.join(dest,'SKILL.md'),'utf8'),'original user content');
  assert.ok(!fs.existsSync(manifest(dir)));
});
test('malformed later destination does not leave first destination installed',t=>{
  const d=temp(t),dir=setup(d);
  fs.writeFileSync(manifest(dir),'not JSON');
  checkFailure(run(d,['--skill','tdd']),/JSON/);
  assert.ok(!fs.existsSync(path.join(d,'.claude')));
});
test('invalid recovery journal rejects path traversal without altering targets',t=>{
  const d=temp(t),dir=setup(d),tx=path.join(dir,TX);fs.mkdirSync(tx);
  fs.writeFileSync(path.join(tx,'journal.json'),JSON.stringify({version:1,state:'pending',before:null,after:null,ops:[{name:'../outside',old:null,next:'dir:'+tdd.sha256}]}));
  checkFailure(run(d,['--tool','codex','--recover']),/invalid transaction operation/);
  assert.ok(fs.existsSync(path.join(tx,'journal.json')));
});
