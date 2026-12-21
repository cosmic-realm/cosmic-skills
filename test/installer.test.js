'use strict';
const {test}=require('node:test'); const assert=require('node:assert/strict');
const fs=require('node:fs'); const os=require('node:os'); const path=require('node:path'); const {spawnSync}=require('node:child_process');
const ROOT=path.resolve(__dirname,'..'); const BIN=path.join(ROOT,'bin','install.js'); const {skills}=require('../registry/skills.json');
function temp(t){const d=fs.mkdtempSync(path.join(os.tmpdir(),'backend-skills-'));t.after(()=>fs.rmSync(d,{recursive:true,force:true}));return d;}
function run(cwd,...args){return spawnSync(process.execPath,[BIN,...args],{cwd,encoding:'utf8',env:{...process.env,HOME:cwd,USERPROFILE:cwd}});}
const exists=(...parts)=>fs.existsSync(path.join(...parts));
test('project install writes Claude and shared .agents skill locations',t=>{const d=temp(t);const r=run(d);assert.equal(r.status,0,r.stderr);for(const s of skills){assert.ok(exists(d,'.claude/skills',s.name,'SKILL.md'));assert.ok(exists(d,'.agents/skills',s.name,'SKILL.md'));}});
test('global install uses distinct Antigravity location and shared other location',t=>{const d=temp(t);assert.equal(run(d,'--global','--skill','tdd').status,0);assert.ok(exists(d,'.claude/skills/tdd/SKILL.md'));assert.ok(exists(d,'.agents/skills/tdd/SKILL.md'));assert.ok(exists(d,'.gemini/config/skills/tdd/SKILL.md'));});
test('tool and pack filters work',t=>{const d=temp(t);assert.equal(run(d,'--tool','claude','--pack','spring').status,0);assert.ok(exists(d,'.claude/skills/spring-boot-engineering'));assert.ok(!exists(d,'.claude/skills/dsa-java'));assert.ok(!exists(d,'.agents'));});
test('dry run writes nothing',t=>{const d=temp(t);const r=run(d,'--dry-run','--skill','tdd');assert.equal(r.status,0);assert.match(r.stdout,/would add/);assert.deepEqual(fs.readdirSync(d),[]);});
test('existing unrelated folders are never overwritten by default',t=>{const d=temp(t);const folder=path.join(d,'.claude/skills/tdd');fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'SKILL.md'),'user version');const r=run(d,'--tool','claude','--skill','tdd');assert.match(r.stdout,/skip/);assert.equal(fs.readFileSync(path.join(folder,'SKILL.md'),'utf8'),'user version');});
test('edited installed skills are retained during uninstall',t=>{const d=temp(t);run(d,'--tool','claude','--skill','tdd');const f=path.join(d,'.claude/skills/tdd/SKILL.md');fs.appendFileSync(f,'\nUser edit\n');const r=run(d,'--tool','claude','--skill','tdd','--uninstall');assert.match(r.stdout,/keep/);assert.match(fs.readFileSync(f,'utf8'),/User edit/);});
test('clean install can be uninstalled',t=>{const d=temp(t);assert.equal(run(d,'--tool','codex','--skill','tdd').status,0);assert.ok(exists(d,'.agents/skills/tdd/SKILL.md'));const r=run(d,'--tool','codex','--skill','tdd','--uninstall','--confirm-shared-removal');assert.equal(r.status,0,r.stderr);assert.ok(!exists(d,'.agents/skills/tdd'));});
test('invalid arguments fail',t=>{const d=temp(t);for(const args of [['--tool','unsupported-agent'],['--pack','unknown'],['--skill','../../x']]){const r=run(d,...args);assert.equal(r.status,1);assert.match(r.stderr,/Error:/);}});

test('preview and update one managed skill without adding missing skills', t => {
  const d = temp(t);
  const args = ['--tool','codex'];
  const name = 'agent-evaluation';
  const dir = path.join(d,'.agents/skills');
  const file = path.join(dir,name,'SKILL.md');
  const manifest = path.join(dir,'.backend-engineering-agent-skills.json');
  assert.equal(run(d,...args,'--skill',name).status,0);
  const original = fs.readFileSync(file,'utf8');
  const crypto = require('node:crypto');
  const old = 'previous release';
  fs.writeFileSync(file,old);
  const data = JSON.parse(fs.readFileSync(manifest));
  data.skills[name] = crypto.createHash('sha256').update('SKILL.md\0')
    .update(crypto.createHash('sha256').update(old).digest()).digest('hex');
  fs.writeFileSync(manifest,JSON.stringify(data));
  assert.match(run(d,...args,'--check-updates').stdout,/would update agent-evaluation/);
  assert.equal(fs.readFileSync(file,'utf8'),old);
  assert.equal(run(d,...args,'--update').status,0);
  assert.equal(fs.readFileSync(file,'utf8'),original);
  assert.deepEqual(fs.readdirSync(dir).sort(),[path.basename(manifest),name]);
  assert.match(run(d,...args,'--update').stdout,/current +agent-evaluation/);
});

test('updates preserve edits and reject destructive combinations', t => {
  const d = temp(t);
  const args = ['--tool','codex','--skill','mcp-engineering'];
  assert.equal(run(d,...args).status,0);
  const file = path.join(d,'.agents/skills/mcp-engineering/SKILL.md');
  fs.writeFileSync(file,'local changes');
  assert.match(run(d,...args,'--update').stdout,/skip/);
  for (const flag of ['--force','--uninstall'])
    assert.equal(run(d,...args,'--update',flag).status,1);
  assert.equal(fs.readFileSync(file,'utf8'),'local changes');
});

test('domain packs install their registry members only',t=>{const d=temp(t);const selected=require('../packs/packs.json')['ai-engineering'];const r=run(d,'--tool','codex','--pack','ai-engineering');assert.equal(r.status,0,r.stderr);assert.deepEqual(fs.readdirSync(path.join(d,'.agents/skills')).filter(x=>!x.startsWith('.')).sort(),[...selected].sort());});
test('uninstall logs pruning of stale manifest entries for missing folders',t=>{const d=temp(t);assert.equal(run(d,'--tool','codex','--skill','tdd').status,0);fs.rmSync(path.join(d,'.agents/skills/tdd'),{recursive:true});const preview=run(d,'--tool','codex','--skill','tdd','--uninstall','--dry-run');assert.equal(preview.status,0,preview.stderr);assert.match(preview.stdout,/would prune +tdd/);const applied=run(d,'--tool','codex','--skill','tdd','--uninstall');assert.equal(applied.status,0,applied.stderr);assert.match(applied.stdout,/prune +tdd/);});
