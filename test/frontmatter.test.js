'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {parseFrontmatter} = require('../scripts/frontmatter');
const {OLD,NEW} = require('./fixtures/approved-checksum-migrations');
const wrap = yaml => '---\n'+yaml+'\n---\n# Body\n';
test('strict YAML accepts quoted colon and folded descriptions',()=>{
  assert.deepEqual(parseFrontmatter(wrap('name: foo\ndescription: "Build: test"')),{name:'foo',description:'Build: test'});
  assert.equal(parseFrontmatter(wrap('name: foo\ndescription: >-\n  Build.\n  Test.')).description,'Build. Test.');
  const template=fs.readFileSync(path.join(__dirname,'../templates/SKILL.md'),'utf8');
  assert.equal(parseFrontmatter(template).name,'example-skill');
});
test('malformed YAML, duplicate keys, non-string fields and aliases are rejected',()=>{
  for (const raw of ['name: foo\ndescription: Build: test','name: foo\nname: bar\ndescription: okay',
    'name: 42\ndescription: okay','name: foo\ndescription: [a,b]','name: foo\ndescription: null',
    'name: &name foo\ndescription: *name','name: foo\ndescription: !custom foo','[foo, bar]'])
    assert.throws(()=>parseFrontmatter(wrap(raw)),raw);
  assert.throws(()=>parseFrontmatter('---\nname: foo\ndescription: okay\n---extra'));
});
test('approved legacy YAML repair changes only description quoting, not wording or body',()=>{
  const s=require('../registry/skills.json').skills.find(s=>s.name==='vibe-coding');
  const content=fs.readFileSync(path.join(__dirname,'..',s.path,'SKILL.md'),'utf8');
  const hash = str => crypto.createHash('sha256').update('SKILL.md\0').update(crypto.createHash('sha256').update(str).digest()).digest('hex');
  const metadata=parseFrontmatter(content);
  assert.equal(metadata.description,s.description);
  assert.equal(hash(content),require('../governance/foundation-migration').expectedSkillHash('vibe-coding',NEW));
  // Reconstruct the pre-optimization body to verify the exact historical YAML-only repair.
  const historical=content.replace(
    'Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.',
    'Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.'
  ).replace(
    '- Load on activation match; do not preload siblings.\n- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.\n- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.',
    '- Load this skill only after its activation conditions match; do not preload sibling skills.\n- Inspect only the files, tests, configuration, and version-specific references needed for this task.\n- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.\n- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.'
  );
  assert.equal(hash(historical),NEW);
  assert.equal(hash(historical.replace('description: "'+s.description+'"','description: '+s.description)),OLD);
});
