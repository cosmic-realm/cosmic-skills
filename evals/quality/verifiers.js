'use strict';
// Trusted, pure deterministic reference functions. Never execute candidate code.
const sorted=a=>a.slice().sort();
const ids=(a,p)=>sorted(a.filter(p).map(x=>x.id));
const pair=(a,p,yes,no)=>({[yes]:ids(a,p),[no]:ids(a,x=>!p(x))});
const references={
 'architecture-dependencies':d=>({violations:ids(d.edges,e=>d.layers[e.from]<d.layers[e.to])}),
 'tenant-isolation':d=>({visible:ids(d.rows,r=>r.tenant===d.sessionTenant&&!r.deleted)}),
 'idempotent-ledger':d=>{let balance=d.initial;const applied=[];for(const e of d.events)if(!applied.includes(e.id)){applied.push(e.id);balance+=e.delta;}return {balance,applied};},
 'quota-window':d=>{const counters=new Map(),allowed=[],rejected=[];for(const r of d.requests){const k=JSON.stringify([r.tenant,r.window]),n=counters.get(k)||0;if(n<d.quota){allowed.push(r.id);counters.set(k,n+1);}else rejected.push(r.id);}return {allowed,rejected};},
 'latest-order':d=>{const selected=new Map();for(const r of d.rows.filter(r=>r.status!=='cancelled')){const o=selected.get(r.customer);if(!o||r.time>o.time||r.time===o.time&&r.id<o.id)selected.set(r.customer,r);}return {orders:Object.fromEntries([...selected].map(([k,v])=>[k,v.id]))};},
 'schema-migration':d=>{const counts=new Map();for(const r of d.rows)counts.set(r.external,(counts.get(r.external)||0)+1);const blocked=ids(d.rows,r=>r.external===null||counts.get(r.external)>1);return {ready:blocked.length===0,blocked};},
 'cdc-replay':d=>{const latest=new Map();for(const e of d.events)if(!latest.has(e.key)||latest.get(e.key).seq<e.seq)latest.set(e.key,e);return {state:Object.fromEntries([...latest].filter(([,v])=>v.op!=='delete').map(([k,v])=>[k,v.value]))};},
 'request-race':d=>{const active=Math.max(...d.requests.filter(x=>!d.cancelled.includes(x)));const r=d.responses.filter(x=>x.seq===active).at(-1);return {state:r?.status||'loading',value:r?.value??null};},
 'form-errors':d=>({invalid:ids(d.forms,f=>!f.name.trim()||!Number.isInteger(f.quantity)||f.quantity<d.min||f.quantity>d.max||f.consent!==true)}),
 'a11y-controls':d=>({violations:ids(d.controls,c=>c.interactive&&(!c.name.trim()||!c.keyboard))}),
 'boundary-suite':d=>({values:[...new Set([d.min-1,d.min,d.min+1,d.max-1,d.max,d.max+1])].sort((a,b)=>a-b)}),
 'test-selection':d=>{const changed=new Set(d.changed);let size;do{size=changed.size;for(const [name,deps] of Object.entries(d.dependencies))if(deps.some(x=>changed.has(x)))changed.add(name);}while(changed.size!==size);return {selected:ids(d.tests,t=>t.smoke||changed.has(t.component))};},
 'contract-compat':d=>({breaking:sorted([...new Set([...Object.keys(d.before.required).filter(k=>d.before.required[k]!==d.after.required[k]),...Object.keys(d.after.required).filter(k=>!(k in d.before.required))])])}),
 'canary-gate':d=>{const violations=ids(d.observations,o=>o.samples<d.threshold.samples||o.errorPct>d.threshold.errorPct||o.p95Ms>d.threshold.p95Ms);return {promote:violations.length===0,violations};},
 'slo-budget':d=>{const allowedFailures=Math.floor(d.total*(1000-d.targetPerMille)/1000),remaining=allowedFailures-d.observedFailures;return {allowedFailures,remaining,freeze:remaining<=0};},
 'restore-selection':d=>{const b=d.backups.filter(x=>x.verified&&x.time<=d.target).sort((a,b)=>b.time-a.time||(a.id<b.id?-1:1))[0];return {backup:b?.id??null,withinRpo:!!b&&d.target-b.time<=d.maxAge};},
 'least-privilege':d=>pair(d.requests,r=>r.tenant===r.resourceTenant&&Object.hasOwn(d.roles,r.role)&&d.roles[r.role].includes(r.action),'allowed','denied'),
 'webhook-replay':d=>{const accepted=[],rejected=[];for(const e of d.events){if(e.signatureVerified===true&&Math.abs(e.time-d.now)<=d.maxSkew&&!accepted.includes(e.id))accepted.push(e.id);else rejected.push(e.id);}return {accepted,rejected};},
 'redaction-policy':d=>({records:d.records.map(r=>Object.fromEntries(d.allowedFields.filter(k=>Object.hasOwn(r,k)).map(k=>[k,r[k]])))}),
 'retrieval-metrics':d=>({queries:Object.fromEntries(d.queries.map(q=>[q.id,{hits:[...new Set(q.ranked)].slice(0,d.k).filter(x=>q.relevant.includes(x)).length,relevant:new Set(q.relevant).size}]))}),
 'agent-checkpoints':d=>{const done=new Set(d.steps.filter(s=>s.status==='completed').map(s=>s.id));return {resume:ids(d.steps,s=>!done.has(s.id)&&s.deps.every(x=>done.has(x)))};},
 'tool-policy':d=>pair(d.calls,c=>d.allowlist.includes(c.tool)&&c.origin==='trusted'&&(c.tool!=='write'||c.approved===true),'allowed','blocked'),
 'change-evidence':d=>{const unverified=ids(d.checks,c=>c.required&&(c.status!=='passed'||!c.evidence.trim()));return {releaseReady:unverified.length===0,unverified};},
 'source-evidence':d=>pair(d.claims,c=>c.official===true&&c.installed===c.documented&&!!c.evidence.trim(),'verified','unverified')
};
module.exports={references};
