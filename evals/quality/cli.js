#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),{parseArgs}=require('node:util');
const core=require('./core'),review=require('./review'),experiment=require('./experiment');
function read(file){if(!file)throw Error('input file required');const st=fs.statSync(file);if(!st.isFile()||st.size>8*1024*1024)throw Error('invalid input size or type');return JSON.parse(fs.readFileSync(file,'utf8'));}
try{
 const [cmd,...args]=process.argv.slice(2);
 const o=parseArgs({args,options:{id:{type:'string'},kind:{type:'string'},input:{type:'string'},plan:{type:'string'},workspace:{type:'string'},artifact:{type:'string'}}}).values;
 let out;
 if(cmd==='validate')out=core.validate();
 else if(cmd==='inventory')out=core.inventory();
 else if(cmd==='audit')out=core.leakageAudit();
 else if(cmd==='task'){const f=core.fixture(o.id);out={id:f.id,prompt:f.prompt,input:f.input};}
 else if(cmd==='score')out=core.scoreFile(o.id,o.workspace,o.artifact);
 else if(cmd==='review')out=review.assessReview(o.kind,o.id,read(o.input));
 else if(cmd==='rubric')out=review.rubric(read(o.input));
 else if(cmd==='calibrate')out=review.calibrate(read(o.input));
 else if(cmd==='plan')out=experiment.plan(o.input?read(o.input):{});
 else if(cmd==='compare')out=experiment.compare(read(o.plan),read(o.input));
 else throw Error('quality commands: validate, inventory, audit, task, score, review, rubric, calibrate, plan, compare; no live execution');
 console.log(JSON.stringify(out,null,2));
}catch(e){console.error('Quality evaluation error: '+e.message);process.exitCode=1;}
