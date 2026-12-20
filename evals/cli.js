#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),{parseArgs}=require('node:util');
const {loadCases,readJsonl,validate}=require('./lib/dataset');
const {diagnose,report}=require('./runners/offline');
const {normalize,capabilities}=require('./adapters');
const {plan}=require('./runners/live');
const {scoreOutcome}=require('./scorers/outcomes');
const {compare}=require('./scorers/regressions');
const json=file=>JSON.parse(fs.readFileSync(file,'utf8'));
try{
 const [command,...args]=process.argv.slice(2);
 const opts=parseArgs({args,options:{agent:{type:'string'},prompt:{type:'string'},trace:{type:'string'},case:{type:'string'},trial:{type:'string',default:'1'},'complete-coverage':{type:'boolean'},observations:{type:'string'},'run-metadata':{type:'string'},baseline:{type:'string'},candidate:{type:'string'},spec:{type:'string'},workspace:{type:'string'},limit:{type:'string',default:'100'},trials:{type:'string',default:'3'},profiles:{type:'string',default:'complete'},'max-sessions':{type:'string',default:'300'},'timeout-ms':{type:'string',default:'120000'},'max-tokens':{type:'string',default:'16000'},split:{type:'string',default:'held-out'}}}).values;
 let out;
 if(command==='validate')out=validate();
 else if(command==='capabilities')out=capabilities(opts.agent);
 else if(command==='diagnose')out=diagnose();
 else if(command==='inspect')out=require('./lib/catalog').inspectIntent(opts.prompt);
 else if(command==='conflicts')out=require('./lib/catalog').conflicts(require('../registry/routing.json'));
 else if(command==='fingerprint')out={datasetSha256:require('node:crypto').createHash('sha256').update(JSON.stringify(loadCases())).digest('hex')};
 else if(command==='normalize'){
  if(!loadCases().some(c=>c.id===opts.case)||!Number.isInteger(+opts.trial)||+opts.trial<1)throw Error('known case and positive integer trial required');
  out=normalize(opts.agent,readJsonl(opts.trace),{caseId:opts.case,trial:+opts.trial,completeCoverage:opts['complete-coverage']===true});
 }else if(command==='score'){
  const cases=loadCases(), scored=report(cases,readJsonl(opts.observations));
  if(opts['run-metadata']){const run=json(opts['run-metadata']); const digest=require('node:crypto').createHash('sha256').update(JSON.stringify(cases)).digest('hex');
   if(run.datasetSha256!==digest||!['agent','agentVersion','model','profile','fixtureSha256','settingsSha256','repositoryCommit'].every(k=>typeof run[k]==='string'&&run[k].length)||!Number.isInteger(run.trials)||run.trials<1||scored.rows.some(r=>r.trial>run.trials))throw Error('invalid run metadata or dataset fingerprint');
   out={run,report:scored};
  }else out=scored;
 }
 else if(command==='compare')out=compare(json(opts.baseline),json(opts.candidate));
 else if(command==='outcome')out=scoreOutcome(json(opts.spec),opts.workspace);
 else if(command==='plan')out=plan(loadCases(),{agent:opts.agent,limit:+opts.limit,trials:+opts.trials,profiles:opts.profiles.split(','),maxSessions:+opts['max-sessions'],timeoutMs:+opts['timeout-ms'],maxTokensPerSession:+opts['max-tokens'],split:opts.split});
 else throw Error('commands: validate, capabilities, diagnose, inspect, conflicts, fingerprint, normalize, score, compare, outcome, plan (plan only; no live execution)');
 console.log(JSON.stringify(out,null,2));
}catch(e){console.error('Evaluation error: '+e.message);process.exitCode=1;}
