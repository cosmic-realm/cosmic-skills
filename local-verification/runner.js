'use strict';
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,source,tar,inspectImage}=require('../evals/sandbox/image');
const {cleanEnv,localPreflight}=require('../evals/sandbox/transport');
const {laptop}=require('../evals/sandbox/profile');
const {run}=require('../evals/sandbox/supervisor');
const root=path.resolve(__dirname,'..');
const endpoint='npipe:////./pipe/dockerDesktopLinuxEngine';
function bundle(m=require('./manifest.json'),gz=fs.readFileSync(path.join(__dirname,'probe-linux-amd64.gz')),src=source()){
 assert.equal(m.schemaVersion,1);assert.equal(m.kind,'benign-offline-probe-v1');assert.equal(m.platform,'linux/amd64');
 assert.equal(digest(src),m.sourceSha256);assert.equal(digest(gz),m.gzipSha256);
 const b=zlib.gunzipSync(gz,{maxOutputLength:4*1024*1024});
 assert.equal(b.length,m.binaryBytes);assert.equal(digest(b),m.binarySha256);
 assert.equal(b.subarray(0,4).toString('hex'),'7f454c46');assert.equal(b[4],2);assert.equal(b[5],1);assert.equal(b.readUInt16LE(18),62);
 return {binary:b,sourceSha256:m.sourceSha256,binarySha256:m.binarySha256};
}
async function probe(t,b= bundle(),execute=run){
 const before=new Set(t.call(['image','ls','-aq','--no-trunc']).toString().trim().split(/\s+/));
 const id=t.call(['image','import','--platform=linux/amd64','--change','USER 65534:65534','--change','ENTRYPOINT ["/cosmic-probe"]','--change','LABEL org.cosmic-skills.probe-kind=benign-offline-probe-v1','--change','LABEL org.cosmic-skills.probe-source='+b.sourceSha256,'--change','LABEL org.cosmic-skills.probe-binary='+b.binarySha256,'-'],{input:tar(b.binary),timeoutMs:60000}).toString().trim();
 assert.match(id,/^sha256:[a-f0-9]{64}$/);
 let result;
 try {
  const checked=inspectImage(t,id);assert.equal(checked.binarySha256,b.binarySha256);
  result=await execute(t,id,laptop);
 } finally {
  // Never delete an image that was present before import, never force removal.
  if(!before.has(id))t.call(['image','rm',id]);
 }
 return {...result,imageCleanup:'verified-or-preexisting'};
}
function env(){
 const e=cleanEnv();for(const k of Object.keys(e))if(k.toUpperCase()==='PATH')delete e[k];
 e.PATH=path.dirname(process.execPath)+path.delimiter+(process.env.PATH||process.env.Path||'');
 return e;
}
function npmPath(){
 const paths=[path.join(path.dirname(process.execPath),'node_modules/npm/bin/npm-cli.js'),path.join(path.dirname(process.execPath),'../lib/node_modules/npm/bin/npm-cli.js')];
 const npm=paths.find(p=>fs.existsSync(p));assert.ok(npm,'portable npm missing');return npm;
}
function child(args,extra={}){
 const r=spawnSync(process.execPath,args,{cwd:root,env:{...env(),...extra},shell:false,windowsHide:true,timeout:900000,maxBuffer:16*1024*1024});
 return !r.error&&r.status===0;
}
function isolatedNpmConfig(base,create=false){
 const user=path.join(base,'empty-user.npmrc'),global=path.join(base,'empty-global.npmrc'),cache=path.join(base,'npm-cache');
 if(create){fs.writeFileSync(user,'',{flag:'wx'});fs.writeFileSync(global,'',{flag:'wx'});}
 return {npm_config_userconfig:user,npm_config_globalconfig:global,npm_config_cache:cache};
}
function prepare(){
 const npm=npmPath(),config=isolatedNpmConfig(path.dirname(root),true);
 assert.ok(child([npm,'ci','--ignore-scripts','--no-audit','--no-fund','--registry=https://registry.npmjs.org'],config),'dependency setup failed');
 return {passed:true};
}
function tests(){
 const files=fs.readdirSync(path.join(root,'test')).filter(f=>f.endsWith('.test.js')).map(f=>'test/'+f);
 const offline={npm_execpath:npmPath(),npm_config_offline:'true',npm_config_ignore_scripts:'true',npm_config_audit:'false',npm_config_fund:'false'};
 const config=isolatedNpmConfig(path.dirname(root));
 if(fs.existsSync(config.npm_config_userconfig)||fs.existsSync(config.npm_config_globalconfig)){
  assert.ok(fs.existsSync(config.npm_config_userconfig)&&fs.existsSync(config.npm_config_globalconfig),'isolated npm configuration incomplete');Object.assign(offline,config);
 }
 const checks={registry:child(['scripts/verify.js']),regression:child(['--test','--test-concurrency=1',...files],offline),sandbox:child(['evals/sandbox/cli.js','validate']),rehearsal:child(['evals/execution/cli.js','rehearse']),localVerifier:child(['--test','local-verification/runner.test.js'])};
 return {checks,passed:Object.values(checks).every(Boolean)};
}
async function main(args){
 if(args.length===1&&args[0]==='check'){bundle();return {passed:true};}
 if(args.length===1&&args[0]==='prepare')return prepare();
 if(args.length===1&&args[0]==='tests')return tests();
 if(args.length===1&&args[0]==='preflight'){assert.equal(process.platform,'win32');return localPreflight(endpoint,laptop).info;}
 if(args.length===2&&args[0]==='probe'&&args[1]==='--approved-offline-probe'){assert.equal(process.platform,'win32');const b=bundle();return probe(localPreflight(endpoint,laptop).t,b);}
 if(args.length===1&&args[0]==='ci-probe'){assert.ok(process.env.GITHUB_ACTIONS==='true'&&process.env.RUNNER_OS==='Linux'&&process.env.RUNNER_ENVIRONMENT==='github-hosted');return probe(localPreflight('unix:///var/run/docker.sock',laptop).t);}
 throw Error('unsupported operation');
}
if(require.main===module)main(process.argv.slice(2)).then(r=>console.log(JSON.stringify(r))).catch(()=>{console.error('Local verification stage failed; no raw logs retained.');process.exitCode=1;});
module.exports={bundle,probe,main,npmPath,isolatedNpmConfig,child};
