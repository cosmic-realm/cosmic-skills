'use strict';
const {expectedFileHash}=require('./foundation-migration');
const assert=require('node:assert/strict'),YAML=require('yaml'),fs=require('node:fs'),path=require('node:path');
const {root,read,readBytes,exact,date,past,addDays,https,bounded,digest,DIGEST}=require('./common');
const {RISK}=require('./lifecycle');
const {validate:releaseValidate}=require('../release/policy');
const requiredApprovals=['canonical-removal','breaking-migration','repository-protection','dependency-merge','live-model-evaluation','package-publication','release-tag'];
function validatePolicy(p,asOf){
 exact(p,['schemaVersion','introducedOn','reviewDays','runtimeReviewDays','runtimeWarningDays','runtimeSource','runtimeSourceCheckedOn','runtimes','operatingSystems','agentReviewDays','deprecationNoticeDays','independentReviewMinimum','approvalRequired','pendingDependencyReviews','incidentTriageTargetsHours']);
 assert.equal(p.schemaVersion,1);past(p.introducedOn,asOf);past(p.runtimeSourceCheckedOn,asOf);
 assert.deepEqual(p.reviewDays,RISK);assert.equal(p.runtimeReviewDays,90);assert.equal(p.runtimeWarningDays,180);
 assert.equal(p.agentReviewDays,90);assert.equal(p.deprecationNoticeDays,90);assert.equal(p.independentReviewMinimum,2);
 assert.deepEqual(p.approvalRequired,requiredApprovals);https(p.runtimeSource);
 assert.deepEqual(p.operatingSystems,['ubuntu-latest','windows-latest','macos-latest']);
 assert.ok(Array.isArray(p.runtimes));assert.deepEqual(p.runtimes.map(r=>r.major),['22','24','26']);
 for(const r of p.runtimes){exact(r,['major','endOfLife']);assert.ok(date(r.endOfLife)>date(p.runtimeSourceCheckedOn));}
 assert.deepEqual(p.incidentTriageTargetsHours,{critical:24,high:72,medium:168,low:720});
 assert.ok(Array.isArray(p.pendingDependencyReviews)&&p.pendingDependencyReviews.length<=100);
 const seen=new Set();
 for(const r of p.pendingDependencyReviews){
  exact(r,['number','action','from','to','state','group']);
  assert.ok(Number.isSafeInteger(r.number)&&r.number>0&&!seen.has(r.number),'duplicate/invalid dependency PR');
  seen.add(r.number);
  assert.ok(/^actions\/[a-z-]+$/.test(r.action)&&[r.from,r.to].every(v=>/^\d+\.\d+\.\d+$/.test(v))&&r.state==='pending'&&bounded(r.group,50),'invalid dependency review');
 }
}
function compatibility(p,agents,asOf){
 validatePolicy(p,asOf);past(agents.researched_on,asOf);
 const runtimeEvidenceDue=addDays(p.runtimeSourceCheckedOn,p.runtimeReviewDays);
 return {asOf,source:p.runtimeSource,sourceCheckedOn:p.runtimeSourceCheckedOn,sourceReviewDue:runtimeEvidenceDue,
  sourceState:date(asOf)>=date(runtimeEvidenceDue)?'overdue':'documented',
  runtimes:p.runtimes.map(r=>({...r,status:date(asOf)>=date(r.endOfLife)?'eol':date(addDays(asOf,p.runtimeWarningDays))>=date(r.endOfLife)?'approaching-eol':'within-recorded-support-window'})),
  matrix:p.operatingSystems.flatMap(os=>p.runtimes.map(r=>({os,node:r.major,configured:true,executionEvidence:'not-observed-offline'}))),
  agents:Object.entries(agents.agents).map(([id,a])=>({id,source:https(a.source),documentationCheckedOn:agents.researched_on,nextReview:addDays(agents.researched_on,p.agentReviewDays),knowledgeState:date(asOf)>=date(addDays(agents.researched_on,p.agentReviewDays))?'overdue':'documented',nativeActivation:'unverified',observedVersion:null})),
  networkUsed:false};
}
function baseline(base=root,snapshot=read('governance/p5-baseline.json',base)){
 exact(snapshot,['schemaVersion','baselineCommit','files','packageMetadata','packageScripts','packageFiles']);assert.equal(snapshot.schemaVersion,1);
 assert.match(snapshot.baselineCommit,/^[a-f0-9]{40}$/);
 assert.ok(Object.keys(snapshot.files).length>=385,'incomplete preservation snapshot');
 for(const [file,hash] of Object.entries(snapshot.files)){
  assert.ok(DIGEST.test(hash),'invalid snapshot digest');
  assert.equal(digest(readBytes(file,base)),expectedFileHash(file,hash),'P5 baseline change requires explicit review: '+file);
 }
 packagePolicy(read('package.json',base),snapshot);
 return {commit:snapshot.baselineCommit,files:Object.keys(snapshot.files).length,status:'matched-with-reviewed-migrations',reviewedMigrations:Object.entries(snapshot.files).filter(([f,h])=>expectedFileHash(f,h)!==h).length};
}
const pilotIntegration=require('../evals/pilot/integration');
const executionIntegration=require('../evals/execution/integration');
const sandboxIntegration=require('../evals/sandbox/integration');
const governanceCommands=['validate','audit','review-queue','compatibility','report','release-readiness'];
const addedFiles=['GOVERNANCE.md','MAINTAINERS.md','docs/governance/engineering.md','docs/governance/incident-response.md',
 'governance/cli.js','governance/common.js','governance/evaluation.js','governance/lifecycle.js','governance/maintenance.js','governance/p5-baseline.json',
 'registry/lifecycle.json','registry/maintenance-policy.json','test/governance.test.js'];
function packagePolicy(pkg,snapshot){
 const {files,scripts,...metadata}=pkg;
 assert.deepEqual(metadata,snapshot.packageMetadata,'P5 package metadata changed');
 const expected={...snapshot.packageScripts,...Object.fromEntries(governanceCommands.map(c=>['governance:'+c,'node governance/cli.js '+c])),...pilotIntegration.scripts,...executionIntegration.scripts,...sandboxIntegration.scripts};
 assert.deepEqual(scripts,expected,'package command set changed');
 assert.deepEqual([...files].sort(),[...snapshot.packageFiles,...addedFiles,...pilotIntegration.files,...executionIntegration.files,...sandboxIntegration.files,...require('./foundation-migration').additionalPackageFiles].sort(),'package allowlist changed');
}
const steps={
 candidate:['npm ci --ignore-scripts','npm run governance:validate','npm run pilot:validate','npm run execution:validate','npm run sandbox:validate','node local-verification/evidence.js','npm run sandbox:ci-probe','node local-verification/runner.js ci-probe','npm run release:validate','npm run release:build','npm run release:verify'],
 test:['npm ci --ignore-scripts','npm test','node --test local-verification/runner.test.js local-verification/evidence.test.js','node local-verification/evidence.js','npm run governance:validate','npm run pilot:validate','npm run execution:validate','npm run sandbox:validate','npm run pilot:rehearse','npm run execution:rehearse','npm run eval:validate','npm run quality:validate','npm run context:validate','npm run context:benchmark','npm run package:smoke','npm run release:smoke -- release-candidate']
};
function workflow(w,p){
 exact(w,['name','on','permissions','jobs']);assert.deepEqual(Object.keys(w.on).sort(),['pull_request','push']);
 assert.deepEqual(w.permissions,{contents:'read'});assert.deepEqual(Object.keys(w.jobs).sort(),['candidate','test']);
 assert.equal(w.jobs.candidate['runs-on'],'ubuntu-latest');assert.equal(w.jobs.test['runs-on'],'${{ matrix.os }}');
 assert.equal(w.jobs.test.needs,'candidate');assert.deepEqual(w.jobs.test.strategy,{'fail-fast':false,matrix:{os:p.operatingSystems,node:p.runtimes.map(r=>r.major)}});
 for(const [name,j] of Object.entries(w.jobs)){
  exact(j,name==='candidate'?['runs-on','steps']:['needs','strategy','runs-on','steps']);
  assert.deepEqual(j.steps.filter(s=>s.run).map(s=>s.run),steps[name],'unexpected/missing CI command');
  const order=j.steps.map(s=>s.uses?s.uses.split('@')[0]:s.run);
  assert.deepEqual(order,['actions/checkout','actions/setup-node',...steps[name].slice(0,name==='candidate'?steps[name].length:-1),name==='candidate'?'actions/upload-artifact':'actions/download-artifact',...(name==='test'?[steps.test.at(-1)]:[])],'CI step order changed');
  const actions=j.steps.filter(s=>s.uses);
  assert.deepEqual(actions.map(s=>s.uses.split('@')[0]),['actions/checkout','actions/setup-node',name==='candidate'?'actions/upload-artifact':'actions/download-artifact']);
  for(const s of j.steps){
   if(s.uses){exact(s,['uses','with']);assert.match(s.uses,/^actions\/[a-z-]+@[a-f0-9]{40}$/,'unpinned action');}
   else exact(s,['run']);
  }
  assert.deepEqual(actions[0].with,{'persist-credentials':false});
  assert.deepEqual(actions[1].with,{'node-version':name==='candidate'?'24.24.0':'${{ matrix.node }}'});
  const artifact=name==='candidate'?{name:'internal-release-candidate',path:'release-candidate/','retention-days':1,'if-no-files-found':'error'}:{name:'internal-release-candidate',path:'release-candidate/'};
  assert.deepEqual(actions[2].with,artifact);
 }
 return {permissions:'read-only',matrix:9,actionsPinned:true,publication:'disabled',liveEvaluation:'disabled'};
}
function dependabot(config){
 exact(config,['version','updates']);assert.equal(config.version,2);
 assert.deepEqual(config.updates.map(x=>x['package-ecosystem']),['npm','github-actions']);
 for(const u of config.updates){
  exact(u,['package-ecosystem','directory','schedule','groups']);assert.equal(u.directory,'/');assert.deepEqual(u.schedule,{interval:'monthly'});
  assert.deepEqual(u.groups,{'compatible-updates':{'applies-to':'version-updates',patterns:['*'],'update-types':['minor','patch']}});
 }
 return {schedule:'monthly',grouped:'minor-patch-version-updates',majorUpdates:'separate',autoMerge:false,advisoryCoverage:'not-queried-offline'};
}
function dependencies(base,p){
 assert.deepEqual(fs.readdirSync(path.join(base,'.github','workflows')).sort(),['validate.yml'],'unreviewed workflow');
 const w=workflow(YAML.parse(readBytes('.github/workflows/validate.yml',base).toString('utf8')),p);
 const d=dependabot(YAML.parse(readBytes('.github/dependabot.yml',base).toString('utf8')));
 const release=releaseValidate(base);
 return {workflow:w,dependabot:d,pendingReviews:p.pendingDependencyReviews,version:release.version,releaseCounts:release.counts,publication:release.publication};
}
module.exports={validatePolicy,compatibility,baseline,packagePolicy,workflow,dependabot,dependencies};
