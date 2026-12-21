'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const {spawnSync}=require('node:child_process');
const {assert}=require('../pilot/common');
const {imagePattern,verifyImage}=require('./contract');
const {cleanEnv}=require('./transport');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const source=()=>fs.readFileSync(path.join(__dirname,'probe.c'));
function tar(binary){
 assert.ok(Buffer.isBuffer(binary)&&binary.length>0&&binary.length<=4*1024*1024);
 const h=Buffer.alloc(512),put=(s,at)=>h.write(s,at,'ascii'),oct=(n,width)=>n.toString(8).padStart(width-1,'0')+'\0';
 put('cosmic-probe',0);put(oct(0o755,8),100);put(oct(0,8),108);put(oct(0,8),116);put(oct(binary.length,12),124);put(oct(0,12),136);
 h.fill(32,148,156);put('0',156);put('ustar\0',257);put('00',263);put(h.reduce((a,b)=>a+b,0).toString(8).padStart(6,'0')+'\0 ',148);
 return Buffer.concat([h,binary,Buffer.alloc((512-binary.length%512)%512+1024)]);
}
function build(t){
 assert.equal(process.platform,'linux','trusted Linux static compiler required');assert.equal(process.arch,'x64');
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-probe-build-'));
 try{
  const src=source(),c=path.join(d,'probe.c'),bin=path.join(d,'cosmic-probe');fs.writeFileSync(c,src,{flag:'wx'});
  const r=spawnSync('cc',['-std=c11','-Wall','-Wextra','-Werror','-O2','-static',c,'-o',bin],{env:cleanEnv(),shell:false,timeout:60000,maxBuffer:65536});assert.ok(!r.error&&r.status===0,'static probe compile failed');
  const binary=fs.readFileSync(bin),sourceSha256=digest(src),binarySha256=digest(binary);
  // Import a fixed single-file tar, no buildx, base pull, registry or network.
  const sha=t.call(['image','import','--platform=linux/amd64','--change','USER 65534:65534','--change','ENTRYPOINT ["/cosmic-probe"]','--change','LABEL org.cosmic-skills.probe-kind=benign-offline-probe-v1','--change','LABEL org.cosmic-skills.probe-source='+sourceSha256,'--change','LABEL org.cosmic-skills.probe-binary='+binarySha256,'-'],{input:tar(binary),timeoutMs:60000}).toString().trim();
  assert.match(sha,imagePattern);return {image:sha,sourceSha256,binarySha256};
 }finally{fs.rmSync(d,{recursive:true,force:true});}
}
function inspectImage(t,id){
 const rows=JSON.parse(t.call(['image','inspect',id]).toString());assert.ok(Array.isArray(rows)&&rows.length===1);const i=rows[0];const checked=verifyImage(i,id);
 assert.equal(i.Architecture,'amd64');assert.equal(checked.sourceSha256,digest(source()));assert.match(i.Config.Labels['org.cosmic-skills.probe-binary'],/^[a-f0-9]{64}$/);
 return {...checked,binarySha256:i.Config.Labels['org.cosmic-skills.probe-binary']};
}
module.exports={build,inspectImage,tar,digest,source};
