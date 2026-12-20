'use strict';
const {collector}=require('./common');
// A successful plain cat of a skill file is evidence of reading, not proof of
// native activation. Shell wrappers, arbitrary command text and final answers
// cannot establish presence or absence of native activation.
function normalize(events,options){
 const c=collector();
 for(const e of events){
  if(e.type==='item.completed'&&e.item?.type==='command_execution'&&e.item.exit_code===0&&e.item.status==='completed'){
   const m=e.item.command?.match(/^cat\s+(?:--\s+)?(?:\.\/)?(?:\.agents|\.claude)\/skills\/([a-z0-9-]+)\/SKILL\.md$/);
   if(m)c.read(m[1]);
  }
  if(e.type==='turn.completed')c.finish(true);
  if(e.type==='turn.failed'||e.type==='error')c.fail();
 }
 // No documented authoritative activation-completeness signal is assumed.
 return c.output({...options,completeCoverage:false});
}
module.exports={normalize};
