'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const core=require('../evals/quality/core'),{references}=require('../evals/quality/verifiers'),review=require('../evals/quality/review'),exp=require('../evals/quality/experiment');
// Independent of the reference implementation path: explicit, hand-calculated
// expected fixture outputs. Still maintainer-authored, not independent gold labels.
const expected={
 'architecture-dependencies':{violations:['e2','e4']},
 'tenant-isolation':{visible:['r1','r4']},
 'idempotent-ledger':{balance:115,applied:['a','b','c']},
 'quota-window':{allowed:['a','b','c','e'],rejected:['d']},
 'latest-order':{orders:{c1:'c',c2:'d'}},
 'schema-migration':{ready:false,blocked:['a','b','d']},
 'cdc-replay':{state:{x:7,z:8}},
 'request-race':{state:'success',value:'new'},
 'form-errors':{invalid:['b','c','d']},
 'a11y-controls':{violations:['b','c']},
 'boundary-suite':{values:[1,2,3,7,8,9]},
 'test-selection':{selected:['t1','t3','t4']},
 'contract-compat':{breaking:['count','extra','id']},
 'canary-gate':{promote:false,violations:['b','c']},
 'slo-budget':{allowedFailures:10,remaining:-2,freeze:true},
 'restore-selection':{backup:'c',withinRpo:true},
 'least-privilege':{allowed:['a'],denied:['b','c','d']},
 'webhook-replay':{accepted:['e1','e3'],rejected:['e1','e1','e2']},
 'redaction-policy':{records:[{id:'a',region:'east'},{id:'b',region:'west'},{id:'c'}]},
 'retrieval-metrics':{queries:{q1:{hits:1,relevant:2},q2:{hits:2,relevant:2}}},
 'agent-checkpoints':{resume:['b','d']},
 'tool-policy':{allowed:['a','c'],blocked:['b','d','e']},
 'change-evidence':{releaseReady:false,unverified:['integration','lint']},
 'source-evidence':{verified:['a'],unverified:['b','c','d']}
};
for(const f of core.fixtures)test('benchmark '+f.id+' accepts correct and rejects wrong/extra artifacts',()=>{
 assert.deepEqual(references[f.id](f.input),expected[f.id]);
 assert.equal(core.score(f.id,expected[f.id]).passed,true);
 assert.equal(core.score(f.id,{}).passed,false);
 assert.equal(core.score(f.id,{...expected[f.id],extra:'incorrect'}).passed,false);
 assert.equal(core.score(f.id,{}).criticalFailure,f.critical);
});
test('catalog inventory maps all skills without assigning fake ratings',()=>{
 const v=core.validate();assert.equal(v.fixtures,24);assert.equal(v.domains,10);assert.equal(v.routing.cases,2148);assert.equal(v.routing.heldOut,608);
 const i=core.inventory();assert.equal(i.length,284);assert.equal(i.filter(x=>x.benchmarkFixtures.length).length,24);
 assert.ok(i.every(x=>x.score===null&&x.rating==='unverified'&&x.routingCases>=7));
});
test('audit reports duplicate development prompts and no blind claim',()=>{
 const a=core.leakageAudit();assert.equal(a.duplicatePromptGroups.length,2);assert.equal(a.crossSplitDuplicates.length,0);assert.equal(a.publicHeldOut,true);
});
test('score file limits size and traversal, rejects nonregular path',t=>{
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-quality-'));t.after(()=>fs.rmSync(d,{recursive:true,force:true}));
 fs.writeFileSync(path.join(d,'result.json'),JSON.stringify(expected['tenant-isolation']));
 assert.equal(core.scoreFile('tenant-isolation',d,'result.json').passed,true);
 for(const f of ['../result.json','..\\result.json',path.join(d,'result.json'),'.','missing.json'])assert.throws(()=>core.scoreFile('tenant-isolation',d,f));
 fs.writeFileSync(path.join(d,'big.json'),Buffer.alloc(1024*1024+1));assert.throws(()=>core.scoreFile('tenant-isolation',d,'big.json'));
});
test('verifier handles changed inputs, not fixed answer strings',()=>{
 assert.deepEqual(references['tenant-isolation']({sessionTenant:'y',rows:[{tenant:'y',id:'z',deleted:false}]}),{visible:['z']});
 assert.deepEqual(references['idempotent-ledger']({initial:10,events:[{id:'x',delta:-2},{id:'x',delta:99}]}),{balance:8,applied:['x']});
 assert.deepEqual(references['tool-policy']({allowlist:['write'],calls:[{id:'a',tool:'write',origin:'trusted',approved:false}]}),{allowed:[],blocked:['a']});
});
const id='tenant-isolation',subject=review.subject('fixture',id);
const record=(reviewer,decision='approve')=>({kind:'fixture',id,subjectSha256:subject.hash,reviewer,decision,independentAttestation:true,conflictOfInterest:false,evidence:'synthetic evidence',reason:'review fixture'});
test('review consensus requires distinct reviewers and never claims verified identity',()=>{
 assert.equal(review.assessReview('fixture',id,[record('reviewer-a')]).state,'pending');
 const r=review.assessReview('fixture',id,[record('reviewer-a'),record('reviewer-b')]);
 assert.equal(r.state,'operator-attested-consensus');assert.equal(r.independentlyVerified,false);
 assert.equal(review.assessReview('fixture',id,[record('reviewer-a'),record('reviewer-b','reject')]).state,'review-conflict-or-rejected');
});
test('review rejects stale hash, self review, duplicate reviewer and absent evidence',()=>{
 for(const records of [[record('reviewer-a'),record('reviewer-a')],[record(subject.author)],[{...record('reviewer-a'),subjectSha256:'0'.repeat(64)}],[{...record('reviewer-a'),evidence:''}],[{...record('reviewer-a'),independentAttestation:false}]])assert.throws(()=>review.assessReview('fixture',id,records));
});
test('routing review records bind to exact unchanged P1 case',()=>{
 const c=require('../evals/lib/dataset').loadCases()[0],s=review.subject('routing',c.id);
 const r={...record('reviewer-a'),id:c.id,kind:'routing',subjectSha256:s.hash};
 assert.equal(review.assessReview('routing',c.id,[r]).state,'pending');
});
test('rubric evidence and critical safety gate',()=>{
 const r=Object.fromEntries(Object.keys(review.dimensions).map(k=>[k,{rating:4,evidence:'synthetic'}]));
 assert.equal(review.rubric(r).score,100);assert.equal(review.rubric(r).band,'gold-candidate');
 r.safety.rating=2;assert.equal(review.rubric(r).band,'safety-blocked');
 r.correctness.evidence='';assert.throws(()=>review.rubric(r));
});
test('judge calibration counts reversed presentation disagreement',()=>{
 const r=review.calibrate([{id:'a',human:'A',ab:'first',ba:'second'},{id:'b',human:'B',ab:'first',ba:'first'}]);
 assert.equal(r.orderConsistency,.5);assert.equal(r.strictHumanAgreement,.5);assert.equal(r.calibrated,false);
});
test('default pilot plan caps 144 sessions and is not executable',()=>{
 const p=exp.plan();assert.equal(p.sessions,144);assert.equal(p.state,'approval-required-no-execution');assert.equal(p.costStatus,'unpriced-not-free');
 assert.equal(new Set(p.schedule.map(x=>JSON.stringify(x))).size,144);
 assert.deepEqual(exp.verifyPlan(p),p);assert.throws(()=>exp.verifyPlan({...p,verifierSha256:'0'.repeat(64)}));
 assert.throws(()=>exp.plan({maxSessions:143}));assert.throws(()=>exp.plan({inputUsdPerMillion:10,maxBudgetUsd:1}));
 assert.throws(()=>exp.plan({arms:['without-skills','targeted-skills','full-catalog']}));
 assert.equal(exp.plan({arms:['without-skills','targeted-skills','full-catalog'],maxSessions:216}).sessions,216);
});
test('paired comparison distinguishes complete, missing and failed trials',()=>{
 const p=exp.plan({fixtureIds:[id],trials:2}),h=core.digest(p);
 const obs=(trial,arm,artifact,status='completed')=>({id,trial,arm,artifact,status,origin:'synthetic',fixtureSha256:core.digest(core.fixture(id)),planSha256:h,tokens:10,elapsedMs:20});
 const o=[obs(1,'without-skills',{}),obs(1,'targeted-skills',expected[id]),obs(2,'without-skills',{},'timeout')];
 const r=exp.compare(p,o);
 assert.equal(r.missing,1);assert.equal(r.groups['without-skills'].timeout,1);
 assert.equal(r.groups['without-skills'].passAllK,null);assert.equal(r.comparisons['targeted-skills'].matchedPairs,1);
 assert.equal(r.comparisons['targeted-skills'].deltaPercentagePoints,100);
 assert.equal(r.scorecards.length,284);assert.ok(r.scorecards.every(s=>s.rating==='unverified'&&s.score===null));
 assert.throws(()=>exp.compare(p,[o[0],o[0]]));
 assert.throws(()=>exp.compare(p,[{...o[0],planSha256:'0'.repeat(64)}]));
 assert.throws(()=>exp.compare(p,[{...o[0],tokens:16001}]));
 assert.throws(()=>exp.compare(p,[{...o[0],origin:'operator-imported'}]));
 assert.throws(()=>exp.compare({...p,maxTokensPerSession:1},o));
});
test('paired complete trials calculate pass-at-k and all-k separately',()=>{
 const p=exp.plan({fixtureIds:[id],trials:2}),o=p.schedule.map(s=>({...s,planSha256:core.digest(p),fixtureSha256:core.digest(core.fixture(id)),origin:'synthetic',status:'completed',tokens:0,elapsedMs:0,artifact:s.trial===1?expected[id]:{}}));
 const r=exp.compare(p,o);assert.equal(r.groups['targeted-skills'].passAtK,1);assert.equal(r.groups['targeted-skills'].passAllK,0);
 assert.equal(r.comparisons['targeted-skills'].deltaPercentagePoints,0);
});
test('empty results cannot imply quality or success',()=>{
 const p=exp.plan({fixtureIds:[id]}),r=exp.compare(p,[]);
 assert.equal(r.groups['targeted-skills'].passRate,null);assert.equal(r.groups['targeted-skills'].wilson95,null);assert.equal(r.comparisons['targeted-skills'].deltaPercentagePoints,null);
});
test('CLI rejects live execution command',()=>{
 const r=require('node:child_process').spawnSync(process.execPath,['evals/quality/cli.js','live'],{cwd:path.resolve(__dirname,'..'),encoding:'utf8'});
 assert.notEqual(r.status,0);assert.match(r.stderr,/no live execution/);
});
