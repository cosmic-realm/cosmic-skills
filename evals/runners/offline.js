'use strict';
const {loadCases,validate}=require('../lib/dataset');
const {rank}=require('../lib/catalog');
const {report}=require('../scorers/routing');
// Lexical ranking is explicitly diagnostic, never activation evidence.
function diagnose(cases=loadCases()){
 const positives=cases.filter(c=>c.kind==='positive');
 let top1=0,top3=0,top5=0;
 for(const c of positives){const results=rank(c.prompt).filter(r=>r.score>0).map(r=>r.skill);const i=results.indexOf(c.focus);if(i===0)top1++;if(i>=0&&i<3)top3++;if(i>=0&&i<5)top5++;}
 return {method:'token-overlap-diagnostic-not-agent-accuracy',total:positives.length,top1,top3,top5};
}
module.exports={validate,diagnose,report};
