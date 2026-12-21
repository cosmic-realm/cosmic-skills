#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),{parseArgs}=require('node:util');
const {root,read,today,date}=require('./common');
const {inventory}=require('./lifecycle');
const {reviewQueue}=require('./evaluation');
const {validatePolicy,compatibility,baseline,dependencies}=require('./maintenance');
const {validate:qualityValidate}=require('../evals/quality/core');
function summarize(rows,key){
 const counts=Object.create(null);
 for(const row of rows){const v=key(row);counts[v]=(counts[v]||0)+1;}
 return counts;
}
function collect(asOf=today(),records=[]){
 date(asOf);
 const p=read('registry/maintenance-policy.json');validatePolicy(p,asOf);
 const skills=inventory({asOf}),compat=compatibility(p,read('registry/agents.json'),asOf);
 const preserved=baseline(),deps=dependencies(root,p),quality=qualityValidate(),reviews=reviewQueue({asOf,records});
 assert.equal(skills.length,272);assert.equal(compat.agents.length,6);
 return {asOf,skills,compat,preserved,deps,quality,reviews};
}
function report(data){
 const {asOf,skills,compat,preserved,deps,quality,reviews}=data;
 return {asOf,status:'advisory-offline',networkUsed:false,
  inventory:{skills:skills.length,packs:deps.releaseCounts.packs,agents:compat.agents.length,profiles:deps.releaseCounts.profiles,preservation:preserved},
  lifecycle:{risk:summarize(skills,r=>r.risk),status:summarize(skills,r=>r.status),unassigned:skills.filter(r=>r.owner===null).length,
   reviews:summarize(skills,r=>r.review.state),sourceReviews:summarize(skills,r=>r.sourceReview.state),referenceLinks:skills.reduce((n,r)=>n+r.references,0)},
  evaluation:{fixtures:quality.fixtures,routingCases:quality.routing.cases,publicHeldOut:quality.routing.heldOut,reviewQueue:reviews.length,states:summarize(reviews,r=>r.state),independentlyVerified:0,liveRuns:0,blindSet:'not-created'},
  compatibility:compat,dependencies:deps,repositoryProtection:'not-queried-offline',securityAdvisories:'not-queried-offline'};
}
function readiness(data){
 const r=report(data);
 const blockers=['publication-approval-required','independent-quality-and-native-activation-evidence-not-verified','independent-security-review-not-verified','provenance-signature-not-verified','repository-settings-not-verified-offline'];
 if(data.skills.some(s=>s.review.state!=='operator-attested'||s.sourceReview.state!=='operator-attested'))blockers.push('skill-review-or-source-evidence-incomplete');
 if(data.compat.sourceState==='overdue'||data.compat.runtimes.some(x=>x.status==='eol')||data.compat.agents.some(x=>x.knowledgeState==='overdue'))blockers.push('compatibility-review-required');
 if(data.deps.pendingReviews.length)blockers.push('dependency-review-pending');
 return {asOf:data.asOf,version:data.deps.version,localIntegrity:'validated',releaseEvidence:'run release:build and release:verify separately',publication:'disabled',readyToPublish:false,blockers,counts:r.inventory};
}
function main(argv){
 const [cmd,...args]=argv;
 const opts=parseArgs({args,options:{'as-of':{type:'string'},'reviews':{type:'string'}}}).values;
 const asOf=opts['as-of']||today();date(asOf);
 // Review input is a bounded file under gitignored local-runs only; never write it or include raw evidence in reports.
 let records=[];
 if(opts.reviews){assert.match(opts.reviews,/^evals\/local-runs\/[a-zA-Z0-9_-]+\.json$/,'reviews must be a private local-runs JSON file');records=read(opts.reviews);}
 const d=collect(asOf,records);
 switch(cmd){
  case 'validate':return {status:'passed',asOf,skills:d.skills.length,baseline:d.preserved,counts:d.deps.releaseCounts,fixtures:d.quality.fixtures,reviewSubjects:d.reviews.length,ci:d.deps.workflow,publication:'disabled',liveRuns:0};
  case 'audit':return {asOf,skills:d.skills,unknownSourcesAreNotVerified:true};
  case 'review-queue':return {asOf,skillReviews:d.skills.filter(s=>s.review.state!=='operator-attested'||s.sourceReview.state!=='operator-attested').sort((a,b)=>({critical:0,high:1,standard:2}[a.risk]-{critical:0,high:1,standard:2}[b.risk]||a.skill.localeCompare(b.skill))),evaluation:d.reviews};
  case 'compatibility':return d.compat;
  case 'report':return report(d);
  case 'release-readiness':return readiness(d);
  default:throw Error('governance commands: validate, audit, review-queue, compatibility, report, release-readiness');
 }
}
if(require.main===module){try{console.log(JSON.stringify(main(process.argv.slice(2)),null,2));}catch(e){console.error('Governance error: '+e.message);process.exitCode=1;}}
module.exports={collect,report,readiness,main};
