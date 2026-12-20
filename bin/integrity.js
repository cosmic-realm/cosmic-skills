'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const DIGEST = /^[a-f0-9]{64}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const stat = p => fs.lstatSync(p, { throwIfNoEntry: false });
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function safePath(root, target) {
  const rel = path.relative(root, target);
  if (rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel))
    throw new Error('path outside installation boundary: ' + target);
  let current = root;
  const parts = rel ? rel.split(path.sep) : [];
  for (const part of ['', ...parts]) {
    if (part) current = path.join(current, part);
    const st = stat(current);
    if (st?.isSymbolicLink()) throw new Error('symlink not allowed: ' + current);
    if (st && current !== target && !st.isDirectory()) throw new Error('not a directory: ' + current);
  }
  return target;
}
function hashDir(dir) {
  if (!stat(dir)?.isDirectory()) throw new Error('not a regular directory: ' + dir);
  const files = [];
  function walk(folder) {
    for (const name of fs.readdirSync(folder)) {
      const p = path.join(folder, name), st = stat(p);
      if (st?.isDirectory()) walk(p);
      else if (st?.isFile()) files.push(path.relative(dir,p).split(path.sep).join('/'));
      else throw new Error('symlink or special file not allowed: ' + p);
    }
  }
  walk(dir);
  const h = crypto.createHash('sha256');
  for (const f of files.sort()) {
    h.update(f+'\0');
    h.update(Buffer.from(sha(fs.readFileSync(path.join(dir,f))), 'hex'));
  }
  return h.digest('hex');
}
function fingerprint(p) {
  const st = stat(p);
  if (!st) return null;
  if (st.isDirectory()) return 'dir:' + hashDir(p);
  if (st.isFile()) return 'file:' + sha(fs.readFileSync(p));
  throw new Error('symlink or special file not allowed: ' + p);
}
function validateCatalog(catalog) {
  const seen = new Set();
  for (const s of catalog) {
    if (typeof s.name !== 'string' || !SLUG.test(s.name) || s.name.length > 64 || typeof s.domain !== 'string' || !SLUG.test(s.domain) ||
        s.path !== `skills/${s.domain}/${s.name}` || typeof s.sha256 !== 'string' || !DIGEST.test(s.sha256) || seen.has(s.name))
      throw new Error('invalid or duplicate registry entry: ' + s.name);
    seen.add(s.name);
  }
}
function verifySource(root, s) {
  const source = safePath(root, path.join(root, s.path));
  if (!stat(path.join(source, 'SKILL.md'))?.isFile() || hashDir(source) !== s.sha256)
    throw new Error('source checksum mismatch for ' + s.name);
  return source;
}
module.exports = { DIGEST, SLUG, stat, safePath, hashDir, fingerprint, validateCatalog, verifySource };
