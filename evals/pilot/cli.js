#!/usr/bin/env node
'use strict';
const {parseArgs}=require('node:util');
const {assert,today,date,localInput}=require('./common');
const {validateSlots,validateManifest}=require('./custody');
const {assessReviews,custodyReceipt}=require('./evidence');
const {plan}=require('./planning');
const {analyze}=require('./statistics');
const {syntheticDataset,options,rehearse}=require('./rehearsal');
const {preserve,validatePolicy,readiness,dossier}=require('./readiness');
function main(argv){
 const [cmd,...rest]=argv;const o=parseArgs({args:rest,options:{'as-of':{type:'string'},input:{type:'string'}}}).values,asOf=o['as-of']||today();date(asOf);
 const input=()=>{assert.ok(o.input,'private input required');return localInput(o.input);};
 const noInput=()=>assert.equal(o.input,undefined,'unexpected input');
 switch(cmd){
 case 'validate':{noInput();const p=preserve(),policy=validatePolicy(),slots=validateSlots(),r=rehearse(asOf);return {status:'passed',baseline:p,policy,privateBenchmark:slots,syntheticSessions:r.sessions,modelCalls:0,publication:'disabled'};}
 case 'plan':{if(o.input){const x=input();return plan(x.manifest,x.options,asOf);}return plan(syntheticDataset(asOf),options(),asOf);}
 case 'rehearse':noInput();{const r=rehearse(asOf);return {simulation:r.simulation,modelCalls:r.modelCalls,privateTasksCreated:r.privateTasksCreated,sessions:r.sessions,ledger:r.ledger,classification:r.analysis.classification,scorecards:r.analysis.scorecards.length,independentlyVerified:false};}
 case 'review':{const x=input();return {reviews:assessReviews(x.manifest,x.records,x.trust,asOf),custody:x.custody?custodyReceipt(x.manifest,x.custody,x.trust,asOf):null};}
 case 'analyze':{const x=input();return analyze(x.plan,x.manifest,x.observations);}
 case 'report':noInput();return {asOf,readiness:readiness(asOf),rehearsal:rehearse(asOf),privateEvidenceImported:false};
 case 'release-readiness':if(o.input){const x=input();return {readiness:readiness(asOf),dossier:dossier(x.dossier,x.trust,x.records)};}return readiness(asOf);
 default:throw Error('pilot commands: validate, plan, rehearse, review, analyze, report, release-readiness; live execution and publication disabled');
 }
}
if(require.main===module){try{console.log(JSON.stringify(main(process.argv.slice(2)),null,2));}catch(e){console.error('Pilot error: '+e.message);process.exitCode=1;}}
module.exports={main};
