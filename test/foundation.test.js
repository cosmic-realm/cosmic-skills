'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {skills}=require('../registry/skills.json'),packs=require('../packs/packs.json'),record=require('../registry/foundation-migration.json');
const {expectedFileHash,expectedSkillHash,newSkills}=require('../governance/foundation-migration');
const {validate,loadCases}=require('../evals/lib/dataset');
const {inventory}=require('../governance/lifecycle');
const root=path.resolve(__dirname,'..'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
test('foundation has exactly 12 distinct technologies, six deliberate enhancements and full catalogue coverage',()=>{
 assert.equal(skills.length,284);assert.equal(Object.keys(packs).length,58);assert.equal(newSkills.length,12);assert.equal(new Set(newSkills).size,12);
 assert.deepEqual(packs['essential-technology-foundation'],newSkills);assert.equal(Object.keys(record.skillHashes).length,6);
 for(const name of newSkills){const s=skills.find(x=>x.name===name);assert.ok(s&&s.pack==='essential-technology-foundation'&&packs[s.domain].includes(name));}
 for(const [name,r] of Object.entries(record.skillHashes)){assert.notEqual(r.from,r.to);assert.equal(skills.find(s=>s.name===name).sha256,expectedSkillHash(name,r.to));assert.equal(expectedSkillHash(name,r.from),expectedSkillHash(name,r.to));assert.equal(expectedSkillHash(name,'0'.repeat(64)),'0'.repeat(64));}
});
test('every explicit migration is exact and unknown path/hash cannot bypass a baseline',()=>{
 assert.equal(record.baseCommit,'d229646f9f74ab2f0a0a87cf54e63abd0d59ee75');
 assert.ok(Object.keys(record.files).length>0);
 for(const [p,r] of Object.entries(record.files)){assert.match(r.from,/^[a-f0-9]{64}$/);assert.match(r.to,/^[a-f0-9]{64}$/);assert.notEqual(r.from,r.to);assert.equal(sha(fs.readFileSync(path.join(root,p))),expectedFileHash(p,r.to),p);assert.equal(expectedFileHash(p,r.from),expectedFileHash(p,r.to));assert.equal(expectedFileHash(p,'0'.repeat(64)),'0'.repeat(64));}
 assert.equal(expectedFileHash('../unknown','0'.repeat(64)),'0'.repeat(64));
});
test('new routing coverage is synthetic and review status remains unverified',()=>{
 const r=validate();assert.equal(r.cases,2148);assert.equal(r.reviewed,0);
 const cases=loadCases(),rows=inventory();for(const n of newSkills){assert.equal(cases.filter(c=>c.focus===n&&['positive','negative','ambiguous'].includes(c.kind)).length,7);assert.equal(rows.find(r=>r.skill===n).review.state,'unverified');}
});
