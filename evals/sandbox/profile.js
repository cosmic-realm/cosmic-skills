'use strict';
const {assert,exact,integer}=require('../pilot/common');
const MiB=1048576;
const laptop=Object.freeze({cpu:1,memoryMiB:1024,pids:64,workMiB:256,tmpMiB:64,timeoutMs:120000,maxOutputBytes:16384,concurrency:1});
function limits(p=laptop){
 exact(p,Object.keys(laptop));assert.equal(p.concurrency,1);
 for(const k of Object.keys(laptop))assert.ok(integer(p[k],1,laptop[k]),'invalid resource limit: '+k);
 assert.ok(p.memoryMiB>=128&&p.workMiB+p.tmpMiB<=p.memoryMiB/2,'tmpfs exceeds RAM envelope');return {...p};
}
const endpoints=new Set(['unix:///var/run/docker.sock','npipe:////./pipe/docker_engine','npipe:////./pipe/dockerDesktopLinuxEngine']);
function preflight(endpoint,info,p=laptop){
 limits(p);assert.ok(endpoints.has(endpoint),'non-local Docker endpoint rejected');
 assert.equal(info.OSType,'linux');assert.ok(integer(info.NCPU,2,512)&&info.NCPU>p.cpu&&integer(info.MemTotal,2*1024*MiB,Number.MAX_SAFE_INTEGER)&&info.MemTotal>=2*p.memoryMiB*MiB,'insufficient daemon resources');
 assert.ok(Array.isArray(info.SecurityOptions)&&info.SecurityOptions.some(x=>typeof x==='string'&&x.startsWith('name=seccomp')&&!x.includes('unconfined')),'seccomp unavailable');
 assert.ok(info.MemoryLimit===true&&info.SwapLimit===true&&info.CPUShares===true&&info.CPUCfsQuota===true&&info.PidsLimit===true,'daemon resource limits unavailable');
 return {linux:true,logicalCpus:info.NCPU,memoryMiB:Math.floor(info.MemTotal/MiB),seccompReported:true,localEndpoint:true,hostSecurityVerified:false};
}
module.exports={laptop,limits,preflight,MiB,endpoints};
