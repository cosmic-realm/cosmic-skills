const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'registry','skills.json'), 'utf8'));
const routing = JSON.parse(fs.readFileSync(path.join(root, 'evals', 'routing-cases.json'), 'utf8'));

test('every catalogued skill has activation, exclusion, measurable criteria, and a bounded context footprint', () => {
  for (const skill of catalog.skills) {
    const file = path.join(root, skill.path, 'SKILL.md');
    const content = fs.readFileSync(file, 'utf8');
    const frontmatter = (content.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
    const description = (frontmatter.match(/^description:\s*(.+)$/m) || [])[1] || '';
    assert.match(description, /Use (?:when|for|before|during|after) .*Do not use when/i, `${skill.name}: routing description`);
    for (const heading of ['## Activation','## When not to use','## Workflow','## Success criteria (measurable)','## Guardrails','## Context budget','## References']) {
      assert.ok(content.includes(heading), `${skill.name}: missing ${heading}`);
    }
    assert.match(content, /Positive example:/i, `${skill.name}: positive example`);
    assert.ok((content.match(/^-\s+(?:Do not activate|Route )/gmi) || []).length >= 2, `${skill.name}: negative examples`);
    assert.ok((content.match(/^- \[ \] /gm) || []).length >= 3, `${skill.name}: measurable success criteria`);
    assert.ok(Math.ceil(content.trim().split(/\s+/).length * 1.35) <= 1200, `${skill.name}: context budget`);
  }
});

test('routing evaluation fixtures cover every skill with positive and negative prompts', () => {
  const byName = new Map(routing.cases.map(entry => [entry.skill, entry]));
  assert.equal(byName.size, catalog.skills.length, 'fixture count must match skill catalog');
  for (const skill of catalog.skills) {
    const entry = byName.get(skill.name);
    assert.ok(entry, `${skill.name}: missing routing fixture`);
    assert.ok(entry.positive.length >= 1, `${skill.name}: add positive prompt`);
    assert.ok(entry.negative.length >= 2, `${skill.name}: add at least two negative prompts`);
  }
});
