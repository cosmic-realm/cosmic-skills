'use strict';
const {collector}=require('./common');
// Native streaming JSON events, matched by tool_id; no self-reported activation.
function normalize(events,options){
 const c=collector();
 for(const e of events){
  if(e.type==='tool_use'&&e.tool_name==='activate_skill')c.request(e.tool_id,e.parameters?.name);
  if(e.type==='tool_result')c.result(e.tool_id,e.status==='success');
  if(e.type==='result')c.finish(e.status==='success');
  if(e.type==='error'&&e.severity==='fatal')c.fail();
 }
 return c.output(options);
}
module.exports={normalize};
