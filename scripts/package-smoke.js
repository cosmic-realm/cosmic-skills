'use strict';
// Package locally without publishing, lifecycle scripts, or model/provider access.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic package '));
const root=path.resolve(__dirname,'..');
const npm=process.env.npm_execpath;
if(!npm)throw Error('Run with npm run package:smoke');
function run(command,args,cwd, shell=false){
  const r=spawnSync(command,args,{cwd,encoding:'utf8',shell,env:{...process.env,npm_config_audit:'false',npm_config_fund:'false'}});
  if(r.status!==0)throw Error(command+' failed: '+(r.error||'')+'\n'+r.stderr+'\n'+r.stdout);
  return r.stdout;
}
try{
  const win=process.platform==='win32';
  const packed=JSON.parse(run(process.execPath,[npm,'pack',root,'--json','--ignore-scripts','--pack-destination',temp],temp));
  const file=packed[0].filename;
  fs.writeFileSync(path.join(temp,'package.json'),JSON.stringify({name:'cosmic-smoke',version:'0.0.0',private:true}));
  run(process.execPath,[npm,'install','--offline','--ignore-scripts','--no-audit','--no-fund','./'+file],temp);
  const bin=path.join('node_modules','.bin',win?'cosmic-skills.cmd':'cosmic-skills');
  const registry=JSON.parse(run(bin,['--list-tools','--json'],temp,win));
  assert.equal(Object.keys(registry.agents).length,6);
  assert.equal(JSON.parse(run(bin,['--list-profiles','--json'],temp,win)).length,7);
  assert.ok(JSON.parse(run(bin,['--recommend','--json'],temp,win)).skillCount>0);
  assert.ok(JSON.parse(run(bin,['--print-mcp-config','--json'],temp,win)).mcpServers['cosmic-skills']);
  run(process.execPath,[path.join('node_modules','cosmic-skills','context','cli.js'),'validate'],temp);
  run(bin,['--tool','codex','--profile','java-saas','--dry-run'],temp,win);
  run(bin,['--tool','all-supported','--skill','tdd'],temp,win);
  for(const dir of ['.agents/skills','.claude/skills','.github/skills'])assert.ok(fs.existsSync(path.join(temp,dir,'tdd','SKILL.md')));
  const report=JSON.parse(run(bin,['--doctor','--skill','tdd','--json'],temp,win));
  assert.equal(report.status,'inspected');
  run(bin,['--tool','all-supported','--skill','tdd','--uninstall','--confirm-shared-removal'],temp,win);
  console.log('Packaged CLI installation, diagnostics and removal passed.');
}finally{fs.rmSync(temp,{recursive:true,force:true});}
