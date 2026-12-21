'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {verify,validateReport,validateRecord,reportPaths,runtimePaths}=require('./evidence');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p));
const record=()=>JSON.parse(read('reports/local-verification/evidence-record.json'));
const report=()=>JSON.parse(read(reportPaths[0]));
const manifest=JSON.parse(read('local-verification/manifest.json'));
test('submitted laptop report matches pinned historical evidence; release readiness unchanged',()=>{
 const r=verify();assert.equal(r.reportedExecution,'passed');assert.equal(r.reportIntegrity,'matched');assert.equal(r.independentValidation,false);assert.equal(r.hostIsolationVerified,false);assert.equal(r.liveEvaluationAuthorized,false);assert.equal(r.publicationAuthorized,false);
});
test('modified JSON, Markdown, or runtime input rejected',()=>{
 for(const p of [...reportPaths,...runtimePaths])assert.throws(()=>verify({readFile:f=>f===p?Buffer.concat([read(f),Buffer.from('tamper')]):read(f)}),/digest mismatch|execution input changed/);
});
test('schema, privacy, and prohibited trust/approval promotion rejected',()=>{
 for(const change of [
  r=>r.hostname='private',r=>r.host.path='private',r=>r.modelCalls=1,r=>r.liveExecution='enabled',r=>r.independentValidation=true,
  r=>r.dockerPreflight.hostSecurityVerified=true,r=>r.probe.hostIsolationVerified=true,r=>r.probe.config.hostIsolationVerified=true,r=>r.probe.evidence.independentlyVerified=true,
  r=>r.probe.modelCalls=1,r=>r.probe.liveExecution='enabled',r=>r.probe.evidence.rawLogs='private'
 ]){const r=report();change(r);assert.throws(()=>validateReport(r,record(),manifest));}
});
test('failed stages, weakened constraints, missing telemetry and mismatched checkout rejected',()=>{
 for(const change of [
  r=>r.status='failed-probe',r=>r.bundle='not-run',r=>r.dependencies='not-run',r=>r.regression.checks.sandbox=false,
  r=>r.probeStatus='failed-cleanup-unconfirmed',r=>r.temporaryCleanup='failed',r=>r.probe.cleanupVerified=false,r=>r.probe.config.configurationMatched=false,
  r=>r.probe.evidence.benignProbePassed=false,r=>r.probe.image.binarySha256='0'.repeat(64),r=>r.probe.image.sourceSha256='0'.repeat(64),
  r=>r.probe.elapsedMs=121001,r=>r.probe.resourceSamples=0,r=>r.probe.peaks.pids=65,r=>r.probe.peaks.memoryPercent=101,r=>r.dockerPreflight.memoryMiB=1024,
  r=>r.dockerPreflight.localEndpoint=false,r=>r.hostSecurityAttested=false,r=>r.commit='0'.repeat(40),r=>r.finishedUtc=r.startedUtc,r=>r.startedUtc='2026-02-31T00:00:00.0000000Z'
 ]){const r=report();change(r);assert.throws(()=>validateReport(r,record(),manifest));}
});
test('ledger cannot redirect paths or authorize live evaluation or publication',()=>{
 for(const change of [
  r=>r.reports['../secret']='0'.repeat(64),r=>delete r.reports[reportPaths[1]],r=>r.runtimeFiles['arbitrary']='0'.repeat(64),
  r=>r.reports[reportPaths[0]]='bad',r=>r.independentValidation=true,r=>r.liveEvaluationAuthorized=true,r=>r.publicationAuthorized=true,r=>r.hostIsolationVerified=true
 ]){const r=record();change(r);assert.throws(()=>validateRecord(r));}
});
