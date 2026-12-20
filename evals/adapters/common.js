'use strict';
const {byName}=require('../lib/catalog');
function collector(){
  const pending=new Map(),events=[],activated=new Set();
  let invalid=false,finished=false;
  return {
    request(id,name){if(typeof id!=='string'||!byName.has(name))return;if(pending.has(id)){invalid=true;return;} pending.set(id,name);events.push({type:'attempt',skill:name});},
    result(id,success){const name=pending.get(id);if(!name)return;pending.delete(id);events.push({type:success?'activation':'failed-attempt',skill:name});if(success)activated.add(name);},
    read(name){if(byName.has(name))events.push({type:'file-read',skill:name});},
    finish(ok){finished=Boolean(ok);if(!ok)invalid=true;},
    fail(){invalid=true;},
    output({caseId,trial=1,completeCoverage=false}={}){
      return {case_id:caseId,trial,telemetry:invalid?'invalid':finished&&completeCoverage&&!pending.size?'complete':events.length?'partial':'unobservable',activated:[...activated].sort(),events};
    }
  };
}
module.exports={collector};
