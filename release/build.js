'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {validate,hash,read}=require('./policy');
const {verifyEntries}=require('./archive');
const root=path.resolve(__dirname,'..');
const json=(v)=>JSON.stringify(v,null,2)+'\n';
function run(cmd,args,cwd=root){
  const r=spawnSync(cmd,args,{cwd,encoding:'utf8',maxBuffer:16*1024*1024,env:{...process.env,npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',npm_config_ignore_scripts:'true'}});
  if(r.status!==0)throw Error(cmd+' failed: '+(r.stderr||r.error||r.stdout));
  return r.stdout.trim();
}
function npm(args,cwd=root){assert.ok(process.env.npm_execpath,'run via npm run');return run(process.execPath,[process.env.npm_execpath,...args],cwd);}
function temp(fn){const d=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-release-'));try{return fn(d);}finally{fs.rmSync(d,{recursive:true,force:true});}}
function snapshot(source,list){return Object.fromEntries(list.map(f=>{const b=fs.readFileSync(path.join(source,f));return [f,{size:b.length,sha256:hash(b)}];}));}
function pack(source,plan){
  return temp(dir=>{
    const stage=path.join(dir,'stage');fs.mkdirSync(stage);
    const expected=snapshot(source,plan.files);
    for(const f of plan.files){const dest=path.join(stage,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,fs.readFileSync(path.join(source,f)),{mode:f==='bin/install.js'?0o755:0o644});}
    const result=JSON.parse(npm(['pack','--offline','--ignore-scripts','--json','--pack-destination',dir],stage))[0];
    assert.equal(result.filename,`cosmic-skills-${plan.version}.tgz`);
    const bytes=fs.readFileSync(path.join(dir,result.filename));
    verifyEntries(bytes,expected);
    return {bytes,expected,filename:result.filename};
  });
}
function checkSbom(result,omit){
  assert.equal(result.bomFormat,'CycloneDX');
  assert.equal(result.metadata.component.name,'cosmic-skills');
  assert.equal(result.metadata.component.version,read(root,'package.json').version);
  const expected=Object.entries(read(root,'package-lock.json').packages).filter(([k,v])=>k&&(!omit||!v.dev)).map(([k,v])=>k.slice('node_modules/'.length)+'@'+v.version).sort();
  assert.deepEqual((result.components||[]).map(c=>c.name+'@'+c.version).sort(),expected);
  return result;
}
function sbom(omit){const args=['sbom','--offline','--package-lock-only','--sbom-format=cyclonedx'];if(omit)args.push('--omit=dev');else args.push('--include=dev');
  const result=JSON.parse(npm(args)),component=result.metadata.component,metadata=read(root,'package.json');
  // npm lock-only SBOM may use checkout directory basename as root component name.
  // Its package URL identifies the actual package; normalize only after checking it.
  assert.equal(component.purl,'pkg:npm/'+metadata.name+'@'+metadata.version);
  component.name=metadata.name;
  return checkSbom(result,omit);
}
function sourceCommit(){try{
  if(run('git',['status','--porcelain','--untracked-files=normal']).length)return null;
  return run('git',['rev-parse','HEAD']);
}catch{return null;}}
function build(out){
  const plan=validate(root),commit=sourceCommit();
  if(process.env.CI==='true')assert.ok(commit,'CI release build requires a clean checkout');
  const a=pack(root,plan),b=pack(root,plan);
  assert.ok(a.bytes.equals(b.bytes),'independent archive builds differ');
  const runtime=json(sbom(true)),development=json(sbom(false));
  const manifest={schema:1,name:plan.name,version:plan.version,publication:'disabled',sourceCommit:commit,sourceTreeSha256:hash(json(a.expected)),toolchain:{node:process.version,npm:npm(['--version']),platform:process.platform,arch:process.arch},counts:plan.counts,artifact:{filename:a.filename,size:a.bytes.length,sha256:hash(a.bytes),sha512:hash(a.bytes,'sha512')},files:a.expected,sbom:{'runtime.cdx.json':hash(runtime),'development.cdx.json':hash(development)},reproducible:true,provenance:'unsigned-local-build-record'};
  // Never replace existing output or write into the source tree outside the chosen directory.
  fs.mkdirSync(out,{recursive:false});
  for(const [name,value] of Object.entries({[a.filename]:a.bytes,'manifest.json':json(manifest),'SHA256SUMS':manifest.artifact.sha256+'  '+a.filename+'\n','runtime.cdx.json':runtime,'development.cdx.json':development}))fs.writeFileSync(path.join(out,name),value,{flag:'wx'});
  return manifest;
}
function verify(out){
  const m=read(out,'manifest.json'),plan=validate(root);
  assert.equal(m.schema,1);assert.equal(m.reproducible,true);assert.equal(m.provenance,'unsigned-local-build-record');assert.equal(m.publication,'disabled');assert.equal(m.name,plan.name);assert.equal(m.version,plan.version);assert.deepEqual(m.counts,plan.counts);
  assert.equal(m.artifact.filename,`cosmic-skills-${plan.version}.tgz`);
  const bytes=fs.readFileSync(path.join(out,m.artifact.filename)),expected=snapshot(root,plan.files);
  assert.deepEqual(m.files,expected,'source file manifest mismatch');assert.equal(m.sourceTreeSha256,hash(json(expected)));
  assert.equal(m.artifact.size,bytes.length);assert.equal(m.artifact.sha256,hash(bytes));assert.equal(m.artifact.sha512,hash(bytes,'sha512'));
  assert.equal(fs.readFileSync(path.join(out,'SHA256SUMS'),'utf8'),m.artifact.sha256+'  '+m.artifact.filename+'\n');
  verifyEntries(bytes,expected);
  assert.deepEqual(Object.keys(m.sbom).sort(),['development.cdx.json','runtime.cdx.json']);
  for(const f of Object.keys(m.sbom)){const data=fs.readFileSync(path.join(out,f));assert.equal(hash(data),m.sbom[f]);checkSbom(JSON.parse(data),f==='runtime.cdx.json');}
  const commit=sourceCommit();if(commit)assert.equal(m.sourceCommit,commit,'source commit mismatch');
  return m;
}
module.exports={root,run,npm,temp,snapshot,pack,sbom,build,verify};
