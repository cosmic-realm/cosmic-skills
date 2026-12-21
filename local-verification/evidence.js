'use strict';
// Offline review of a historical, self-reported run. Never launches Docker, a
// model, network traffic, or changes readiness/approval state.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {laptop}=require('../evals/sandbox/profile');
const {bundle}=require('./runner');
const {expectedFileHash}=require('../governance/foundation-migration');
const root=path.resolve(__dirname,'..');
const reportDir='reports/local-verification/';
const reportPaths=[reportDir+'verification-report.json',reportDir+'verification-report.md'];
const runtimePaths=[
 'evals/pilot/common.js','evals/sandbox/cli.js','evals/sandbox/contract.js','evals/sandbox/image.js','evals/sandbox/probe.c',
 'evals/sandbox/profile.js','evals/sandbox/supervisor.js','evals/sandbox/transport.js',
 'governance/common.js','local-verification/manifest.json','local-verification/probe-linux-amd64.gz',
 'local-verification/runner.js','package-lock.json','package.json','scripts/local-sandbox-verify.ps1'
];
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const hash40=x=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x);
const hash64=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
function exact(x,keys){assert.ok(x&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype,'expected JSON object');assert.deepEqual(Object.keys(x).sort(),keys.slice().sort(),'unexpected or missing field');}
function stamp(x){
 assert.ok(typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{7}Z$/.test(x),'invalid report timestamp');
 const short=x.slice(0,23)+'Z',t=Date.parse(short);
 assert.ok(Number.isFinite(t)&&new Date(t).toISOString()===short,'invalid report calendar date');return t;
}
function read(rel,max=1024*1024){
 const f=path.join(root,rel),resolved=fs.realpathSync(f);
 assert.equal(resolved,path.resolve(f),'symbolic link or redirected evidence path');
 const stat=fs.statSync(f);assert.ok(stat.isFile()&&stat.size<=max,'invalid or oversized evidence file');
 return fs.readFileSync(f);
}
function validateRecord(r){
 exact(r,['schemaVersion','classification','verifiedCommit','submissionCommit','reports','runtimeFiles','reviewStatus','independentValidation','hostIsolationVerified','liveEvaluationAuthorized','publicationAuthorized']);
 assert.equal(r.schemaVersion,1);assert.equal(r.classification,'historical-self-reported-local-evidence');
 assert.ok(hash40(r.verifiedCommit)&&hash40(r.submissionCommit)&&r.verifiedCommit!==r.submissionCommit);
 exact(r.reports,reportPaths);exact(r.runtimeFiles,runtimePaths);
 for(const h of [...Object.values(r.reports),...Object.values(r.runtimeFiles)])assert.ok(hash64(h),'invalid digest');
 assert.equal(r.reviewStatus,'recorded-not-independent');
 for(const k of ['independentValidation','hostIsolationVerified','liveEvaluationAuthorized','publicationAuthorized'])assert.equal(r[k],false);
}
function validateReport(r,record,manifest){
 exact(r,['schemaVersion','classification','commit','startedUtc','host','hostSecurityAttested','runtime','dependencies','bundle','regression','dockerPreflight','probeStatus','probe','temporaryCleanup','status','modelCalls','liveExecution','independentValidation','finishedUtc']);
 assert.equal(r.schemaVersion,1);assert.equal(r.classification,'self-reported-local-offline-verification');
 assert.equal(r.commit,record.verifiedCommit);
 const started=stamp(r.startedUtc),finished=stamp(r.finishedUtc);assert.ok(finished>started,'invalid run chronology');
 exact(r.host,['windowsBuild','logicalCpus','ramMiB']);
 assert.ok(int(r.host.windowsBuild,10240,99999)&&int(r.host.logicalCpus,2,512)&&int(r.host.ramMiB,2048,1048576),'invalid host resource summary');
 assert.equal(r.hostSecurityAttested,true);
 assert.equal(r.runtime,'verified-portable-'+manifest.nodeRuntime.version);
 assert.equal(r.dependencies,'locked-installed-temporarily');assert.equal(r.bundle,'verified');
 exact(r.regression,['checks','passed']);exact(r.regression.checks,['registry','regression','sandbox','rehearsal','localVerifier']);
 assert.equal(r.regression.passed,true);for(const v of Object.values(r.regression.checks))assert.equal(v,true);
 const d=r.dockerPreflight;exact(d,['linux','logicalCpus','memoryMiB','seccompReported','localEndpoint','hostSecurityVerified']);
 for(const k of ['linux','seccompReported','localEndpoint'])assert.equal(d[k],true);
 assert.equal(d.hostSecurityVerified,false);
 assert.ok(int(d.logicalCpus,laptop.cpu+1,r.host.logicalCpus)&&int(d.memoryMiB,2*laptop.memoryMiB,r.host.ramMiB),'invalid daemon resources');
 assert.equal(r.probeStatus,'passed');assert.equal(r.temporaryCleanup,'passed');assert.equal(r.status,'passed');
 assert.equal(r.modelCalls,0);assert.equal(r.liveExecution,'disabled');assert.equal(r.independentValidation,false);
 const p=r.probe;exact(p,['classification','image','config','evidence','elapsedMs','resourceSamples','peaks','cleanupVerified','modelCalls','liveExecution','hostIsolationVerified','imageCleanup']);
 assert.equal(p.classification,'benign-offline-docker-probe');
 exact(p.image,['image','sourceSha256','binarySha256']);
 assert.match(p.image.image,/^sha256:[a-f0-9]{64}$/);assert.equal(p.image.sourceSha256,manifest.sourceSha256);assert.equal(p.image.binarySha256,manifest.binarySha256);
 exact(p.config,['configurationMatched','configurationSha256','hostIsolationVerified']);
 assert.equal(p.config.configurationMatched,true);assert.ok(hash64(p.config.configurationSha256));assert.equal(p.config.hostIsolationVerified,false);
 exact(p.evidence,['artifactSha256','benignProbePassed','independentlyVerified']);
 assert.ok(hash64(p.evidence.artifactSha256));assert.equal(p.evidence.benignProbePassed,true);assert.equal(p.evidence.independentlyVerified,false);
 assert.ok(int(p.elapsedMs,1,laptop.timeoutMs+1000)&&p.elapsedMs<=finished-started,'probe duration outside report envelope');
 assert.ok(int(p.resourceSamples,1,Math.ceil((laptop.timeoutMs+1000)/150)+1),'invalid sample count');
 exact(p.peaks,['cpuPercent','memoryPercent','pids']);
 assert.ok(typeof p.peaks.cpuPercent==='number'&&Number.isFinite(p.peaks.cpuPercent)&&p.peaks.cpuPercent>=0&&p.peaks.cpuPercent<=100*d.logicalCpus);
 assert.ok(typeof p.peaks.memoryPercent==='number'&&Number.isFinite(p.peaks.memoryPercent)&&p.peaks.memoryPercent>=0&&p.peaks.memoryPercent<=100);
 assert.ok(int(p.peaks.pids,0,laptop.pids),'invalid process peak');assert.equal(p.cleanupVerified,true);
 assert.equal(p.modelCalls,0);assert.equal(p.liveExecution,'disabled');assert.equal(p.hostIsolationVerified,false);
 assert.equal(p.imageCleanup,'verified-or-preexisting');
 return {classification:record.classification,verifiedCommit:r.commit,submissionCommit:record.submissionCommit,reportIntegrity:'matched',reportedExecution:'passed',regressionChecks:5,probeElapsedMs:p.elapsedMs,resourceSamples:p.resourceSamples,independentValidation:false,hostIsolationVerified:false,modelCalls:0,liveEvaluationAuthorized:false,publicationAuthorized:false};
}
function verify({readFile=read}={}){
 const record=JSON.parse(readFile(reportDir+'evidence-record.json',65536));validateRecord(record);
 // Both submitted files and selected execution-critical source files are
 // protected against unnoticed edits. This is not a signature or a full tree attestation.
 const reports={};for(const [p,h] of Object.entries(record.reports)){const b=readFile(p,65536);assert.equal(digest(b),h,'report digest mismatch: '+p);reports[p]=b;}
 const migratedRuntimeInputs=[];
 for(const [p,h] of Object.entries(record.runtimeFiles)){const actual=digest(readFile(p));assert.equal(actual,expectedFileHash(p,h),'review required: execution input changed: '+p);if(actual!==h)migratedRuntimeInputs.push(p);}
 const manifest=JSON.parse(readFile('local-verification/manifest.json',65536));
 bundle(manifest,readFile('local-verification/probe-linux-amd64.gz'),readFile('evals/sandbox/probe.c'));
 return {...validateReport(JSON.parse(reports[reportPaths[0]]),record,manifest),migratedRuntimeInputs,currentCheckoutAttested:false};
}
if(require.main===module){try{assert.equal(process.argv.length,2,'no arguments supported');console.log(JSON.stringify(verify(),null,2));}catch(e){console.error('Local evidence validation failed. Review pinned evidence and runtime inputs.');process.exitCode=1;}}
module.exports={verify,validateRecord,validateReport,reportPaths,runtimePaths,digest};
