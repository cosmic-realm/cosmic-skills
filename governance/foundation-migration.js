'use strict';
// Narrow, reviewed catalog migration. Historical snapshots stay immutable.
// A path/hash not explicitly listed continues to require its original digest.
const record=require('../registry/foundation-migration.json');
function expectedFileHash(file,hash){const x=Object.hasOwn(record.files,file)?record.files[file]:null;return x&&x.from===hash?x.to:hash;}
function expectedSkillHash(name,hash){const x=Object.hasOwn(record.skillHashes,name)?record.skillHashes[name]:null;return x&&x.from===hash?x.to:hash;}
module.exports={expectedFileHash,expectedSkillHash,newSkills:Object.freeze(record.newSkills.slice()),additionalPackageFiles:Object.freeze(record.additionalPackageFiles.slice())};
