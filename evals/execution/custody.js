'use strict';
const {assert,crypto,sha,hash,exact}=require('../pilot/common');
const {validateManifest}=require('../pilot/custody');
// Salt stays with custodian. Domain-separated commitments avoid exposing the
// raw task, hidden verifier or oracle. No filesystem access or task printing.
const kinds=['family','task','verifier','oracle'];
function commitment(kind,bytes,salt){
 assert.ok(kinds.includes(kind)&&Buffer.isBuffer(bytes)&&bytes.length>0&&bytes.length<=4*1024*1024&&Buffer.isBuffer(salt)&&salt.length===32);
 return crypto.createHmac('sha256',salt).update('cosmic-private-v1:'+kind+':').update(bytes).digest('hex');
}
function match(kind,bytes,salt,expected){
 assert.ok(sha(expected));return crypto.timingSafeEqual(Buffer.from(commitment(kind,bytes,salt),'hex'),Buffer.from(expected,'hex'));
}
function verifyTask(m,taskId,parts,asOf){
 validateManifest(m,asOf);assert.equal(m.kind,'private-commitments');const task=m.tasks.find(t=>t.id===taskId);assert.ok(task);
 exact(parts,kinds);
 for(const k of kinds){exact(parts[k],['bytes','salt']);assert.ok(match(k,parts[k].bytes,parts[k].salt,task[k+'Commitment']),'commitment mismatch');}
 return {datasetSha256:hash(m),taskId,commitmentsMatched:true,accessControlVerified:false,independenceVerified:false};
}
module.exports={commitment,match,verifyTask};
