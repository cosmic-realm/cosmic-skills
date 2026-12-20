#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {stat,safePath,fingerprint,validateCatalog,verifySource}=require('./integrity');
const {parseManifest,readRaw,manifestText,assertIdle,recover,applyTransaction}=require('./transaction');
const { parseArgs } = require('node:util');
const { skills: CATALOG } = require('../registry/skills.json');
const ROOT = fs.realpathSync(path.resolve(__dirname, '..'));
const TOOLS = {
  claude: { project: ['.claude','skills'], global: ['.claude','skills'] },
  codex: { project: ['.agents','skills'], global: ['.agents','skills'] },
  gemini: { project: ['.agents','skills'], global: ['.agents','skills'] },
  antigravity: { project: ['.agents','skills'], global: ['.gemini','config','skills'] },
};
const PACK_MEMBERS = require('../packs/packs.json');
const PACKS = Object.keys(PACK_MEMBERS);
const HELP = `Cosmic Skills installer\n\nUsage: node bin/install.js [options]\n\n  --tool <list>    all, antigravity, codex, claude, gemini (default: all)\n  --pack <list>    comma-separated skill packs\n  --skill <list>   comma-separated skill names\n  --global         install into the user's home directory\n  --dir <path>     project directory (default: current directory)\n  --dry-run        preview without writing\n  --check-updates  preview changes to installed skills only\n  --update         refresh unchanged installed skills only\n  --force          replace skills that are not owned or were edited\n  --uninstall      remove unchanged skills installed by this tool\n  --recover        recover an interrupted transaction (stop other installers first)\n  --list           list skills by pack\n  --help           show this help`;
function fail(message) { console.error(`Error: ${message}`); process.exit(1); }
function pick(value, allowed, label) {
  const items=[...new Set(value.split(',').map(x=>x.trim()).filter(Boolean))];
  if (!items.length) fail(`--${label} cannot be empty`);
  const bad=items.filter(x=>!allowed.includes(x));
  if (bad.length) fail(`unknown ${label}: ${bad.join(', ')}. Allowed: ${allowed.join(', ')}`);
  return items;
}
function main() {
  let opts;
  try { opts=parseArgs({options:{tool:{type:'string',default:'all'},pack:{type:'string'},skill:{type:'string'},dir:{type:'string'},global:{type:'boolean'},'dry-run':{type:'boolean'},update:{type:'boolean'},'check-updates':{type:'boolean'},force:{type:'boolean'},uninstall:{type:'boolean'},recover:{type:'boolean'},list:{type:'boolean'},help:{type:'boolean'}}}).values; }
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
  validateCatalog(CATALOG);
  const requestedBase=path.resolve(opts.global ? os.homedir() : opts.dir || '.');
  if (!stat(requestedBase)?.isDirectory()) fail(`target directory must be a real directory: ${requestedBase}`);
  const base=fs.realpathSync(requestedBase);
  const targets=new Map();
  for (const t of selectedTools) {
    const dir=safePath(base,path.join(base,...TOOLS[t][opts.global?'global':'project']));
    if (stat(dir) && !stat(dir).isDirectory()) fail('not a directory: '+dir);
    targets.set(dir,[...(targets.get(dir)||[]),t]);
  }
  if (opts.recover) {
    if (opts.pack || opts.skill || opts.force || opts.uninstall || updating || opts['dry-run'])
      fail('--recover cannot be combined with filters or other actions');
    for (const dir of targets.keys()) console.log(dir+': '+(recover(dir)?'recovered':'no pending transaction'));
    return;
  }
  // Verify every selected source and every target before changing any destination.
  const sources=new Map();
  if (!opts.uninstall) for (const skill of chosen) sources.set(skill.name,verifySource(ROOT,skill));
  const plans=[];
  let skipped=0;
  for (const [dir,toolNames] of targets) {
    assertIdle(dir);
    console.log(`\n${dir}  [${toolNames.join(', ')}]`);
    const before=readRaw(dir), manifest=parseManifest(before), ops=[];
    let manifestChanged=false;
    for (const skill of chosen) {
      const target=safePath(dir,path.join(dir,skill.name));
      const old=fingerprint(target);
      const state=old===null?'missing':!manifest[skill.name]?'foreign':old==='dir:'+manifest[skill.name]?'ours':'edited';
      if (updating && state==='missing') continue;
      if (opts.uninstall) {
        if (state==='missing') {
          if (Object.hasOwn(manifest,skill.name)) {delete manifest[skill.name];manifestChanged=true;}
          continue;
        }
        if (state!=='ours') { console.log(`  keep     ${skill.name} (${state}; not removing user-owned/edited files)`); skipped++; continue; }
        console.log(`  ${opts['dry-run']?'would remove':'remove   '} ${skill.name}`);
        ops.push({name:skill.name,old,next:null});
        delete manifest[skill.name];manifestChanged=true;
        continue;
      }
      if (state!=='missing' && state!=='ours' && !opts.force) {console.log(`  skip     ${skill.name} (${state}; use --force only after review)`);skipped++;continue;}
      if (state==='ours' && manifest[skill.name]===skill.sha256) {
        console.log('  current  '+skill.name);continue;
      }
      const action=updating?'update':state==='missing'?'add':'replace';
      console.log(`  ${opts['dry-run']?'would '+action:action.padEnd(8)} ${skill.name}`);
      ops.push({name:skill.name,old,next:'dir:'+skill.sha256,source:sources.get(skill.name)});
      manifest[skill.name]=skill.sha256;manifestChanged=true;
    }
    plans.push({dir,before,after:manifestChanged?manifestText(manifest):before,ops});
  }
  if (!opts['dry-run']) for (const plan of plans) {
    const {dir,before,after,ops}=plan;
    if (!ops.length && before===after) continue;
    safePath(base,dir);
    fs.mkdirSync(dir,{recursive:true});
    safePath(base,dir);
    applyTransaction(dir,before,after,ops);
  }
  if (skipped) console.log(`\n${skipped} skill folders were left untouched.`);
  if (!opts['dry-run']) console.log(opts.uninstall?'\nUninstall complete.':'\nInstall complete. Restart your coding agent if the skills do not appear.');
}
try { main(); } catch(e) { fail(e.message); }
