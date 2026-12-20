'use strict';
const { parseDocument, isMap, isScalar } = require('yaml');

// Only scalar metadata is accepted for required fields; no aliases or custom tags.
function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error('missing or malformed YAML frontmatter delimiters');
  const doc = parseDocument(match[1], { version: '1.2', schema: 'core', strict: true, uniqueKeys: true });
  if (doc.errors.length || doc.warnings.length)
    throw new Error([...doc.errors, ...doc.warnings].map(e => e.message).join('; '));
  if (!isMap(doc.contents)) throw new Error('frontmatter must be a mapping');
  for (const field of ['name', 'description']) {
    const node = doc.get(field, true);
    if (!isScalar(node) || typeof node.value !== 'string') throw new Error(field + ' must be a YAML string');
  }
  return { name: doc.get('name'), description: doc.get('description') };
}
module.exports = { parseFrontmatter };
