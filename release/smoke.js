'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {verify,temp,npm,run,pack}=require('./build');
const {hashDir}=require('../bin/integrity');
const {spawnSync}=require('node:child_process');
module.exports=function smoke(out){
  const m=verify(out),archive=path.join(out,m.artifact.filename);
  return temp(d=>{
    fs.writeFileSync(path.join(d,'package.json'),JSON.stringify({name:'release-consumer',version:'0.0.0',private:true}));
    npm(['install','--offline','--ignore-scripts','--no-audit','--no-fund',archive],d);
    const pkg=path.join(d,'node_modules','cosmic-skills'),cli=path.join(pkg,'bin','install.js');
    const invoke=(...args)=>run(process.execPath,[cli,...args],d);
    assert.equal(invoke('--version'),m.version);
    assert.equal(Object.keys(JSON.parse(invoke('--list-tools','--json')).agents).length,6);
    assert.equal(JSON.parse(invoke('--list-profiles','--json')).length,7);
    assert.ok(JSON.parse(invoke('--recommend','--json')).skillCount>0);
    assert.ok(JSON.parse(invoke('--print-mcp-config','--json')).mcpServers['cosmic-skills']);
    run(process.execPath,[path.join(pkg,'context','cli.js'),'validate'],d);
    run(process.execPath,[path.join(pkg,'evals','cli.js'),'validate'],d);
    const quality=JSON.parse(run(process.execPath,[path.join(pkg,'evals','quality','cli.js'),'validate'],d));
    assert.equal(quality.fixtures,24);assert.equal(quality.skillsMapped,284);
    invoke('--tool','codex','--profile','java-saas','--dry-run');
    // Create a synthetic older version from the exact verified installed archive.
    // This exercises a changed checksum and actual version switch without publishing
    // or claiming that a historical npm version exists.
    const oldRoot=path.join(d,'older-fixture');fs.cpSync(pkg,oldRoot,{recursive:true});
    const metadata=JSON.parse(fs.readFileSync(path.join(oldRoot,'package.json')));
    metadata.version='0.1.0';fs.writeFileSync(path.join(oldRoot,'package.json'),JSON.stringify(metadata,null,2)+'\n');
    const registryPath=path.join(oldRoot,'registry','skills.json'),registry=JSON.parse(fs.readFileSync(registryPath));
    const skill=registry.skills.find(s=>s.name==='tdd'),fixture=path.join(oldRoot,skill.path,'SKILL.md');
    fs.appendFileSync(fixture,'\nSynthetic previous-version fixture.\n');
    skill.sha256=hashDir(path.dirname(fixture));fs.writeFileSync(registryPath,JSON.stringify(registry,null,2)+'\n');
    const old=pack(oldRoot,{version:metadata.version,files:['package.json',...metadata.files].sort()});
    const oldArchive=path.join(d,old.filename);fs.writeFileSync(oldArchive,old.bytes);
    const install=file=>npm(['install','--offline','--ignore-scripts','--no-audit','--no-fund',file],d);
    install(oldArchive);assert.equal(invoke('--version'),'0.1.0');
    invoke('--tool','all-supported','--skill','tdd');
    const target=path.join(d,'.agents','skills','tdd','SKILL.md'),previous=fs.readFileSync(target);
    install(archive);assert.equal(invoke('--version'),m.version);
    // Interrupt the first managed promotion and verify journal recovery restores old bytes.
    const fault=path.join(d,'interrupt.js');
    fs.writeFileSync(fault,"const fs=require('node:fs'),path=require('node:path'),rename=fs.renameSync;fs.renameSync=(a,b)=>{if(a.includes(path.sep+'stage'+path.sep)){rename(a,b);process.exit(77)}return rename(a,b)};");
    const crash=spawnSync(process.execPath,['-r',fault,cli,'--tool','codex','--skill','tdd','--update'],{cwd:d});
    assert.equal(crash.status,77,'expected interrupted upgrade');
    invoke('--tool','codex','--recover');assert.deepEqual(fs.readFileSync(target),previous);
    invoke('--tool','all-supported','--skill','tdd','--update');
    const original=fs.readFileSync(target);assert.notDeepEqual(original,previous);
    install(oldArchive);invoke('--tool','all-supported','--skill','tdd','--update');
    assert.deepEqual(fs.readFileSync(target),previous);
    install(archive);invoke('--tool','all-supported','--skill','tdd','--update');
    assert.deepEqual(fs.readFileSync(target),original);
    invoke('--tool','all-supported','--skill','tdd','--check-updates');
    invoke('--tool','all-supported','--skill','tdd','--update');
    assert.deepEqual(fs.readFileSync(target),original);
    fs.appendFileSync(target,'\nuser-owned edit\n');
    const edited=fs.readFileSync(target);
    invoke('--tool','all-supported','--skill','tdd','--update');
    invoke('--tool','all-supported','--skill','tdd','--uninstall','--confirm-shared-removal');
    assert.deepEqual(fs.readFileSync(target),edited);
    return {status:'passed',version:m.version,sha256:m.artifact.sha256,agents:6,profiles:7};
  });
};
