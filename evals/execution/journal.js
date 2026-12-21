'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {assert,hash,exact,root}=require('../pilot/common');
// Local operator-owned journal. Not a distributed ledger. A crash during a
// transaction leaves a lock or an invalid record; both require manual review.
function directory(dir){
 const real=fs.realpathSync(dir),temp=fs.realpathSync(os.tmpdir());
 assert.ok(real.startsWith(temp+path.sep)&&real!==temp&&!real.startsWith(root+path.sep),'journal must be in a private external temp directory');
 const stat=fs.lstatSync(dir);assert.ok(stat.isDirectory()&&!stat.isSymbolicLink());
 if(process.platform!=='win32')assert.equal(stat.mode&0o077,0,'journal must be owner-only');
 return real;
}
function syncDir(dir){if(process.platform!=='win32'){const fd=fs.openSync(dir,'r');try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}}}
function journal(dir,binding){
 dir=directory(dir);const lock=path.join(dir,'lock');
 function transaction(fn){
  fs.mkdirSync(lock,{mode:0o700});
  try{
   const files=fs.readdirSync(dir).filter(n=>n!=='lock').sort();
   assert.ok(files.length<=30000&&files.every((n,i)=>n===String(i).padStart(6,'0')+'.json'),'journal gap or unexpected file');
   let previous=binding;const events=[];
   for(const name of files){
    const file=path.join(dir,name),s=fs.lstatSync(file);assert.ok(s.isFile()&&!s.isSymbolicLink()&&s.nlink===1&&s.size<=16384,'invalid journal record');
    const rec=JSON.parse(fs.readFileSync(file,'utf8'));exact(rec,['previous','event','digest']);assert.equal(rec.previous,previous);assert.equal(rec.digest,hash([previous,rec.event]));previous=rec.digest;events.push(rec.event);
   }
   const {result,event}=fn(events);
   if(event){
    const rec={previous,event,digest:hash([previous,event])},bytes=JSON.stringify(rec);assert.ok(Buffer.byteLength(bytes)<=16384&&files.length<30000);
    const file=path.join(dir,String(files.length).padStart(6,'0')+'.json'),fd=fs.openSync(file,'wx',0o600);
    try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
    syncDir(dir);
   }
   return result;
  }finally{fs.rmdirSync(lock);}
 }
 return {transaction};
}
module.exports={journal};
