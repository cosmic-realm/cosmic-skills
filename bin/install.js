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
const {registry,ids,selectTools,targets:resolveTargets,consumers,relativeRoot}=require('./adapters');
const {diagnose,format}=require('./doctor');
const {selectProfile,listProfiles}=require('./profiles');
const PACK_MEMBERS = require('../packs/packs.json');
const PACKS = Object.keys(PACK_MEMBERS);
const HELP = `Cosmic Skills installer\n\nUsage: node bin/install.js [options]\n\n  --tool <list>    all (legacy four), all-supported (six), or comma-separated agent IDs\n  --auto           detect workspace stack and install only matching skills (recommended)\n  --recommend      read-only workspace stack detection and token footprint preview\n  --mcp            start zero-bloat stdio MCP on-demand skill router\n  --print-mcp-config  print MCP client configuration for zero-bloat on-demand routing\n  --profile <id>   opt-in existing-pack workspace profile (additive only)\n  --list-profiles  list workspace profiles\n  --pack <list>    comma-separated skill packs\n  --skill <list>   comma-separated skill names\n  --global         install into the user's home directory\n  --dir <path>     project directory (default: current directory)\n  --dry-run        preview without writing\n  --check-updates  preview changes to installed skills only\n  --update         refresh unchanged installed skills only\n  --force          replace skills that are not owned or were edited\n  --uninstall      remove unchanged skills installed by this tool\n  --recover        recover an interrupted transaction (stop other installers first)\n  --list-tools     list supported agents\n  --doctor         read-only diagnostics (all six by default)\n  --json           JSON output for --doctor, --recommend, --print-mcp-config, --list-tools or --list-profiles\n  --confirm-shared-removal  permit removal from a directory used by multiple agents\n  --list           list skills by pack\n  --version        show package version\n  --help           show this help`;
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
  try { opts=parseArgs({options:{tool:{type:'string'},auto:{type:'boolean'},recommend:{type:'boolean'},mcp:{type:'boolean'},'print-mcp-config':{type:'boolean'},pack:{type:'string'},profile:{type:'string'},'list-profiles':{type:'boolean'},skill:{type:'string'},dir:{type:'string'},global:{type:'boolean'},'dry-run':{type:'boolean'},update:{type:'boolean'},'check-updates':{type:'boolean'},force:{type:'boolean'},uninstall:{type:'boolean'},recover:{type:'boolean'},list:{type:'boolean'},'list-tools':{type:'boolean'},doctor:{type:'boolean'},json:{type:'boolean'},'confirm-shared-removal':{type:'boolean'},version:{type:'boolean'},help:{type:'boolean'}}}).values; }
  catch(e) { fail(`${e.message}\n\n${HELP}`); }
  if (opts.version) { if(Object.keys(opts).length!==1)fail('--version does not take other options'); console.log(require('../package.json').version); return; }
  const updating = opts.update || opts['check-updates'];
  if (updating && (opts.force || opts.uninstall)) fail('updates cannot use --force or --uninstall');
  if (opts['check-updates']) opts['dry-run'] = true;
  if (opts.help) { console.log(HELP); return; }
  if (opts.mcp) {
    if (Object.keys(opts).some(k => !['mcp', 'dir'].includes(k))) fail('--mcp only accepts optional --dir');
    const dir = path.resolve(opts.dir || '.');
    require('../mcp/server').startStdioServer({ workspaceDir: dir });
    return;
  }
  if (opts.json && !opts.doctor && !opts['list-tools'] && !opts['list-profiles'] && !opts.recommend && !opts['print-mcp-config']) fail('--json requires --doctor, --recommend, --print-mcp-config, --list-tools or --list-profiles');
  if (opts['print-mcp-config']) {
    if (Object.keys(opts).some(k => !['print-mcp-config', 'dir', 'json'].includes(k))) fail('--print-mcp-config only accepts optional --dir and --json');
    let dir;
    if (opts.dir) {
      const req = path.resolve(opts.dir);
      if (!stat(req)?.isDirectory()) fail(`target directory must be a real directory: ${req}`);
      dir = fs.realpathSync(req);
    }
    console.log(JSON.stringify(require('../mcp/server').mcpConfig(dir), null, 2));
    return;
  }
  if (opts.recommend) {
    if (Object.keys(opts).some(k => !['recommend', 'dir', 'json'].includes(k))) fail('--recommend only accepts optional --dir and --json');
    const req = path.resolve(opts.dir || '.');
    const { detectWorkspace, formatRecommendation } = require('./detect');
    const rec = detectWorkspace(req);
    const { skills: _skills, ...summary } = rec;
    console.log(opts.json ? JSON.stringify(summary, null, 2) : formatRecommendation(rec));
    return;
  }
  if (opts.auto && (opts.profile !== undefined || opts.pack || opts.skill || opts.global || opts.uninstall || opts.recover || opts.list || opts['list-tools'] || opts['list-profiles'] || opts.doctor)) {
    fail('--auto is incompatible with --profile, --pack, --skill, --global, --uninstall, --recover, --doctor or list commands');
  }
  if(opts.profile!==undefined && (opts.uninstall||opts.recover||opts.pack||opts.list||opts['list-tools']||opts['list-profiles'])) fail('--profile is additive; incompatible with --pack, --uninstall, --recover or list commands');
  if(opts['list-profiles']) {
    if(Object.keys(opts).some(k=>!['list-profiles','json'].includes(k))) fail('--list-profiles does not take filters or actions');
    const profiles=listProfiles();console.log(opts.json?JSON.stringify(profiles,null,2):profiles.map(p=>p.id+' ('+p.skills.length+' skills) — '+p.description).join('\n'));return;
  }
  if (opts['confirm-shared-removal'] && !opts.uninstall) fail('--confirm-shared-removal requires --uninstall');
  if (opts.doctor || opts['list-tools']) {
    if (opts.update || opts['check-updates'] || opts.force || opts.uninstall || opts.recover || opts['dry-run'] || opts.list || (opts.doctor && opts['list-tools'])) fail('diagnostics cannot be combined with installation actions');
  }
  if (opts['list-tools']) {
    if(opts.tool || opts.pack || opts.skill || opts.dir || opts.global) fail('--list-tools does not take filters');
    console.log(opts.json?JSON.stringify(registry,null,2):ids.map(id=>id+' — '+registry.agents[id].label).join('\n'));
    return;
  }
  if (opts.list) { if (Object.keys(opts).some(k => k !== 'list')) fail('--list does not take filters or actions'); for (const p of PACKS) { console.log(`\n${p}`); for (const s of CATALOG.filter(x=>PACK_MEMBERS[p].includes(x.name))) console.log(`  ${s.name.padEnd(32)} ${s.description}`); } return; }
  if (opts.global && opts.dir) fail('use --global or --dir, not both');
  const selectedTools=selectTools(opts.tool || (opts.doctor?'all-supported':'all'));
  validateCatalog(CATALOG);
  const requestedBase=path.resolve(opts.global ? os.homedir() : opts.dir || '.');
  if (!stat(requestedBase)?.isDirectory()) fail(`target directory must be a real directory: ${requestedBase}`);
  const base=fs.realpathSync(requestedBase);
  const autoRec=opts.auto?require('./detect').detectWorkspace(requestedBase):null;
  if(autoRec)console.log(`Auto-detected workspace stack (${autoRec.signals.join(', ')||'starter-minimal'}): selecting ${autoRec.skillCount}/${autoRec.catalogueSize} skills (~${autoRec.estimatedMetadataTokens} tokens, ${autoRec.estimatedSavingsPercent}% metadata reduction).`);
  let chosen=autoRec?autoRec.skills:opts.profile!==undefined?selectProfile(opts.profile):CATALOG;
  if (opts.pack) { const packs=pick(opts.pack,PACKS,'pack'); chosen=chosen.filter(s=>packs.some(p => PACK_MEMBERS[p].includes(s.name))); }
  if (opts.skill) { const names=pick(opts.skill,chosen.map(s=>s.name),'skill'); chosen=chosen.filter(s=>names.includes(s.name)); }
  const scope=opts.global?'global':'project';
  if(opts.doctor) {
    const report=diagnose({root:ROOT,base,scope,selected:selectedTools,catalog:CATALOG,chosen:opts.profile!==undefined||opts.pack||opts.skill?new Set(chosen.map(s=>s.name)):null});
    console.log(opts.json?JSON.stringify(report,null,2):format(report));
    if(report.status==='unsafe')process.exitCode=1;
    return;
  }
  const targets=resolveTargets(base,scope,selectedTools);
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
      const state=old===null?'missing':!Object.hasOwn(manifest,skill.name)?'foreign':old==='dir:'+manifest[skill.name]?'ours':'edited';
      if (updating && state==='missing') continue;
      if (opts.uninstall) {
        if (state==='missing') {
          if (Object.hasOwn(manifest,skill.name)) {console.log(`  ${opts['dry-run']?'would prune':'prune    '} ${skill.name} (missing on disk; removing stale manifest entry)`);delete manifest[skill.name];manifestChanged=true;}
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
    if(opts.uninstall && ops.length) {
      const affected=consumers(relativeRoot(base,dir),scope);
      if(affected.length>1) {
        console.log('  shared removal affects potential consumers: '+affected.join(', '));
        if(!opts['dry-run']&&!opts['confirm-shared-removal']) fail('shared removal requires --confirm-shared-removal after reviewing --dry-run');
      }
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
