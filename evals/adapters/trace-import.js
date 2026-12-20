'use strict';
const {observation}=require('../scorers/routing');
// Explicit operator annotation for clients without a verified native activation
// event. This is a trust boundary, not automatic validation of vendor behavior.
function normalize(events,{caseId,trial=1,completeCoverage=false}={}){
 if(events.length!==1||events[0].type!=='reviewed-observation'||typeof events[0].evidence_ref!=='string'||!events[0].evidence_ref.trim())throw Error('reviewed evidence reference required');
 const e=events[0];
 return observation({case_id:caseId,trial,telemetry:completeCoverage&&e.complete===true?'complete':'partial',activated:e.activated,primary:e.primary??null,decision:e.decision??null,events:[{type:'operator-reviewed',evidence_ref:e.evidence_ref}]});
}
module.exports={normalize};
