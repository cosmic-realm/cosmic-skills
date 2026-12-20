#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),{parseArgs}=require('node:util');
const {ROOT,buildRegistry,validateRegistry,serializeRegistry}=require('./measurement');
const {audit}=require('./audit');
const {plan}=require('./planner');
const {validateImportedCounts,usage}=require('./token-measurement');
const {validateProfiles}=require('../bin/profiles');
const {safePath,stat}=require('../bin/integrity');
const asNumber=(x)=>x===undefined?undefined:Number(x);
function readOperatorFile(file){
 if(!file)throw Error('--file required');
 const st=fs.lstatSync(file);
 if(!st.isFile()||st.size>4*1024*1024)throw Error('input must be a regular JSON file of at most 4 MiB');
 return JSON.parse(fs.readFileSync(file,'utf8'));
}
function main(){
 const [command,...args]=process.argv.slice(2);
 const opts=parseArgs({args,options:{agent:{type:'string'},task:{type:'string'},profile:{type:'string'},limit:{type:'string'},include:{type:'string'},'context-window':{type:'string'},system:{type:'string'},history:{type:'string'},repository:{type:'string'},tools:{type:'string'},output:{type:'string'},reasoning:{type:'string'},'path-overhead':{type:'string'},'metadata-mode':{type:'string'},file:{type:'string'}}}).values;
 const allowed={
  audit:[],validate:[],regenerate:[],plan:['agent','task','profile','limit','include','context-window','system','history','repository','tools','output','reasoning','path-overhead','metadata-mode'],benchmark:['limit','profile'],'import-counts':['file'],'import-usage':['file']
 };
 if(!Object.hasOwn(allowed,command))throw Error('commands: audit, validate, regenerate, plan, benchmark, import-counts, import-usage');
 if(Object.keys(opts).some(k=>!allowed[command].includes(k)))throw Error('unsupported option for '+command);
 if(command==='regenerate'){const value=buildRegistry();const file=safePath(ROOT,path.join(ROOT,'registry/context.json'));if(stat(file)&&!stat(file).isFile())throw Error('context registry must be a regular file');fs.writeFileSync(file,serializeRegistry(value));return console.log(JSON.stringify({regenerated:value.skills.length,canonicalChanges:0}));}
 const data=validateRegistry(require('../registry/context.json'));validateProfiles();
 let result;
 if(command==='audit')result=audit(data);
 if(command==='validate')result={status:'passed',skills:data.skills.length,method:data.method};
 if(command==='plan')result=plan(data,{agent:opts.agent,task:opts.task,profile:opts.profile,limit:asNumber(opts.limit),include:opts.include?.split(',').map(x=>x.trim()),contextWindow:asNumber(opts['context-window']),system:asNumber(opts.system),history:asNumber(opts.history),repository:asNumber(opts.repository),tools:asNumber(opts.tools),output:asNumber(opts.output),reasoning:asNumber(opts.reasoning),pathOverhead:asNumber(opts['path-overhead']),metadataMode:opts['metadata-mode']});
 if(command==='benchmark'){
  result=require('../evals/context/benchmark').benchmark(data,{profile:opts.profile,limit:asNumber(opts.limit)});
  if(result.profile==='complete'&&result.limit===10){
   const baseline=require('../evals/context/baseline.json');
   const fingerprint=require('../evals/context/baseline-dataset.json');
   const cases=require('../evals/lib/dataset').loadCases();
   if(fingerprint.cases!==cases.length||fingerprint.sha256!==require('./measurement').digest(JSON.stringify(cases)))throw Error('context baseline dataset fingerprint changed');
   if(!require('node:util').isDeepStrictEqual(result,baseline))throw Error('offline context benchmark changed; review candidate coverage and metadata before updating baseline');
  }
 }
 if(command==='import-counts')result=validateImportedCounts(readOperatorFile(opts.file),data);
 if(command==='import-usage')result=usage(readOperatorFile(opts.file));
 console.log(JSON.stringify(result,null,2));
}
try{main();}catch(e){console.error('Context error: '+e.message);process.exitCode=1;}
