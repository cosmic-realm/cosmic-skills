'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const {exact,bounded,handle,date,past,today,read,readBytes,root,DIGEST}=require('../../governance/common');
const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const sha=x=>typeof x==='string'&&DIGEST.test(x);
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(x);
function canonical(x){
 if(x===null||typeof x==='boolean'||typeof x==='string')return JSON.stringify(x);
 if(typeof x==='number'){assert.ok(Number.isFinite(x)&&!Object.is(x,-0),'invalid number');return JSON.stringify(x);}
 if(Array.isArray(x))return '['+x.map(canonical).join(',')+']';
 assert.ok(x&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype,'invalid JSON object');
 return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
}
const hash=x=>crypto.createHash('sha256').update(canonical(x)).digest('hex');
function timestamp(x){
 assert.ok(typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(x),'invalid timestamp');
 const t=Date.parse(x);assert.ok(Number.isFinite(t)&&new Date(t).toISOString()===x,'invalid timestamp');return t;
}
function localInput(file){
 assert.match(file,/^evals\/local-runs\/[a-zA-Z0-9_-]+\.json$/,'private input must be a local-runs JSON file');
 return read(file);
}
module.exports={assert,crypto,exact,bounded,handle,date,past,today,read,readBytes,root,integer,sha,id,canonical,hash,timestamp,localInput};
