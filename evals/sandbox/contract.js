'use strict';
const {assert,sha,hash}=require('../pilot/common');
const {limits,MiB}=require('./profile');
const label='org.cosmic-skills.offline-probe';
const imagePattern=/^sha256:[a-f0-9]{64}$/;
const namePattern=/^cosmic-probe-[a-f0-9]{32}$/;
function createArgs(image,name,nonce,p){
 p=limits(p);assert.match(image,imagePattern);assert.match(name,namePattern);assert.ok(sha(nonce));
 return ['container','create','--name='+name,'--label='+label+'='+nonce,'--pull=never','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges=true','--security-opt=seccomp=builtin','--user=65534:65534','--ipc=none','--cgroupns=private','--restart=no','--pids-limit='+p.pids,'--cpus='+p.cpu,'--memory='+p.memoryMiB+'m','--memory-swap='+p.memoryMiB+'m','--tmpfs=/work:rw,noexec,nosuid,nodev,size='+p.workMiB+'m,mode=1777','--tmpfs=/tmp:rw,noexec,nosuid,nodev,size='+p.tmpMiB+'m,mode=1777','--log-driver=none','--no-healthcheck','--interactive','--entrypoint=/cosmic-probe',image];
}
function verifyImage(i,id){
 assert.match(id,imagePattern);assert.equal(i.Id,id);assert.equal(i.Os,'linux');assert.equal(i.Config.User,'65534:65534');
 assert.deepEqual(i.Config.Entrypoint,['/cosmic-probe']);assert.ok(!i.Config.Cmd||i.Config.Cmd.length===0);
 for(const k of ['Volumes','ExposedPorts','OnBuild','Healthcheck'])assert.ok(!i.Config[k]||Object.keys(i.Config[k]).length===0,'unexpected image metadata '+k);
 assert.ok((i.Config.Env||[]).every(x=>/^PATH=\/usr\/local\/sbin:\/usr\/local\/bin:\/usr\/sbin:\/usr\/bin:\/sbin:\/bin$/.test(x)),'unexpected image environment');
 assert.ok(sha(i.Config.Labels?.['org.cosmic-skills.probe-source'])&&i.Config.Labels?.['org.cosmic-skills.probe-kind']==='benign-offline-probe-v1','unrecognized probe image');
 return {image:id,sourceSha256:i.Config.Labels['org.cosmic-skills.probe-source']};
}
function inspect(c,id,image,name,nonce,p){
 p=limits(p);const h=c.HostConfig;
 assert.equal(c.Id,id);assert.equal(c.Name,'/'+name);assert.equal(c.Image,image);assert.equal(c.Config.Labels[label],nonce);
 assert.equal(c.Config.User,'65534:65534');assert.deepEqual(c.Config.Entrypoint,['/cosmic-probe']);assert.ok(!c.Config.Cmd||c.Config.Cmd.length===0);
 assert.ok((c.Config.Env||[]).every(x=>/^PATH=\/usr\/local\/sbin:\/usr\/local\/bin:\/usr\/sbin:\/usr\/bin:\/sbin:\/bin$/.test(x)),'unexpected environment');
 assert.equal(h.NetworkMode,'none');assert.equal(h.ReadonlyRootfs,true);assert.equal(h.Privileged,false);assert.equal(h.IpcMode,'none');
 assert.deepEqual(h.CapDrop,['ALL']);assert.ok(!h.CapAdd?.length);assert.deepEqual([...h.SecurityOpt].sort(),['no-new-privileges=true','seccomp=builtin']);
 assert.equal(h.Memory,p.memoryMiB*MiB);assert.equal(h.MemorySwap,h.Memory);assert.equal(h.NanoCpus,p.cpu*1e9);assert.equal(h.PidsLimit,p.pids);
 // Separate assertions prevent port binding absence from masking an unsafe mount.
 for(const k of ['Binds','Mounts','VolumesFrom','Devices','DeviceRequests'])assert.ok(!h[k]?.length,'unexpected host access '+k);
 assert.ok(!h.PortBindings||Object.keys(h.PortBindings).length===0);assert.ok(!h.PublishAllPorts&&!h.PidMode&&!h.UTSMode);assert.equal(h.CgroupnsMode,'private');assert.equal(h.RestartPolicy.Name,'no');assert.equal(h.AutoRemove,false);
 assert.equal(h.LogConfig.Type,'none');assert.deepEqual(Object.keys(h.Tmpfs).sort(),['/tmp','/work']);
 for(const [k,m] of [['/tmp',p.tmpMiB],['/work',p.workMiB]])assert.equal(h.Tmpfs[k],'rw,noexec,nosuid,nodev,size='+m+'m,mode=1777');
 assert.ok((c.Mounts||[]).every(m=>m.Type==='tmpfs'&&['/work','/tmp'].includes(m.Destination)),'unexpected mount');
 return {configurationMatched:true,configurationSha256:hash(createArgs(image,name,nonce,p)),hostIsolationVerified:false};
}
function grade(stdout,nonce){
 assert.ok(sha(nonce)&&Buffer.isBuffer(stdout)&&stdout.length<=16384,'invalid artifact');
 assert.equal(stdout.toString('utf8'),'COSMIC-PROBE-V1 '+nonce+' uid caps nnp seccomp readonly tmpfs network no-host\n','invalid or incomplete probe result');
 return {artifactSha256:require('node:crypto').createHash('sha256').update(stdout).digest('hex'),benignProbePassed:true,independentlyVerified:false};
}
module.exports={createArgs,verifyImage,inspect,grade,label,imagePattern,namePattern};
