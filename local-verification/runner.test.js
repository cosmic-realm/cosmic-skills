'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {bundle,probe,main}=require('./runner');
const {digest}=require('../evals/sandbox/image');
test('fixed bundle validates source, archive, binary and architecture',()=>{
 const b=bundle();assert.equal(digest(b.binary),b.binarySha256);
 const m=require('./manifest.json');assert.throws(()=>bundle({...m,binarySha256:'0'.repeat(64)}));
 assert.throws(()=>bundle(m,Buffer.from('corrupt')));assert.throws(()=>bundle(m,undefined,Buffer.from('modified')));
});
test('unsupported commands and unapproved probe fail closed',async()=>{
 await assert.rejects(main(['probe']));await assert.rejects(main(['live']));await assert.rejects(main(['probe','--anything']));
});
test('import uses fixed offline tar; failed inspection removes only new image',async()=>{
 const id='sha256:'+'a'.repeat(64);
 for(const existing of [false,true]){
  const calls=[],t={call(args,opts){calls.push(args);if(args[1]==='ls')return Buffer.from(existing?id:'');if(args[1]==='import'){assert.ok(opts.input.length>0);assert.ok(args.includes('USER 65534:65534'));return Buffer.from(id);}if(args[1]==='inspect')return Buffer.from('[]');return Buffer.alloc(0);}};
  await assert.rejects(probe(t,bundle(),()=>assert.fail('launch after invalid inspection')));
  assert.equal(calls.some(a=>a[1]==='rm'),!existing);assert.ok(calls.every(a=>!a.includes('--force')));
 }
});
test('Windows PowerShell wrapper parses and self-tests without deployment',{skip:process.platform!=='win32'},()=>{
 const {spawnSync}=require('node:child_process');
 const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"$tokens=$null; $errors=$null; $null=[System.Management.Automation.Language.Parser]::ParseFile((Join-Path (Get-Location) 'scripts/local-sandbox-verify.ps1'), [ref]$tokens, [ref]$errors); if($errors.Count -ne 0){exit 1}; $s=[scriptblock]::Create([IO.File]::ReadAllText((Join-Path (Get-Location) 'scripts/local-sandbox-verify.ps1'))); & $s -SelfTest"],{cwd:require('node:path').resolve(__dirname,'..'),timeout:30000,windowsHide:true});
 assert.equal(r.status,0,r.stderr?.toString());
 assert.match(r.stdout.toString(),/PowerShell verifier loaded/);
});
test('real npm loads distinct isolated user and global configuration offline',()=>{
 const os=require('node:os'),path=require('node:path');
 const {isolatedNpmConfig,npmPath,child}=require('./runner');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-npm-config-test-'));
 try{
  const cfg=isolatedNpmConfig(dir,true);
  assert.notEqual(cfg.npm_config_userconfig,cfg.npm_config_globalconfig);
  assert.equal(fs.readFileSync(cfg.npm_config_userconfig,'utf8'),'');
  assert.equal(fs.readFileSync(cfg.npm_config_globalconfig,'utf8'),'');
  assert.ok(child([npmPath(),'config','get','registry','--offline'],cfg),'real npm must load both configs without double-loading');
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
