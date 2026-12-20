#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { parseArgs } = require('node:util');
const { skills: CATALOG } = require('../registry/skills.json');
const ROOT = path.resolve(__dirname, '..');
const MANIFEST = '.backend-engineering-agent-skills.json';
const TOOLS = {
  claude: { project: ['.claude','skills'], global: ['.claude','skills'] },
  codex: { project: ['.agents','skills'], global: ['.agents','skills'] },
  gemini: { project: ['.agents','skills'], global: ['.agents','skills'] },
  antigravity: { project: ['.agents','skills'], global: ['.gemini','config','skills'] },
};
const PACK_MEMBERS = require('../packs/packs.json');
const PACKS = Object.keys(PACK_MEMBERS);
const HELP = `Cosmic Skills installer\n\nUsage: node bin/install.js [options]\n\n  --tool <list>    all, antigravity, codex, claude, gemini (default: all)\n  --pack <list>    comma-separated skill packs\n  --skill <list>   comma-separated skill names\n  --global         install into the user's home directory\n  --dir <path>     project directory (default: current directory)\n  --dry-run        preview without writing\n  --check-updates  preview changes to installed skills only\n  --update         refresh unchanged installed skills only\n  --force          replace skills that are not owned or were edited\n  --uninstall      remove unchanged skills installed by this tool\n  --list           list skills by pack\n  --help           show this help`;
function fail(message) { console.error(`Error: ${message}`); process.exit(1); }
function hashDir(dir) {
  const files=[];
  function walk(folder) {
    for (const e of fs.readdirSync(folder,{withFileTypes:true})) {
      const p=path.join(folder,e.name);
      if (e.isSymbolicLink()) throw new Error(`symlink not allowed: ${p}`);
      if (e.isDirectory()) walk(p); else if (e.isFile()) files.push(path.relative(dir,p).split(path.sep).join('/'));
    }
  }
  walk(dir);
  const h=crypto.createHash('sha256');
  for (const f of files.sort()) { h.update(f+'\0'); h.update(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,f))).digest()); }
  return h.digest('hex');
}
function pick(value, allowed, label) {
  const items=[...new Set(value.split(',').map(x=>x.trim()).filter(Boolean))];
  if (!items.length) fail(`--${label} cannot be empty`);
  const bad=items.filter(x=>!allowed.includes(x));
  if (bad.length) fail(`unknown ${label}: ${bad.join(', ')}. Allowed: ${allowed.join(', ')}`);
  return items;
}
function readManifest(dir) {
  const file=path.join(dir,MANIFEST);
  if (!fs.existsSync(file)) return {};
  try {
    const data=JSON.parse(fs.readFileSync(file,'utf8'));
    if (!data || typeof data.skills!=='object' || Array.isArray(data.skills)) throw new Error('invalid manifest');
    return Object.fromEntries(CATALOG.filter(s=>typeof data.skills[s.name]==='string').map(s=>[s.name,data.skills[s.name]]));
  } catch { fail(`cannot read ${file}; fix or remove the manifest before continuing`); }
}
function writeManifest(dir,skills) {
  const file=path.join(dir,MANIFEST);
  if (Object.keys(skills).length) fs.writeFileSync(file,JSON.stringify({skills},null,2)+'\n');
  else fs.rmSync(file,{force:true});
}
function stateOf(target, recorded) {
  const st=fs.lstatSync(target,{throwIfNoEntry:false});
  if (!st) return 'missing';
  if (!st.isDirectory() || !recorded) return 'foreign';
  try { return hashDir(target)===recorded ? 'ours' : 'edited'; } catch { return 'foreign'; }
}
function main() {
  let opts;
  try { opts=parseArgs({options:{tool:{type:'string',default:'all'},pack:{type:'string'},skill:{type:'string'},dir:{type:'string'},global:{type:'boolean'},'dry-run':{type:'boolean'},update:{type:'boolean'},'check-updates':{type:'boolean'},force:{type:'boolean'},uninstall:{type:'boolean'},list:{type:'boolean'},help:{type:'boolean'}}}).values; }
  catch(e) { fail(`${e.message}\n\n${HELP}`); }
  const updating = opts.update || opts['check-updates'];
  if (updating && (opts.force || opts.uninstall)) fail('updates cannot use --force or --uninstall');
  if (opts['check-updates']) opts['dry-run'] = true;
  if (opts.help) { console.log(HELP); return; }
  if (opts.list) { for (const p of PACKS) { console.log(`\n${p}`); for (const s of CATALOG.filter(x=>PACK_MEMBERS[p].includes(x.name))) console.log(`  ${s.name.padEnd(32)} ${s.description}`); } return; }
  if (opts.global && opts.dir) fail('use --global or --dir, not both');
  const selectedTools=opts.tool==='all' ? Object.keys(TOOLS) : pick(opts.tool,Object.keys(TOOLS),'tool');
  let chosen=CATALOG;
  if (opts.pack) { const packs=pick(opts.pack,PACKS,'pack'); chosen=chosen.filter(s=>packs.some(p => PACK_MEMBERS[p].includes(s.name))); }
  if (opts.skill) { const names=pick(opts.skill,chosen.map(s=>s.name),'skill'); chosen=chosen.filter(s=>names.includes(s.name)); }
  const base=opts.global ? os.homedir() : path.resolve(opts.dir || '.');
  if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) fail(`target directory does not exist: ${base}`);
  const targets=new Map();
  for (const t of selectedTools) { const dir=path.join(base,...TOOLS[t][opts.global?'global':'project']); targets.set(dir,[...(targets.get(dir)||[]),t]); }
  let skipped=0;
  for (const [dir,toolNames] of targets) {
    console.log(`\n${dir}  [${toolNames.join(', ')}]`);
    const manifest=readManifest(dir);
    for (const skill of chosen) {
      const target=path.join(dir,skill.name);
      const state=stateOf(target,manifest[skill.name]);
      if (updating) {
        if (state === 'missing') continue;
        if (state === 'ours' && manifest[skill.name] === skill.sha256) {
          console.log('  current  ' + skill.name);
          continue;
        }
        if (state === 'ours' && hashDir(path.join(ROOT,skill.path)) !== skill.sha256)
          fail('source checksum mismatch for ' + skill.name);
      }
      if (opts.uninstall) {
        if (state==='missing') { delete manifest[skill.name]; continue; }
        if (state!=='ours') { console.log(`  keep     ${skill.name} (${state}; not removing user-owned/edited files)`); skipped++; continue; }
        console.log(`  ${opts['dry-run']?'would remove':'remove   '} ${skill.name}`);
        if (!opts['dry-run']) { fs.rmSync(target,{recursive:true,force:true}); delete manifest[skill.name]; }
        continue;
      }
      if (state!=='missing' && state!=='ours' && !opts.force) { console.log(`  skip     ${skill.name} (${state}; use --force only after review)`); skipped++; continue; }
      const action=updating?'update':state==='missing'?'add':'replace';
      console.log(`  ${opts['dry-run']?'would '+action:action.padEnd(8)} ${skill.name}`);
      if (opts['dry-run']) continue;
      fs.mkdirSync(dir,{recursive:true});
      fs.rmSync(target,{recursive:true,force:true});
      fs.cpSync(path.join(ROOT,skill.path),target,{recursive:true,errorOnExist:true});
      manifest[skill.name]=hashDir(target);
    }
    if (!opts['dry-run']) writeManifest(dir,manifest);
  }
  if (skipped) console.log(`\n${skipped} skill folders were left untouched.`);
  if (!opts['dry-run']) console.log(opts.uninstall?'\nUninstall complete.':'\nInstall complete. Restart your coding agent if the skills do not appear.');
}
main();
