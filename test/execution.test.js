'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {hash,crypto,canonical}=require('../evals/pilot/common');
const {syntheticDataset,options}=require('../evals/pilot/rehearsal');
const {plan}=require('../evals/pilot/planning');
const {commitment,match}=require('../evals/execution/custody');
const {reconcile,charge}=require('../evals/execution/usage');
const {ledger}=require('../evals/execution/budget');
const {proposal}=require('../evals/execution/sandbox');
const {baseline,main}=require('../evals/execution/cli');
const {onboard,reviewSkills,subject}=require('../evals/execution/review');
const day='2026-12-21',m=syntheticDataset(day),p=plan(m,options(),day);
const id=p.schedule[0].sessionId,rid=hash('request');
const u={requestId:rid,complete:true,inputTokens:3,outputTokens:2,reasoningTokens:1,totalTokens:5,billedMicroUsd:0};
function temp(t){const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-test-'));t.after(()=>fs.rmSync(d,{recursive:true,force:true}));return d;}
function begin(t){const d=temp(t),l=ledger(d,p,m);l.begin(id);return {d,l};}
test('P7 invariant preservation and all catalog counts',()=>{const r=baseline();assert.equal(r.mode,'invariant-checks');assert.deepEqual(r.counts,{skills:284,packs:58,agents:6,profiles:5});});
test('CLI rejects all live commands and extra arguments',()=>{assert.throws(()=>main(['live']));assert.throws(()=>main(['rehearse','--live']));});
test('custody domain separation, salt and tamper',()=>{const b=Buffer.from('synthetic'),s=Buffer.alloc(32,3),h=commitment('task',b,s);assert.ok(match('task',b,s,h));assert.ok(!match('oracle',b,s,h));assert.ok(!match('task',Buffer.from('changed'),s,h));assert.throws(()=>commitment('task',b,Buffer.alloc(1)));});
test('usage rejects unknown incomplete or malformed values',()=>{for(const x of [{...u,complete:false},{...u,reasoningTokens:3},{...u,totalTokens:6},{...u,inputTokens:-1},{...u,billedMicroUsd:0.5}])assert.throws(()=>reconcile(x,5));assert.throws(()=>reconcile(u,4));assert.equal(reconcile(u,5).tokens,5);});
test('cost is integer and rounds upward',()=>assert.equal(charge({input:1,output:1,other:2},1,1),3));
test('persistent journal restores finished sessions',t=>{const {d,l}=begin(t);l.reserve(rid,5);l.settle(u);l.finish(10);const s=ledger(d,p,m).state();assert.deepEqual(s.done,[id]);assert.equal(s.tokens,5);assert.equal(s.calls,1);assert.equal(s.executionAllowed,false);});
test('persistent active reservation survives reopen',t=>{const {d,l}=begin(t);l.reserve(rid,5);const next=ledger(d,p,m);assert.equal(next.state().active.pending.requestId,rid);assert.throws(()=>next.begin(p.schedule[1].sessionId));assert.equal(l.state().stopped,true);});
test('unknown usage permanently stops ledger',t=>{const {d,l}=begin(t);l.reserve(rid,5);assert.throws(()=>l.settle({...u,complete:false}));assert.equal(ledger(d,p,m).state().stopped,true);});
test('replayed request stops ledger',t=>{const {l}=begin(t);l.reserve(rid,5);l.settle(u);assert.throws(()=>l.reserve(rid,5));assert.ok(l.state().stopped);});
test('over token reservation stops ledger',t=>{const {l}=begin(t);assert.throws(()=>l.reserve(rid,16001));assert.ok(l.state().stopped);});
test('overbilled usage stops ledger',t=>{const {l}=begin(t);l.reserve(rid,5);assert.throws(()=>l.settle({...u,billedMicroUsd:1}));assert.ok(l.state().stopped);});
test('emergency stop persists and forbids execution',t=>{const {d,l}=begin(t);l.stop();assert.throws(()=>ledger(d,p,m).reserve(rid,1));});
test('journal concurrent lock and partial record fail closed',t=>{const {d,l}=begin(t);fs.mkdirSync(path.join(d,'lock'));assert.throws(()=>l.state());fs.rmdirSync(path.join(d,'lock'));fs.writeFileSync(path.join(d,'000001.json'),'{');assert.throws(()=>l.state());});
test('journal tampered record rejected',t=>{const {d,l}=begin(t);const f=path.join(d,'000000.json'),x=JSON.parse(fs.readFileSync(f));x.event.sessionId=hash('tampered');fs.writeFileSync(f,JSON.stringify(x));assert.throws(()=>l.state());});
test('journal bound to exact plan',t=>{const {d}=begin(t),o=options();o.seed=hash('new');assert.throws(()=>ledger(d,plan(m,o,day),m).state());});
test('journal missing beginning rejected',t=>{const {d,l}=begin(t);l.reserve(rid,5);fs.unlinkSync(path.join(d,'000000.json'));assert.throws(()=>l.state());});
test('sandbox proposal fixed restrictive options, cannot execute',()=>{const a={image:'probe@sha256:'+hash('image'),agentBinarySha256:hash('binary'),graderSha256:hash('grader'),runtimeVersion:'test',settingsSha256:p.configuration.settingsSha256,permissionsSha256:p.configuration.permissionsSha256,environmentSha256:p.configuration.environmentSha256},limits={cpu:2,memoryMiB:512,diskMiB:512,pids:16,timeoutMs:1000};const r=proposal(p,m,a,limits);for(const x of ['--network=none','--read-only','--cap-drop=ALL','--pull=never'])assert.ok(r.args.includes(x));assert.equal(r.executionAllowed,false);assert.throws(()=>proposal(p,m,{...a,image:'probe:latest'},limits));assert.throws(()=>proposal(p,m,a,{...limits,pids:1000}));assert.throws(()=>proposal(p,m,{...a,settingsSha256:hash('tamper')},limits));});
function key(id,role){const k=crypto.generateKeyPairSync('ed25519');return {id,role,k,entry:{id,role,publicKey:k.publicKey.export({type:'spki',format:'pem'}),identityEvidenceSha256:hash(id)}};}
function signed(k,payload){return {signer:k.id,payload,signature:crypto.sign(null,Buffer.from(canonical(payload)),k.k.privateKey).toString('base64')};}
test('review onboarding rejects unknown and self-approval, no identity claims',()=>{const a=key('owner','approver'),r=key('reviewer','reviewer'),entries=[a.entry,r.entry],fp=crypto.createHash('sha256').update(r.k.publicKey.export({type:'spki',format:'der'})).digest('hex'),payload={kind:'onboarding',subject:r.id,keyFingerprint:fp,identityEvidenceSha256:r.entry.identityEvidenceSha256,conflictEvidenceSha256:hash('conflict-doc'),date:day,decision:'approve'},record=signed(a,payload);assert.equal(onboard(entries,[record],day).identityVerified,false);assert.throws(()=>onboard(entries,[record,record],day));assert.throws(()=>onboard(entries,[signed(r,payload)],day));const s=require('../registry/skills.json').skills[0],review={kind:'skill-review',skill:s.name,subjectSha256:subject(s),author:'different-author',sourceEvidenceSha256:hash('source'),reviewEvidenceSha256:hash('review'),date:day,conflict:false,decision:'approve'};const env=signed(r,review);assert.equal(reviewSkills(entries,[record],[env],day).independentlyVerified,0);assert.throws(()=>reviewSkills(entries,[],[env],day));assert.throws(()=>reviewSkills(entries,[record],[signed(r,{...review,author:r.id})],day));assert.throws(()=>reviewSkills(entries,[record],[env,env],day));});
test('empty independent evidence stays unverified, critical requires two',()=>{const r=reviewSkills([],[],[],day);assert.equal(r.results.length,284);assert.equal(r.results.filter(s=>s.required===2).length,58);assert.equal(r.attestationConsensus,0);});
test('priced hypothetical canary reserves worst-case fees without spending',t=>{
 const mm={...m,kind:'public-canary',datasetId:'synthetic-priced-canary',tasks:m.tasks.slice(0,4)},o=options();
 o.trials=1;o.budget={...o.budget,maxSessions:8,maxTotalTokens:128000,maxElapsedMs:960000,maxCostMicroUsd:2000000,inputMicroUsdPerMillion:2000000,outputMicroUsdPerMillion:10000000,maxOtherMicroUsdPerSession:100,pricingEvidenceSha256:hash('synthetic-pricing-not-verified')};
 const pp=plan(mm,o,day),l=ledger(temp(t),pp,mm);l.begin(pp.schedule[0].sessionId);assert.equal(l.state().reservedMicroUsd,160100);
 l.reserve(rid,5);l.settle({...u,billedMicroUsd:120});l.finish(10);assert.equal(l.state().charged,126);assert.equal(l.state().executionAllowed,false);
});
test('priced reservation includes fees and stops rather than overspend',t=>{
 const mm={...m,kind:'public-canary',datasetId:'synthetic-priced-canary',tasks:m.tasks.slice(0,4)},o=options();
 o.trials=1;o.budget={...o.budget,maxSessions:8,maxTotalTokens:128000,maxElapsedMs:960000,maxCostMicroUsd:2000000,inputMicroUsdPerMillion:2000000,outputMicroUsdPerMillion:10000000,maxOtherMicroUsdPerSession:100,pricingEvidenceSha256:hash('synthetic-pricing-not-verified')};
 const pp=plan(mm,o,day),l=ledger(temp(t),pp,mm);l.begin(pp.schedule[0].sessionId);l.reserve(rid,5);assert.throws(()=>l.settle({...u,billedMicroUsd:151}));assert.ok(l.state().stopped);
});
