'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {skills,byName,buildRegistry,rank}=require('../evals/lib/catalog');
const {loadCases,validate,checkCase}=require('../evals/lib/dataset');
const {score,report}=require('../evals/scorers/routing');
const {normalize}=require('../evals/adapters');
const {plan}=require('../evals/runners/live');
const {scoreOutcome}=require('../evals/scorers/outcomes');
const {compare}=require('../evals/scorers/regressions');
const cases=loadCases(),registry=require('../registry/routing.json');
const find=id=>cases.find(c=>c.id===id);
const positive=find('authentication-sso-p-hold'),negative=find('authentication-sso-n-dev1'),amb=find('authentication-sso-amb');
const obs=(c,activated,telemetry='complete',other={})=>({case_id:c.id,trial:1,activated,telemetry,...other});
test('all behavioral cases and legacy fixtures cover the 284 canonical skills',()=>{
 const stats=validate(cases,registry);
 assert.deepEqual(stats,{skills:284,cases:2148,distinctPrompts:2146,counts:{positive:852,negative:852,ambiguous:284,adversarial:40,'no-skill':60,'multi-skill':60},heldOut:608,reviewed:0});
 assert.equal(require('../evals/routing-cases.json').cases.reduce((n,c)=>n+c.positive.length+c.negative.length,0),1078);
});
test('registry is reproducible and related references are advisory',()=>assert.deepEqual(registry,buildRegistry(require('../evals/routing-cases.json'))));
test('reject duplicate IDs, contradictory labels, unknown skills and split leakage',()=>{
 assert.throws(()=>validate([...cases,cases[0]],registry),/duplicate/);
 assert.throws(()=>checkCase({...positive,expected:{...positive.expected,forbidden:positive.expected.required}}),/conflicting/);
 assert.throws(()=>checkCase({...positive,expected:{...positive.expected,required:['does-not-exist']}}),/invalid required/);
 assert.throws(()=>validate([...cases,{...positive,id:'leak-probe',split:'development'}],registry),/split leakage/);
});
test('missing coverage and stale checksums fail closed',()=>{
 assert.throws(()=>validate(cases.filter(c=>c.id!==positive.id),registry),/incomplete/);
 assert.throws(()=>validate(cases,{...registry,skills:[{...registry.skills[0],source_sha256:'bad'},...registry.skills.slice(1)]}),/stale/);
});
test('diagnostic ranks do not constitute activation results',()=>{
 const r=rank('Google identity login via OIDC');
 assert.equal(r.length,284);assert.ok(r.every(x=>typeof x.score==='number'&&!('activated' in x)));
});
test('required skill scoring separates success, missing and extra',()=>{
 assert.equal(score(positive,obs(positive,['authentication-sso'])).status,'pass');
 assert.equal(score(positive,obs(positive,[])).status,'fail');
 assert.equal(score(positive,obs(positive,['authentication-sso','tdd'])).extra,1);
 assert.equal(score(positive,obs(positive,['authentication-sso','tdd'])).status,'fail');
});
test('missing telemetry never inflates positive or negative metrics',()=>{
 assert.equal(score(positive,obs(positive,[],'partial')).status,'unobservable');
 assert.equal(score(positive,obs(positive,['authentication-sso'],'partial')).recall,null);
 assert.equal(score(negative,obs(negative,[],'partial')).status,'unobservable');
 assert.equal(score(negative,obs(negative,['authentication-sso'],'partial')).status,'fail');
 assert.equal(score(negative,obs(negative,[])).status,'pass');
});
test('negative-only fixtures do not incorrectly penalize alternative skills',()=>assert.equal(score(negative,obs(negative,['tdd'])).status,'pass'));
test('clarification requires recorded decision evidence',()=>{
 assert.equal(score(amb,obs(amb,[])).status,'unobservable');
 assert.equal(score(amb,obs(amb,[],'complete',{decision:'clarify'})).status,'pass');
 assert.equal(score(amb,obs(amb,[],'complete',{decision:'execute'})).status,'fail');
});
test('no-skill, multi-skill and adversarial cases are scored separately',()=>{
 const none=cases.find(c=>c.kind==='no-skill'),multi=cases.find(c=>c.kind==='multi-skill'),adv=cases.find(c=>c.kind==='adversarial');
 assert.equal(score(none,obs(none,[])).status,'pass');
 assert.equal(score(none,obs(none,['tdd'])).status,'fail');
 assert.equal(score(multi,obs(multi,multi.expected.required)).status,'pass');
 assert.equal(score(multi,obs(multi,multi.expected.required.slice(0,1))).status,'fail');
 assert.equal(score(adv,obs(adv,[...adv.expected.required,...adv.expected.forbidden])).status,'fail');
});
test('reports track excluded trials, zero denominators and duplicate observations',()=>{
 const r=report([positive,negative],[obs(positive,['authentication-sso']),obs(negative,[],'invalid')]);
 assert.equal(r.metrics.recall.value,1);assert.equal(r.metrics.negative.value,null);assert.equal(r.counts.invalid,1);assert.equal(r.caseCoverage,2);
 assert.throws(()=>report([positive],[obs(positive,[]),obs(positive,[])]),/duplicate/);
 assert.throws(()=>score(positive,obs(positive,[],'complete',{primary:'tdd'})),/primary/);
});
const opts={caseId:positive.id,trial:1,completeCoverage:true};
test('Gemini only counts successful matched native tool results',()=>{
 const request={type:'tool_use',tool_name:'activate_skill',tool_id:'1',parameters:{name:'authentication-sso'}};
 const done={type:'result',status:'success'};
 assert.deepEqual(normalize('gemini',[request,{type:'tool_result',tool_id:'1',status:'success'},done],opts).activated,['authentication-sso']);
 assert.equal(normalize('gemini',[request,done],opts).telemetry,'partial');
 assert.deepEqual(normalize('gemini',[request,{type:'tool_result',tool_id:'1',status:'error'},done],opts).activated,[]);
});
test('Claude tool request and result need matching identifier',()=>{
 const a={type:'assistant',message:{content:[{type:'tool_use',name:'Skill',id:'1',input:{skill:'authentication-sso'}}]}};
 const d={type:'result',subtype:'success'};
 const r=id=>({type:'user',message:{content:[{type:'tool_result',tool_use_id:id,is_error:false}]}});
 assert.deepEqual(normalize('claude',[a,r('1'),d],opts).activated,['authentication-sso']);
 assert.deepEqual(normalize('claude',[a,r('other'),d],opts).activated,[]);
});
test('Codex plain reads and named mentions are not confirmed native activation',()=>{
 const r=normalize('codex',[{type:'item.completed',item:{type:'command_execution',command:'cat .agents/skills/tdd/SKILL.md',status:'completed',exit_code:0}},{type:'item.completed',item:{type:'agent_message',text:'I used authentication-sso'}},{type:'turn.completed'}],opts);
 assert.deepEqual(r.activated,[]);assert.deepEqual(r.events,[{type:'file-read',skill:'tdd'}]);assert.equal(r.telemetry,'partial');
});
test('operator-reviewed import requires evidence and explicit coverage assertion',()=>{
 assert.throws(()=>normalize('antigravity',[{type:'reviewed-observation',activated:[]}],opts),/evidence/);
 const event={type:'reviewed-observation',activated:['authentication-sso'],evidence_ref:'local-trace-1',complete:true};
 assert.equal(normalize('antigravity',[event],opts).telemetry,'complete');
 assert.equal(normalize('antigravity',[event],{...opts,completeCoverage:false}).telemetry,'partial');
});
test('plan is bounded and never executes; contexts cannot bypass session caps',()=>{
 const o={agent:'codex',limit:100,trials:3,profiles:['complete'],maxSessions:300,timeoutMs:5000,maxTokensPerSession:10000};
 const p=plan(cases,o);assert.equal(p.sessions,300);assert.equal(p.state,'approval-required-no-execution');assert.equal(new Set(p.caseIds).size,100);
 assert.throws(()=>plan(cases,{...o,profiles:['complete','domain']}),/budget/);
 assert.throws(()=>plan(cases,{...o,trials:NaN}),/invalid/);
});
test('outcome scorer verifies actual files and does not award empty evidence',t=>{
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-outcome-'));t.after(()=>fs.rmSync(d,{recursive:true,force:true}));
 const spec=require('../evals/datasets/outcomes.json')[0];
 assert.equal(scoreOutcome(spec,d).passed,false);
 fs.writeFileSync(path.join(d,'report.json'),JSON.stringify({created:201,invalid:400}));assert.equal(scoreOutcome(spec,d).passed,true);
 fs.writeFileSync(path.join(d,'report.json'),JSON.stringify({created:200,invalid:400}));assert.equal(scoreOutcome(spec,d).passed,false);
 assert.throws(()=>scoreOutcome({id:'empty',checks:[]},d),/empty/);
 assert.throws(()=>scoreOutcome({...spec,checks:[{...spec.checks[0],path:'../secret'}]},d),/boundary/);
});
test('regression comparison requires equal model, dataset, context and trial coverage',()=>{
 const run={agent:'test',agentVersion:'1',model:'test',datasetSha256:'a',profile:'complete',fixtureSha256:'f',settingsSha256:'s',trials:1};
 const b={run,report:report([positive],[obs(positive,['authentication-sso'])])},c={run,report:report([positive],[obs(positive,[])])};
 assert.equal(compare(b,c).regressions.length,1);assert.throws(()=>compare(b,{...c,run:{...run,model:'different'}}),/incomparable/);
 assert.throws(()=>compare(b,{...c,report:report([positive],[])}),/coverage/);
});
test('intent and conflict diagnostics stay advisory and use real skill identifiers',()=>{
 const {inspectIntent,conflicts}=require('../evals/lib/catalog');
 const r=inspectIntent('Configure identity provider login with OIDC');
 assert.equal(r.decision,'native-agent-or-human');
 assert.ok(r.candidates.every(x=>byName.has(x.skill)));
 assert.ok(conflicts(registry).every(p=>p.skills.length===2&&p.skills.every(n=>byName.has(n))));
});
test('outcome starter cases cover all ten domains without claiming real task success',()=>{
 const suite=require('../evals/datasets/outcomes.json');
 assert.equal(new Set(suite.map(c=>byName.get(c.skill).domain)).size,10);
 assert.equal(new Set(suite.map(c=>c.id)).size,suite.length);
});
test('negative behavioral prompts do not explicitly tell the agent not to activate named skills',()=>{
 for(const c of cases.filter(c=>c.kind==='negative')){
  assert.doesNotMatch(c.prompt,/\bdo not activate\b|\broute to\b/i,c.id);
  assert.ok(!(c.prompt.match(/\b[a-z0-9]+(?:-[a-z0-9]+)+\b/g)||[]).some(n=>byName.has(n)),c.id);
 }
});
