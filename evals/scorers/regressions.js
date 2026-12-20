'use strict';
// Only compare matching run settings and trial coverage. Repository/skill
// fingerprint may differ precisely because a candidate description changed.
function compare(b,c){
 for(const key of ['agent','agentVersion','model','datasetSha256','profile','fixtureSha256','settingsSha256','trials'])if(b.run?.[key]==null||b.run[key]!==c.run?.[key])throw Error('incomparable run: '+key);
 const old=new Map(b.report.rows.map(r=>[r.case_id+':'+r.trial,r]));
 const next=new Map(c.report.rows.map(r=>[r.case_id+':'+r.trial,r]));
 if(old.size!==b.report.rows.length||next.size!==c.report.rows.length||old.size!==next.size||[...old.keys()].some(k=>!next.has(k)))throw Error('incomparable trial coverage');
 const regressions=[],improvements=[],inconclusive=[];
 for(const [key,a] of old){const z=next.get(key);if(a.status==='pass'&&z.status==='fail')regressions.push(key);else if(a.status==='fail'&&z.status==='pass')improvements.push(key);else if(!['pass','fail'].includes(a.status)||!['pass','fail'].includes(z.status))inconclusive.push(key);}
 return {regressions,improvements,inconclusive,comparable:old.size};
}
module.exports={compare};
