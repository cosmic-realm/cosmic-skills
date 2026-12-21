'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {hash}=require('../evals/pilot/common');
const {laptop,limits,preflight,MiB}=require('../evals/sandbox/profile');
const {createArgs,verifyImage,inspect,grade,label}=require('../evals/sandbox/contract');
const {cleanEnv}=require('../evals/sandbox/transport');
const {tar,digest,source}=require('../evals/sandbox/image');
const {run,sample}=require('../evals/sandbox/supervisor');
const {baseline,main}=require('../evals/sandbox/cli');
const image='sha256:'+hash('image'),id=hash('container'),name='cosmic-probe-'+'a'.repeat(32),nonce=hash('nonce');
const info={OSType:'linux',NCPU:4,MemTotal:4060667904,SecurityOptions:['name=seccomp,profile=builtin'],MemoryLimit:true,SwapLimit:true,CPUShares:true,CpuCfsQuota:true,PidsLimit:true};
const img={Id:image,Os:'linux',Architecture:'amd64',Config:{User:'65534:65534',Entrypoint:['/cosmic-probe'],Labels:{'org.cosmic-skills.probe-kind':'benign-offline-probe-v1','org.cosmic-skills.probe-source':digest(source()),'org.cosmic-skills.probe-binary':hash('binary')}}};
function state(n=name,nc=nonce){return {Id:id,Name:'/'+n,Image:image,Config:{User:'65534:65534',Entrypoint:['/cosmic-probe'],Labels:{[label]:nc}},HostConfig:{NetworkMode:'none',ReadonlyRootfs:true,Privileged:false,IpcMode:'none',CgroupnsMode:'private',RestartPolicy:{Name:'no'},AutoRemove:false,CapDrop:['ALL'],SecurityOpt:['no-new-privileges=true','seccomp=builtin'],Memory:1024*MiB,MemorySwap:1024*MiB,NanoCpus:1e9,PidsLimit:64,LogConfig:{Type:'none'},Tmpfs:{'/work':'rw,noexec,nosuid,nodev,size=256m,mode=1777','/tmp':'rw,noexec,nosuid,nodev,size=64m,mode=1777'}},Mounts:[],State:{Running:false,OOMKilled:false,ExitCode:0}};}
function lock(t){const root=fs.mkdtempSync(path.join(os.tmpdir(),'cosmic-sandbox-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return path.join(root,'lock');}
function mock(opts={}){
 let c=null,created=false;const calls=[];
 return {calls,call(args){
  calls.push(args);const out=x=>Buffer.from(typeof x==='string'?x:JSON.stringify(x));
  if(args[0]==='image'&&args[1]==='inspect')return out([opts.image||img]);
  if(args[1]==='create'){const n=args.find(x=>x.startsWith('--name=')).slice(7),nc=args.find(x=>x.startsWith('--label='+label+'=')).split('=')[2];c=state(n,nc);created=true;if(opts.badConfig)c.HostConfig.Binds=['host:mount'];if(opts.createError)throw Error('create failed');return out(id);}
  if(args[1]==='inspect'){if(!created)throw Error('not found');return out([c]);}
  if(args[1]==='ls')return out(created?id:'');
  if(args[1]==='rm'){if(opts.rmError)throw Error('rm failed');created=false;return out(id);}
  throw Error('unexpected command '+args[1]);
 },async attached(args,input,p,onSample){
  calls.push(args);if(opts.attachError)throw Error('timeout');
  if(!opts.noSample)onSample({CPUPerc:'2.00%',MemPerc:'1.00%',PIDs:'1'});
  if(opts.oom)c.State.OOMKilled=true;
  return {stdout:Buffer.from(opts.badArtifact?'invalid':'COSMIC-PROBE-V1 '+input.toString().trim()+' uid caps nnp seccomp readonly tmpfs network no-host\n'),samples:opts.noSample?0:1};
 }};
}
test('PR21 preservation and reviewed catalog expansion',()=>{const r=baseline();assert.equal(r.mode,'invariant-checks');assert.deepEqual(r.counts,{skills:284,packs:58,agents:6,profiles:5});});
test('laptop profile limits reject excess resources and concurrency',()=>{assert.deepEqual(limits(),laptop);for(const p of [{cpu:2},{memoryMiB:2048},{concurrency:2},{workMiB:200,memoryMiB:256},{timeoutMs:120001}])assert.throws(()=>limits({...laptop,...p}));});
test('preflight requires local Linux and resource enforcement',()=>{assert.ok(preflight('npipe:////./pipe/dockerDesktopLinuxEngine',info).localEndpoint);for(const bad of [{OSType:'windows'},{NCPU:1},{MemTotal:1},{SecurityOptions:[]},{SwapLimit:false},{PidsLimit:false},{CpuCfsQuota:false}])assert.throws(()=>preflight('unix:///var/run/docker.sock',{...info,...bad}));assert.throws(()=>preflight('tcp://remote:2375',info));});
test('command fixed entry point, immutable image, no mounts, no pull',()=>{const a=createArgs(image,name,nonce,laptop);for(const flag of ['--pull=never','--network=none','--cap-drop=ALL','--read-only','--memory=1024m','--memory-swap=1024m','--entrypoint=/cosmic-probe','--log-driver=none','--pids-limit=64'])assert.ok(a.includes(flag));assert.throws(()=>createArgs('node:latest',name,nonce,laptop));assert.throws(()=>createArgs(image,'--privileged',nonce,laptop));});
test('image metadata refuses arbitrary entrypoint, credentials and volumes',()=>{assert.equal(verifyImage(img,image).image,image);for(const fields of [{User:'0'},{Entrypoint:['/bin/sh']},{Env:['OPENAI_API_KEY=x']},{Volumes:{'/x':{}}},{Cmd:['sh']}])assert.throws(()=>verifyImage({...img,Config:{...img.Config,...fields}},image));});
test('inspect requires every isolation control',()=>{assert.ok(inspect(state(),id,image,name,nonce,laptop).configurationMatched);for(const patch of [{Privileged:true},{ReadonlyRootfs:false},{NetworkMode:'host'},{Binds:['/host:/x']},{Devices:[{}]},{DeviceRequests:[{}]},{PortBindings:{'80/tcp':[{}]}},{CapAdd:['SYS_ADMIN']},{Memory:0},{PidsLimit:-1},{IpcMode:'host'},{PidMode:'host'},{SecurityOpt:[]},{CgroupnsMode:'host'},{RestartPolicy:{Name:'always'}},{AutoRemove:true},{Tmpfs:{'/tmp':'rw'}}]){const c=state();Object.assign(c.HostConfig,patch);assert.throws(()=>inspect(c,id,image,name,nonce,laptop));}});
test('inspect rejects untrusted env, mounts and identity',()=>{for(const patch of [{Id:hash('other')},{Name:'/wrong'},{Mounts:[{Type:'bind',Destination:'/work'}]},{Config:{...state().Config,Env:['TOKEN=secret']}}])assert.throws(()=>inspect({...state(),...patch},id,image,name,nonce,laptop));});
test('artifact challenge exact, bounded and no embedded newlines',()=>{const bytes=Buffer.from('COSMIC-PROBE-V1 '+nonce+' uid caps nnp seccomp readonly tmpfs network no-host\n');assert.ok(grade(bytes,nonce).benignProbePassed);assert.throws(()=>grade(bytes,hash('wrong')));assert.throws(()=>grade(Buffer.concat([bytes,Buffer.from('extra')]),nonce));assert.throws(()=>grade(Buffer.alloc(20000),nonce));});
test('environment strips credentials and remote daemon overrides',()=>assert.deepEqual(cleanEnv({PATH:'x',HOME:'a',OPENAI_API_KEY:'x',DOCKER_HOST:'tcp://remote',DOCKER_CONTEXT:'remote',HTTP_PROXY:'x',GITHUB_TOKEN:'x'}),{PATH:'x',HOME:'a'}));
test('single-file deterministic tar only contains executable and terminators',()=>{let b=Buffer.from('probe'),a=tar(b);assert.deepEqual(a,tar(b));assert.equal(a.subarray(0,12).toString().replace(/\0/g,''),'cosmic-probe');assert.equal(a.subarray(512,517).toString(),'probe');assert.ok(a.subarray(1024).every(x=>x===0));assert.throws(()=>tar(Buffer.alloc(0)));});
test('sample validates numeric metrics',()=>{assert.deepEqual(sample({CPUPerc:'2.0%',MemPerc:'3.0%',PIDs:'4'}),{cpuPercent:2,memoryPercent:3,pids:4});assert.throws(()=>sample({CPUPerc:'?',MemPerc:'0%',PIDs:'0'}));assert.throws(()=>sample({CPUPerc:'1%',MemPerc:'0%',PIDs:'nan'}));});
test('supervisor real sequence contract and cleanup through mock',async t=>{const m=mock(),l=lock(t),r=await run(m,image,laptop,{lockPath:l});assert.equal(r.cleanupVerified,true);assert.equal(r.hostIsolationVerified,false);assert.equal(r.modelCalls,0);assert.ok(!fs.existsSync(l));assert.ok(m.calls.some(a=>a[1]==='rm'));assert.ok(m.calls.some(a=>a[1]==='start'));});
for(const [k,v] of Object.entries({badConfig:true,attachError:true,oom:true,badArtifact:true,noSample:true,createError:true})){
 test('supervisor fails closed and cleans owned container: '+k,async t=>{const m=mock({[k]:v}),l=lock(t);await assert.rejects(run(m,image,laptop,{lockPath:l}));assert.ok(m.calls.some(a=>a[1]==='rm'));assert.ok(!fs.existsSync(l));if(k==='badConfig'||k==='createError')assert.ok(!m.calls.some(a=>a[1]==='start'));});
}
test('cleanup failure retains lock, next session denied',async t=>{const m=mock({rmError:true}),l=lock(t);await assert.rejects(run(m,image,laptop,{lockPath:l}),/cleanup not verified/);assert.ok(fs.existsSync(l));await assert.rejects(run(mock(),image,laptop,{lockPath:l}));});
test('cleanup failure preserves primary and cleanup error details',async t=>{const m=mock({attachError:true,rmError:true}),l=lock(t);await assert.rejects(run(m,image,laptop,{lockPath:l}),err=>{assert.match(err.message,/cleanup not verified/);assert.match(err.message,/timeout/);assert.match(err.message,/rm failed/);return true;});assert.ok(fs.existsSync(l));});
test('concurrent session denied before transport',async t=>{const l=lock(t);fs.mkdirSync(l);const m=mock();await assert.rejects(run(m,image,laptop,{lockPath:l}));assert.equal(m.calls.length,0);});
test('unknown image fails before create and no live CLI',async t=>{const m=mock({image:{...img,Config:{...img.Config,Entrypoint:['/bin/sh']}}}),l=lock(t);await assert.rejects(run(m,image,laptop,{lockPath:l}));assert.ok(!m.calls.some(a=>a[1]==='create'));await assert.rejects(main(['live']));await assert.rejects(main(['ci-probe'],{}));await assert.rejects(main(['probe','--wrong','unix:///var/run/docker.sock',image]));});
