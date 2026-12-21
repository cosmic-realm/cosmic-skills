'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const DIGEST = /^[a-f0-9]{64}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const stat = p => fs.lstatSync(p, { throwIfNoEntry: false });
const portableName = name => typeof name==='string' && name.length>0 && !/[<>:"/\\|?*\x00-\x1f]/.test(name) && !/[. ]$/.test(name) &&
  !/^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(name);
const portableSlug = name => typeof name==='string' && SLUG.test(name) && name.length<=64 && portableName(name);
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function safePath(root, target) {
  const rel = path.relative(root, target);
  if (rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel))
    throw new Error('path outside installation boundary: ' + target);
  let current = root;
  const parts = rel ? rel.split(path.sep) : [];
  for (const part of ['', ...parts]) {
    if (part) {
      if(!portableName(part)) throw Error('nonportable path segment: '+part);
      // Refuse a differently-cased existing entry even on a case-sensitive host.
      // This avoids accidental replacement on case-insensitive filesystems.
      if(stat(current)?.isDirectory()) {
        const fold=part.normalize('NFC').toLowerCase();
        const conflicts=fs.readdirSync(current).filter(n=>n!==part&&n.normalize('NFC').toLowerCase()===fold);
        if(conflicts.length) throw Error('case or Unicode path collision: '+path.join(current,part));
      }
      current = path.join(current, part);
    }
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
    const entries=fs.readdirSync(folder), folded=new Set();
    for (const name of entries) {
      const key=name.normalize('NFC').toLowerCase();
      if(!portableName(name)||folded.has(key))throw Error('nonportable or colliding file name: '+path.join(folder,name));
      folded.add(key);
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
// Explicit file writes avoid recursive-copy edge cases with Unicode Windows
// destinations on Node 22. Never follow a link or overwrite a staging entry.
function copyTree(source,target) {
  const st=stat(source);
  if(!st?.isDirectory()) throw Error('not a regular directory: '+source);
  fs.mkdirSync(target);
  for(const name of fs.readdirSync(source)) {
    if(!portableName(name))throw Error('nonportable file name: '+name);
    const from=path.join(source,name),to=path.join(target,name),entry=stat(from);
    if(entry?.isDirectory())copyTree(from,to);
    else if(entry?.isFile())fs.writeFileSync(to,fs.readFileSync(from),{flag:'wx',mode:entry.mode&0o777});
    else throw Error('symlink or special file not allowed: '+from);
  }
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
    if (!portableSlug(s.name) || !portableSlug(s.domain) ||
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
module.exports = { DIGEST, SLUG, portableSlug, portableName, stat, safePath, hashDir, copyTree, fingerprint, validateCatalog, verifySource };
