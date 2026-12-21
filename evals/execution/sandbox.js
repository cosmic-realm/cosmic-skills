'use strict';
const {assert,exact,sha,hash,integer,bounded}=require('../pilot/common');
const {verifyPlan}=require('../pilot/planning');
// Produces a restrictive proposal only. Never invokes a shell, daemon or agent.
function pin(p,m,a){
 verifyPlan(p,m);
 exact(a,['image','agentBinarySha256','graderSha256','runtimeVersion','settingsSha256','permissionsSha256','environmentSha256']);
 assert.match(a.image,/^[a-z0-9][a-z0-9./_-]{0,150}@sha256:[a-f0-9]{64}$/);
 assert.ok([a.agentBinarySha256,a.graderSha256].every(sha)&&bounded(a.runtimeVersion,80));
 for(const k of ['settingsSha256','permissionsSha256','environmentSha256'])assert.equal(a[k],p.configuration[k]);
 return {configurationSha256:hash(p.configuration),runtimePinSha256:hash(a),executionAllowed:false};
}
function proposal(p,m,a,limits){
 const binding=pin(p,m,a);
 exact(limits,['cpu','memoryMiB','diskMiB','pids','timeoutMs']);
 assert.ok(integer(limits.cpu,1,4)&&integer(limits.memoryMiB,128,4096)&&integer(limits.diskMiB,64,1024)&&integer(limits.pids,1,64)&&integer(limits.timeoutMs,1,p.configuration.budget.maxTimeoutMs));
 // Fixed entrypoint for a future offline probe image, not an agent launcher.
 const args=['run','--rm','--pull=never','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--user=65534:65534','--ipc=none','--pids-limit='+limits.pids,'--cpus='+limits.cpu,'--memory='+limits.memoryMiB+'m','--memory-swap='+limits.memoryMiB+'m','--tmpfs=/tmp:rw,noexec,nosuid,nodev,size='+limits.diskMiB+'m','--entrypoint=/cosmic-offline-probe',a.image];
 return {...binding,args,timeoutMs:limits.timeoutMs,hostIsolationVerified:false,executionAllowed:false,missing:['trusted-image-and-daemon','real-isolation-probes','external-grader','provider-broker','supervisor-kill-and-cleanup']};
}
module.exports={pin,proposal};
