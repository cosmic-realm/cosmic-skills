'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),bin=path.join(root,'bin/install.js');
const {registry,selectTools,validateRegistry}=require('../bin/adapters');
const {portableName,portableSlug,hashDir,copyTree}=require('../bin/integrity');
const {MANIFEST}=require('../bin/transaction');
const {skills}=require('../registry/skills.json');
const tdd=skills.find(s=>s.name==='tdd');
function temp(t){const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic space ü '));t.after(()=>fs.rmSync(d,{recursive:true,force:true}));return d;}
function run(d,...args){return spawnSync(process.execPath,[bin,...args],{cwd:d,encoding:'utf8',env:{...process.env,HOME:d,USERPROFILE:d}});}
function ok(r){assert.equal(r.status,0,r.stderr);return r.stdout;}
function doctor(d,...args){return JSON.parse(ok(run(d,'--doctor','--json',...args)));}
function installed(d,p){return path.join(d,p,'tdd');}
test('registry includes six explicit adapters and preserves legacy all order',()=>{
 assert.equal(Object.keys(registry.agents).length,6);
 assert.deepEqual(selectTools('all'),['claude','codex','gemini','antigravity']);
 assert.equal(selectTools('all-supported').length,6);
 assert.deepEqual(selectTools('cursor,cursor,copilot'),['cursor','copilot']);
 assert.throws(()=>selectTools('cursor,all'),/unknown/);
 const bad=structuredClone(registry);bad.agents.cursor.project='../outside/skills';assert.throws(()=>validateRegistry(bad),/paths/);
});
test('legacy default does not create new vendor roots',t=>{
 const d=temp(t);ok(run(d,'--skill','tdd'));assert.deepEqual(fs.readdirSync(d).sort(),['.agents','.claude']);
});
test('all six project agents use exactly three roots with canonical skill hashes',t=>{
 const d=temp(t);const preview=ok(run(d,'--tool','all-supported','--skill','tdd','--dry-run'));assert.match(preview,/codex, gemini, antigravity, cursor/);assert.deepEqual(fs.readdirSync(d),[]);
 ok(run(d,'--tool','all-supported','--skill','tdd'));
 assert.deepEqual(fs.readdirSync(d).sort(),['.agents','.claude','.github']);
 for(const p of ['.agents/skills','.claude/skills','.github/skills'])assert.equal(hashDir(installed(d,p)),tdd.sha256);
});
test('all six global agents use exactly four roots and honor isolated home',t=>{
 const d=temp(t);ok(run(d,'--global','--tool','all-supported','--skill','tdd'));
 for(const p of ['.agents/skills','.claude/skills','.gemini/config/skills','.copilot/skills'])assert.equal(hashDir(installed(d,p)),tdd.sha256);
 assert.deepEqual(fs.readdirSync(d).sort(),['.agents','.claude','.copilot','.gemini']);
});
test('new adapters support selection, update and removal with confirmation',t=>{
 const d=temp(t);ok(run(d,'--tool','cursor,copilot','--skill','tdd'));
 assert.match(ok(run(d,'--tool','cursor,copilot','--skill','tdd','--update')),/current/);
 assert.equal(run(d,'--tool','cursor,copilot','--skill','tdd','--uninstall').status,1);
 assert.ok(fs.existsSync(installed(d,'.github/skills')));
 assert.match(ok(run(d,'--tool','cursor','--skill','tdd','--uninstall','--dry-run')),/shared removal affects/);
 ok(run(d,'--tool','cursor,copilot','--skill','tdd','--uninstall','--confirm-shared-removal'));
 assert.ok(!fs.existsSync(installed(d,'.agents/skills')));assert.ok(!fs.existsSync(installed(d,'.github/skills')));
});
test('doctor is read-only and differentiates installed, unmanaged, modified, and shadowed',t=>{
 const d=temp(t);ok(run(d,'--tool','cursor','--skill','tdd'));
 const foreign=installed(d,'.cursor/skills');fs.mkdirSync(foreign,{recursive:true});fs.writeFileSync(path.join(foreign,'SKILL.md'),'foreign');
 const report=doctor(d,'--tool','cursor','--skill','tdd');
 assert.equal(report.roots.find(r=>r.path==='.agents/skills').skills[0].state,'current');
 assert.equal(report.roots.find(r=>r.path==='.cursor/skills').skills[0].state,'unmanaged');
 assert.equal(report.duplicates.length,1);assert.equal(report.clients[0].activation,'unverified');
 fs.appendFileSync(path.join(installed(d,'.agents/skills'),'SKILL.md'),'local edit');
 assert.equal(doctor(d,'--tool','cursor','--skill','tdd').roots[0].skills[0].state,'modified');
 assert.equal(fs.readFileSync(path.join(foreign,'SKILL.md'),'utf8'),'foreign');
});
test('doctor reports malformed manifests and does not mutate them',t=>{
 const d=temp(t),p=path.join(d,'.github/skills');fs.mkdirSync(p,{recursive:true});fs.writeFileSync(path.join(p,MANIFEST),'broken');
 const r=run(d,'--doctor','--json','--tool','copilot','--skill','tdd');
 assert.equal(r.status,1);assert.equal(JSON.parse(r.stdout).status,'unsafe');assert.equal(fs.readFileSync(path.join(p,MANIFEST),'utf8'),'broken');
});
test('diagnostics reject mutation flags and do not create directories',t=>{
 const d=temp(t);
 for(const args of [['--doctor','--force'],['--doctor','--recover'],['--json'],['--confirm-shared-removal'],['--list-tools','--skill','tdd']])assert.equal(run(d,...args).status,1);
 assert.deepEqual(fs.readdirSync(d),[]);
 assert.equal(Object.keys(JSON.parse(ok(run(d,'--list-tools','--json'))).agents).length,6);
});
test('portable names reject reserved devices, trailing dots, alternate streams',()=>{
 for(const n of ['','CON','aux.txt','COM1','LPT9','x:stream','bad.','bad ','foo\\bar','bad?'])assert.equal(portableName(n),false,n);
 assert.equal(portableSlug('nul'),false);assert.equal(portableSlug('tdd'),true);
});
test('doctor reports unmanaged regular file colliding with a known skill slug',t=>{
 const d=temp(t),dir=path.join(d,'.agents','skills');fs.mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'tdd');fs.writeFileSync(file,'regular file');
 const report=doctor(d,'--tool','codex','--skill','tdd');
 assert.equal(report.roots.find(r=>r.path==='.agents/skills').skills.find(s=>s.name==='tdd').state,'unmanaged');
 assert.equal(fs.readFileSync(file,'utf8'),'regular file');
});
test('list command rejects conflicting filters and actions',t=>{
 const d=temp(t);
 for(const args of [['--list','--uninstall'],['--list','--pack','backend'],['--list','--skill','tdd']])assert.equal(run(d,...args).status,1,args.join(' '));
});
test('case collision is rejected before replacement on every OS',t=>{
 const d=temp(t),p=path.join(d,'.agents','skills','TDD');fs.mkdirSync(p,{recursive:true});fs.writeFileSync(path.join(p,'SKILL.md'),'sentinel');
 const r=run(d,'--tool','cursor','--skill','tdd','--force');assert.equal(r.status,1);assert.match(r.stderr,/collision/);const diagnostic=run(d,'--doctor','--tool','cursor','--skill','tdd','--json');assert.equal(diagnostic.status,1);assert.match(diagnostic.stdout,/collision/);assert.equal(fs.readFileSync(path.join(p,'SKILL.md'),'utf8'),'sentinel');
});
test('new Copilot adapter rejects junction to outside directory',t=>{
 const d=temp(t),outside=temp(t);fs.writeFileSync(path.join(outside,'sentinel'),'unchanged');
 try{fs.symlinkSync(outside,path.join(d,'.github'),'junction');}catch(e){if(process.platform!=='win32'&&['EPERM','EACCES','ENOSYS'].includes(e.code)){t.skip('junction unavailable');return;}throw e;}
 assert.equal(run(d,'--tool','copilot','--skill','tdd','--force').status,1);
 assert.deepEqual(fs.readdirSync(outside),['sentinel']);
});
test('canonical skill files are LF and exact-byte checksum still detects CRLF',t=>{
 for(const s of skills){const file=path.join(root,s.path,'SKILL.md');assert.ok(!fs.readFileSync(file).includes(13),s.name);}
 const d=temp(t);copyTree(path.join(root,tdd.path),path.join(d,'tdd'));const target=path.join(d,'tdd');
 assert.equal(hashDir(target),tdd.sha256);
 const file=path.join(target,'SKILL.md');fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(/\n/g,'\r\n'));assert.notEqual(hashDir(target),tdd.sha256);
});
test('new evaluation adapters only accept reviewed observations and stay offline',()=>{
 const {normalize,capabilities}=require('../evals/adapters');
 for(const agent of ['cursor','copilot']){
  assert.equal(capabilities(agent).nativeActivationVerified,false);
  assert.throws(()=>normalize(agent,[{type:'file-read',skill:'tdd'}],{caseId:'mock'}),/reviewed evidence/);
  const result=normalize(agent,[{type:'reviewed-observation',evidence_ref:'synthetic-fixture',activated:['tdd'],complete:true}],{caseId:'mock',completeCoverage:false});
  assert.equal(result.telemetry,'partial');
 }
});
test('nine CI combinations and local-only smoke step are configured',()=>{
 const {parse}=require('yaml');const workflow=parse(fs.readFileSync(path.join(root,'.github/workflows/validate.yml'),'utf8'));
 const j=workflow.jobs.test;assert.equal(j.strategy.matrix.os.length*j.strategy.matrix.node.length,9);
 assert.ok(j.steps.some(s=>s.run==='npm run package:smoke'));
});
