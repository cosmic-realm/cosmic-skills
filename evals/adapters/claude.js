'use strict';
const {collector}=require('./common');
function normalize(events,options){
 const c=collector();
 for(const e of events){
  for(const item of Array.isArray(e.message?.content)?e.message.content:[]){
   if(e.type==='assistant'&&item.type==='tool_use'&&item.name==='Skill')c.request(item.id,item.input?.skill);
   if(e.type==='user'&&item.type==='tool_result')c.result(item.tool_use_id,item.is_error===false||item.is_error===undefined);
  }
  if(e.type==='result')c.finish(e.subtype==='success'&&e.is_error!==true);
 }
 return c.output(options);
}
module.exports={normalize};
