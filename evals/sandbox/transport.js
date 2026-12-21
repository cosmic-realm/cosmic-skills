'use strict';
const {spawn,spawnSync}=require('node:child_process');
const {assert}=require('../pilot/common');
const {endpoints,preflight}=require('./profile');
// Exclude provider credentials, DOCKER_HOST/CONTEXT/CONFIG and proxy overrides.
function cleanEnv(env=process.env){
 const allow=new Set(['PATH','PATHEXT','SYSTEMROOT','WINDIR','HOME','USERPROFILE','APPDATA','LOCALAPPDATA','TEMP','TMP','TMPDIR','LANG','LC_ALL']);
 return Object.fromEntries(Object.entries(env).filter(([k])=>allow.has(k.toUpperCase())));
}
function transport(endpoint,env=cleanEnv()){
 assert.ok(endpoints.has(endpoint),'local endpoint required');
 const prefix=['--host='+endpoint];
 function call(args,{input,timeoutMs=20000,maxBuffer=1024*1024}={}){
  const r=spawnSync('docker',[...prefix,...args],{env,encoding:null,windowsHide:true,shell:false,input,timeout:timeoutMs,maxBuffer,killSignal:'SIGKILL'});
  assert.ok(!r.error&&r.status===0,'Docker operation failed: '+args.slice(0,2).join(' ')+' ('+(r.error?(r.error.code||r.error.message):'exit '+r.status)+')');return r.stdout;
 }
 function attached(args,input,p,onSample){
  return new Promise((resolve,reject)=>{
   const proc=spawn('docker',[...prefix,...args],{env,windowsHide:true,shell:false,stdio:['pipe','pipe','pipe']});
   let stdout=[],bytes=0,failed=null,finished=false,samples=0,monitorBusy=false,activeMonitor=null,monitorKill=null;
   function fail(message){if(!failed)failed=Error(message);proc.kill('SIGKILL');}
   function stopMonitor(){clearTimeout(monitorKill);monitorKill=null;if(activeMonitor){activeMonitor.kill('SIGKILL');activeMonitor=null;}monitorBusy=false;}
   const deadline=setTimeout(()=>fail('sandbox wall-clock timeout'),p.timeoutMs);
   // Only numeric resource counters are retained; no raw Docker stats or logs.
   const timer=setInterval(()=>{
    if(finished||monitorBusy)return;monitorBusy=true;
    const monitor=spawn('docker',[...prefix,'container','stats','--no-stream','--format','{{json .}}',args.at(-1)],{env,windowsHide:true,shell:false,stdio:['ignore','pipe','ignore']});
    let buf='',bad=false;const kill=setTimeout(()=>{bad=true;monitor.kill('SIGKILL');},3000);
    activeMonitor=monitor;monitorKill=kill;
    monitor.stdout.on('data',c=>{buf+=c.toString();if(buf.length>16384){bad=true;monitor.kill('SIGKILL');}});
    monitor.on('error',()=>{bad=true;clearTimeout(kill);if(activeMonitor===monitor){activeMonitor=null;monitorKill=null;}monitorBusy=false;});
    monitor.on('close',code=>{clearTimeout(kill);if(activeMonitor===monitor){activeMonitor=null;monitorKill=null;}monitorBusy=false;if(!finished&&!bad&&code===0)try{onSample(JSON.parse(buf));samples++;}catch{fail('invalid resource sample');}});
   },150);
   function chunk(c,isStdout){bytes+=c.length;if(bytes>p.maxOutputBytes)return fail('sandbox output limit');if(isStdout)stdout.push(c);else if(c.length)fail('unexpected sandbox stderr');}
   proc.stdout.on('data',c=>chunk(c,true));proc.stderr.on('data',c=>chunk(c,false));
   proc.stdin.on('error',()=>fail('sandbox input failed'));
   proc.on('error',()=>fail('sandbox process failed'));
   proc.on('close',(code,signal)=>{finished=true;clearTimeout(deadline);clearInterval(timer);stopMonitor();if(failed||code!==0||signal)reject(failed||Error('sandbox process failed'));else resolve({stdout:Buffer.concat(stdout),samples});});
   proc.stdin.end(input);
  });
 }
 return {call,attached};
}
function localPreflight(endpoint,p){
 const t=transport(endpoint),info=JSON.parse(t.call(['info','--format','{{json .}}']).toString());return {t,info:preflight(endpoint,info,p)};
}
module.exports={cleanEnv,transport,localPreflight};
