'use strict';
const {expectedFileHash}=require('../../governance/foundation-migration');
const {assert,exact,sha,hash,read,readBytes,root,crypto}=require('./common');
const {validateSlots}=require('./custody');
const {verifyEnvelope,trustRegistry}=require('./evidence');
const {validate:releaseValidate}=require('../../release/policy');
const {baseline:governanceBaseline}=require('../../governance/maintenance');
const {collect,readiness:governanceReadiness}=require('../../governance/cli');
const expectedCounts={skills:284,packs:58,agents:6,profiles:5};
function preserve(base=root,s=read('evals/pilot/p6-baseline.json',base)){
 exact(s,['schemaVersion','baselineCommit','baselineTree','files','integrationBase']);assert.equal(s.schemaVersion,1);
 assert.equal(s.baselineCommit,'6d05f2471c24971e37ea690cc0fc6771798ef024');assert.equal(s.baselineTree,'9e11b55e8de011f624266424ea51ccffbfc53eb5');
 assert.equal(Object.keys(s.files).length,428);assert.deepEqual(Object.keys(s.integrationBase).sort(),['.github/workflows/validate.yml','CHANGELOG.md','README.md','governance/maintenance.js','package.json']);
 for(const [f,h] of Object.entries(s.files)){assert.ok(sha(h));assert.equal(crypto.createHash('sha256').update(readBytes(f,base)).digest('hex'),expectedFileHash(f,h),'P6 baseline mismatch: '+f);}
 for(const h of Object.values(s.integrationBase))assert.ok(sha(h));
 const p5=governanceBaseline(base),release=releaseValidate(base);assert.deepEqual(release.counts,expectedCounts);
 return {commit:s.baselineCommit,tree:s.baselineTree,baselineFiles:428,unchangedFiles:Object.entries(s.files).filter(([f,h])=>expectedFileHash(f,h)===h).length,reviewedMigrations:Object.entries(s.files).filter(([f,h])=>expectedFileHash(f,h)!==h).length,reviewedIntegrationPaths:5,p5,counts:release.counts,publication:release.publication};
}
function validatePolicy(p=read('registry/evaluation-policy.json')){
 assert.deepEqual(p,{schemaVersion:1,privateTaskSlots:24,publicCanarySessions:8,blindPilotSessions:144,maxTokensPerSession:16000,reviewersPerTask:2,taskClusterResamples:10000,minimumLiftPercentagePoints:5,confidenceLevel:.95,liveExecution:'disabled',publication:'disabled',signing:'disabled',privateDataset:'not-created',reviewIdentityVerification:'external-required'});
 return p;
}
// Evidence dossier supplied by operator, no network, keyless signing or publish.
// Matrix entries are references, not independently fetched GitHub results.
function dossier(d,trustEntries=[],records=[]){
 exact(d,['schemaVersion','sourceCommit','artifactSha256','manifestSha256','runtimeSbomSha256','developmentSbomSha256','evaluationSha256','rollbackSha256','provenanceSha256','ci']);
 assert.equal(d.schemaVersion,1);assert.match(d.sourceCommit,/^[a-f0-9]{40}$/);
 for(const k of ['artifactSha256','manifestSha256','runtimeSbomSha256','developmentSbomSha256','evaluationSha256','rollbackSha256'])assert.ok(sha(d[k]),'missing evidence '+k);
 assert.ok(d.provenanceSha256===null||sha(d.provenanceSha256),'invalid provenance reference');
 const expected=['candidate',...['ubuntu-latest','windows-latest','macos-latest'].flatMap(os=>['22','24','26'].map(node=>'test ('+os+', '+node+')'))].sort();
 assert.ok(Array.isArray(d.ci)&&d.ci.length===10);
 assert.deepEqual(d.ci.map(x=>x.job).sort(),expected,'missing or duplicate matrix evidence');
 for(const c of d.ci){exact(c,['job','sourceCommit','runId','result','evidenceSha256']);assert.ok(c.sourceCommit===d.sourceCommit&&Number.isSafeInteger(c.runId)&&c.runId>0&&c.result==='success'&&sha(c.evidenceSha256),'CI evidence mismatch');}
 const trust=trustRegistry(trustEntries),seen=new Set(),decisions=[];
 assert.ok(Array.isArray(records)&&records.length<=20);
 for(const r of records){
  const role=trust.get(r.signer)?.role;assert.ok(['security-reviewer','release-reviewer'].includes(role)&&!seen.has(r.signer),'invalid release reviewer');seen.add(r.signer);
  const p=verifyEnvelope(r,trust,role);exact(p,['kind','dossierSha256','decision','evidenceSha256','independent','conflict']);
  assert.ok(p.kind==='release-review'&&p.dossierSha256===hash(d)&&['approve','reject'].includes(p.decision)&&sha(p.evidenceSha256)&&p.independent===true&&p.conflict===false,'invalid release review');
  decisions.push({role,decision:p.decision});
 }
 return {dossierSha256:hash(d),referenceContract:'matched',signedReviewApprovals:decisions.filter(x=>x.decision==='approve').length,reviewRejected:decisions.some(x=>x.decision==='reject'),identityVerified:false,ciIndependentlyVerified:false,provenanceVerified:false,publicationAllowed:false};
}
function readiness(asOf){
 const pres=preserve(),g=governanceReadiness(collect(asOf)),policy=validatePolicy(),slots=validateSlots();
 return {state:'blocked',version:g.version,publication:'disabled',liveExecution:'disabled',signing:'disabled',readyToPublish:false,baseline:pres,policy,privateBenchmark:slots,
  blockers:[...g.blockers,'private-benchmark-not-created','pilot-results-not-independently-verified','sandbox-isolation-not-verified','approval-and-persistent-spend-controls-not-verified'],modelCalls:0};
}
module.exports={preserve,validatePolicy,dossier,readiness};
