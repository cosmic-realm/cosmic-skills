'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { stat, safePath, fingerprint, DIGEST, SLUG } = require('./integrity');
const MANIFEST = '.backend-engineering-agent-skills.json';
const TX = '.cosmic-skills-transaction';
const FP = /^(?:dir|file):[a-f0-9]{64}$/;
function parseManifest(raw) {
  if (raw === null) return {};
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data) ||
      !data.skills || typeof data.skills !== 'object' || Array.isArray(data.skills) ||
      Object.keys(data).some(k => k !== 'skills')) throw new Error('invalid manifest structure');
  for (const [name, digest] of Object.entries(data.skills)) {
    if (!SLUG.test(name) || name.length > 64 || typeof digest !== 'string' || !DIGEST.test(digest))
      throw new Error('invalid manifest entry: ' + name);
  }
  return data.skills;
}
function readRaw(dir) {
  const file = safePath(dir, path.join(dir, MANIFEST));
  const st = stat(file);
  if (!st) return null;
  if (!st.isFile()) throw new Error('manifest must be a regular file: ' + file);
  const raw = fs.readFileSync(file, 'utf8');
  parseManifest(raw);
  return raw;
}
function manifestText(skills) {
  return Object.keys(skills).length ? JSON.stringify({skills}, null, 2)+'\n' : null;
}
function txPath(dir) { return safePath(dir, path.join(dir, TX)); }
function assertIdle(dir) {
  if (stat(txPath(dir))) throw new Error('unfinished or active transaction in '+dir+'; stop other installers and use --recover');
}
function exclusiveWrite(file, content) {
  const fd = fs.openSync(file, 'wx', 0o600);
  try { fs.writeFileSync(fd, content); fs.fsyncSync(fd); } finally {fs.closeSync(fd);}
}
function writeJournal(tx, journal) {
  const tmp = safePath(tx, path.join(tx, 'journal.tmp'));
  if (stat(tmp)) throw new Error('unexpected transaction temporary file');
  exclusiveWrite(tmp, JSON.stringify(journal));
  fs.renameSync(tmp, safePath(tx, path.join(tx, 'journal.json')));
}
function validateJournal(journal) {
  if (!journal || journal.version !== 1 || !['pending','committed'].includes(journal.state) ||
      !Array.isArray(journal.ops)) throw new Error('invalid transaction journal');
  for (const key of ['before','after']) {
    if (journal[key] !== null && typeof journal[key] !== 'string') throw new Error('invalid journal manifest');
    parseManifest(journal[key]);
  }
  const seen = new Set();
  for (const op of journal.ops) {
    if (!op || typeof op.name !== 'string' || !SLUG.test(op.name) || op.name.length > 64 || seen.has(op.name) ||
        (op.old !== null && (typeof op.old !== 'string' || !FP.test(op.old))) ||
        (op.next !== null && (typeof op.next !== 'string' || !/^dir:[a-f0-9]{64}$/.test(op.next))) ||
        (op.old === null && op.next === null)) throw new Error('invalid transaction operation');
    seen.add(op.name);
  }
  return journal;
}
function readJournal(tx) {
  const file = safePath(tx, path.join(tx, 'journal.json'));
  if (!stat(file)?.isFile()) throw new Error('no valid journal; inspect transaction directory manually: '+tx);
  return validateJournal(JSON.parse(fs.readFileSync(file,'utf8')));
}
function paths(dir, tx, op) {
  return {
    target: safePath(dir, path.join(dir, op.name)),
    backup: safePath(tx, path.join(tx,'backup',op.name)),
    stage: safePath(tx, path.join(tx,'stage',op.name))
  };
}
function publishManifest(dir, tx, raw) {
  const dest = safePath(dir, path.join(dir, MANIFEST));
  readRaw(dir); // reject malformed or unsafe destination even on recovery
  if (raw === null) { if (stat(dest)) fs.unlinkSync(dest); return; }
  const tmp = safePath(tx, path.join(tx, 'manifest.tmp'));
  // An interrupted publication can leave a temp file; never write through it.
  if (stat(tmp)) {
    if (!stat(tmp).isFile()) throw new Error('invalid manifest temporary file');
    fs.unlinkSync(tmp);
  }
  exclusiveWrite(tmp, raw);
  fs.renameSync(tmp, dest);
}
function cleanup(tx) {
  // Keep journal until other transaction files have been removed.
  for (const name of fs.readdirSync(tx)) {
    if (name !== 'journal.json') fs.rmSync(safePath(tx,path.join(tx,name)),{recursive:true,force:true});
  }
  fs.unlinkSync(safePath(tx,path.join(tx,'journal.json')));
  fs.rmdirSync(tx);
}
function rollback(dir, tx, journal) {
  // Validate every state before touching any destination. Refuse to overwrite edits
  // that happened after the failed install.
  const raw = readRaw(dir);
  if (raw !== journal.before && raw !== journal.after) throw new Error('manifest changed during transaction; manual recovery required');
  const actions = [];
  for (const op of [...journal.ops].reverse()) {
    const p = paths(dir,tx,op), current = fingerprint(p.target), backup = fingerprint(p.backup);
    if (backup !== null) {
      if (backup !== op.old || (current !== null && current !== op.next))
        throw new Error('unexpected backup or target content: '+op.name);
      actions.push(() => {
        if (current !== null) fs.rmSync(p.target,{recursive:true});
        fs.renameSync(p.backup,p.target);
      });
    } else if (op.old === null) {
      if (current !== null && current !== op.next) throw new Error('target changed: '+op.name);
      if (current !== null) actions.push(() => fs.rmSync(p.target,{recursive:true}));
    } else if (current !== op.old) {
      throw new Error('original target unavailable: '+op.name);
    }
  }
  for (const action of actions) action();
  if (raw !== journal.before) publishManifest(dir, tx, journal.before);
}
function recover(dir) {
  const tx = txPath(dir);
  if (!stat(tx)) return false;
  if (!stat(tx).isDirectory()) throw new Error('invalid transaction directory: '+tx);
  if (fs.readdirSync(tx).length === 0) { fs.rmdirSync(tx); return true; }
  const journal = readJournal(tx);
  if (journal.state === 'pending') rollback(dir,tx,journal);
  cleanup(tx);
  return true;
}
function applyTransaction(dir, before, after, ops) {
  if (!ops.length && before === after) return;
  const tx = txPath(dir);
  fs.mkdirSync(tx, {mode:0o700}); // exclusive per-directory lock
  const journal = validateJournal({version:1,state:'pending',before,after,
    ops:ops.map(({name,old,next})=>({name,old,next}))});
  let journalWritten = false;
  let committed = false;
  try {
    if (readRaw(dir) !== before) throw new Error('manifest changed since preflight');
    for (const op of ops) if (fingerprint(paths(dir,tx,op).target) !== op.old)
      throw new Error('target changed since preflight: '+op.name);
    writeJournal(tx,journal);
    journalWritten = true;
    fs.mkdirSync(path.join(tx,'stage'));
    fs.mkdirSync(path.join(tx,'backup'));
    // Stage and verify every selected replacement before moving any target.
    for (const op of ops) {
      if (op.next === null) continue;
      const {stage} = paths(dir,tx,op);
      fs.cpSync(op.source,stage,{recursive:true,errorOnExist:true,force:false});
      if (fingerprint(stage) !== op.next) throw new Error('staged checksum mismatch for '+op.name);
    }
    for (const op of ops) {
      const {target,backup,stage} = paths(dir,tx,op);
      if (fingerprint(target) !== op.old) throw new Error('target changed during installation: '+op.name);
      if (op.old !== null) fs.renameSync(target,backup);
      if (op.next !== null) fs.renameSync(stage,target);
    }
    if (before !== after) publishManifest(dir,tx,after);
    writeJournal(tx,{...journal,state:'committed'});
    committed = true;
    cleanup(tx);
  } catch (error) {
    try {
      if (committed) throw new Error('commit completed; cleanup required');
      if (journalWritten) { rollback(dir,tx,journal); cleanup(tx); }
      else fs.rmSync(tx,{recursive:true,force:true});
    } catch (recoveryError) {
      throw new Error(error.message+'; recovery incomplete: '+recoveryError.message+'; stop other installers and use --recover');
    }
    throw error;
  }
}
module.exports = {MANIFEST,TX,parseManifest,readRaw,manifestText,assertIdle,recover,applyTransaction};
