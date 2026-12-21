'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {gzipSync,gunzipSync}=require('node:zlib');
const {validate,semver,validPath,hash}=require('../release/policy');
const {root,temp,pack,npm,build,verify}=require('../release/build');
const {inspect,verifyEntries}=require('../release/archive');
const clone=(dir)=>{
  const p=validate(root);
  for(const f of [...p.files,'package-lock.json']){
    const dest=path.join(dir,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,f),dest);
  }
  return p;
};
test('candidate preserves all registry counts and private guard',()=>{
  const p=validate(root);
  assert.deepEqual(p.counts,{skills:272,packs:57,agents:6,profiles:5});
  assert.equal(p.publication,'disabled');assert.equal(p.version,'0.2.0-rc.1');
});
test('SemVer accepts canonical versions, rejects ambiguous versions',()=>{
  for(const v of ['0.0.0','0.2.0-rc.1','1.2.3-alpha.0+build.01'])assert.ok(semver.test(v));
  for(const v of ['v1.2.3','01.2.3','1.2','1.2.3-01','1.2.3-','1.2.3+'])assert.ok(!semver.test(v));
});
test('unsafe or sensitive path names rejected',()=>{
  for(const p of ['../escape','/etc/passwd','a/../b','a\\b','docs/.env','evals/local-runs/report.json','docs/key.pem','a/aux.txt','a/com¹.txt','a/secret.log','a/node_modules/x','a//b','a/dir.'])assert.ok(!validPath(p),p);
});
test('package allowlist excludes dev-only and repo-internal paths',()=>{
  const p=validate(root);
  for(const prefix of ['test/','governance/','scripts/','release/','evals/pilot/','evals/execution/','evals/sandbox/'])
    assert.ok(!p.files.some(f=>f.startsWith(prefix)),'unexpected dev path prefix: '+prefix);
});
test('metadata validation rejects missing privacy guard and lock drift',()=>temp(d=>{
  clone(d);const file=path.join(d,'package.json'),p=JSON.parse(fs.readFileSync(file));
  p.private=false;fs.writeFileSync(file,JSON.stringify(p));assert.throws(()=>validate(d),/publication/);
  p.private=true;p.version='0.3.0';fs.writeFileSync(file,JSON.stringify(p));assert.throws(()=>validate(d));
}));
test('exact allowlist rejects directory patterns, arbitrary files and case collisions',()=>temp(d=>{
  clone(d);const file=path.join(d,'package.json'),p=JSON.parse(fs.readFileSync(file));
  for(const extra of ['docs','docs/*','docs/.env','readme.md']){
    const bad={...p,files:[...p.files,extra]};fs.writeFileSync(file,JSON.stringify(bad));assert.throws(()=>validate(d));
  }
}));
test('allowlist excludes synthetic private captures, logs, env files and unknown normal files even in direct npm pack',()=>temp(d=>{
  const p=clone(d);
  for(const f of ['docs/.env','evals/local-runs/release-sentinel.json','evals/sentinel.log','docs/unreviewed.txt']){
    const dest=path.join(d,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,'synthetic only');
  }
  const data=JSON.parse(npm(['pack','--offline','--ignore-scripts','--dry-run','--json'],d))[0];
  assert.deepEqual(data.files.map(f=>f.path).sort(),p.files);
  const a=pack(d,p);assert.deepEqual([...inspect(a.bytes).keys()].sort(),p.files);
}));
test('strict reader rejects tampered, linked, traversal and truncated tar entries',()=>{
  const a=pack(root,validate(root)),raw=gunzipSync(a.bytes);
  const rewrite=fn=>{const b=Buffer.from(raw);fn(b);b.fill(32,148,156);const sum=b.subarray(0,512).reduce((s,n)=>s+n,0);b.write(sum.toString(8).padStart(6,'0')+'\0 ',148,'ascii');return gzipSync(b);};
  assert.throws(()=>inspect(rewrite(b=>{b[156]=50;})),/entry type/);
  assert.throws(()=>inspect(rewrite(b=>{b.fill(0,0,100);b.write('package/../escape');})),/unsafe archive path/);
  assert.throws(()=>inspect(gzipSync(raw.subarray(0,512))));
  const expected=structuredClone(a.expected);const first=Object.keys(expected)[0];expected[first].sha256='0'.repeat(64);
  assert.throws(()=>verifyEntries(a.bytes,expected),/content mismatch/);
});
test('independent builds match and release verifier rejects archive and SBOM tampering',()=>temp(d=>{
  // CI tests run with a clean checkout, candidate directories stay outside it.
  const out=path.join(d,'candidate');const m=build(out);
  assert.equal(m.reproducible,true);assert.equal(verify(out).artifact.sha256,m.artifact.sha256);
  assert.throws(()=>build(out),/EEXIST/);
  const f=path.join(out,'runtime.cdx.json'),original=fs.readFileSync(f);
  fs.appendFileSync(f,' ');assert.throws(()=>verify(out));fs.writeFileSync(f,original);
  const archive=path.join(out,m.artifact.filename);fs.appendFileSync(archive,'x');assert.throws(()=>verify(out));
}));
test('release commands cannot publish and version is read-only',()=>{
  const {spawnSync}=require('node:child_process');
  const r=spawnSync(process.execPath,['release/cli.js','publish'],{cwd:root,encoding:'utf8'});
  assert.notEqual(r.status,0);assert.match(r.stderr,/publication is disabled/);
  const v=spawnSync(process.execPath,['bin/install.js','--version'],{cwd:root,encoding:'utf8'});
  assert.equal(v.stdout.trim(),'0.2.0-rc.1');
});
