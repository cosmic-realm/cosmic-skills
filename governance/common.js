'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {safePath,stat,DIGEST}=require('../bin/integrity');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const DAY=86400000;
function date(value){
 assert.ok(typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value),'expected ISO calendar date');
 const time=Date.parse(value+'T00:00:00.000Z');
 assert.ok(Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===value,'invalid calendar date');
 return time;
}
const today=()=>new Date().toISOString().slice(0,10);
function addDays(value,days){return new Date(date(value)+days*DAY).toISOString().slice(0,10);}
function past(value,asOf){assert.ok(date(value)<=date(asOf),'future evidence date');}
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const objectDigest=value=>digest(JSON.stringify(value));
function exact(o,keys){
 assert.ok(o&&typeof o==='object'&&!Array.isArray(o),'expected object');
 assert.deepEqual(Object.keys(o).sort(),[...keys].sort(),'unexpected/missing fields');
}
const bounded=(s,max=500)=>typeof s==='string'&&s.trim()===s&&s.length>0&&s.length<=max&&!/[\x00-\x1f\x7f]/.test(s);
const handle=s=>typeof s==='string'&&/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/.test(s);
function https(s){
 assert.ok(bounded(s,2048),'invalid source URL');
 const u=new URL(s);
 const h=u.hostname.toLowerCase();
 const isPrivate=h.startsWith('[')||/^(?:127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(h)||/\.(?:local|internal)$/.test(h);
 assert.ok(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&h.includes('.')&&!isPrivate&&!/[\\]/.test(s),'source must be a public HTTPS reference');
 return s;
}
function readBytes(file,base=root,limit=4*1024*1024){
 assert.ok(typeof file==='string'&&!path.isAbsolute(file)&&file.split(/[\\/]/).every(p=>p&&p!=='.'&&p!=='..'),'unsafe relative path');
 const target=safePath(base,path.resolve(base,file)),s=stat(target);
 assert.ok(s?.isFile()&&s.size<=limit,'invalid or oversized repository file: '+file);
 return fs.readFileSync(target);
}
const read=(file,base=root)=>JSON.parse(readBytes(file,base).toString('utf8'));
module.exports={root,DAY,date,today,addDays,past,digest,objectDigest,exact,bounded,handle,https,readBytes,read,DIGEST};
