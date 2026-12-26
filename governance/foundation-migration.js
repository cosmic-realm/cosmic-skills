'use strict';
// Narrow, reviewed catalog migration. Historical snapshots stay immutable.
// A path/hash not explicitly listed continues to require its original digest.
const record=require('../registry/foundation-migration.json');
const optimization=require('../registry/optimization-migration.json');
const audit=require('../registry/audit-hardening-migration.json');
const ci=require('../registry/ci-test-runner-migration.json');
function apply(entries,key,hash){const x=Object.hasOwn(entries,key)?entries[key]:null;return x&&x.from===hash?x.to:hash;}
function expectedFileHash(file,hash){return apply(ci.files,file,apply(audit.files,file,apply(optimization.files,file,apply(record.files,file,hash))));}
function expectedSkillHash(name,hash){return apply(audit.skillHashes||{},name,apply(optimization.skillHashes,name,apply(record.skillHashes,name,hash)));}
module.exports={expectedFileHash,expectedSkillHash,newSkills:Object.freeze(record.newSkills.slice()),additionalPackageFiles:Object.freeze([...record.additionalPackageFiles,...optimization.additionalPackageFiles])};
