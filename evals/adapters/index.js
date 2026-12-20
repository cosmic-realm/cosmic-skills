'use strict';
const adapters={codex:require('./codex'),claude:require('./claude'),gemini:require('./gemini'),antigravity:require('./trace-import'),cursor:require('./trace-import'),copilot:require('./trace-import'),manual:require('./trace-import')};
function normalize(agent,events,options){
 if(!Object.hasOwn(adapters,agent))throw Error('unsupported evaluation adapter: '+agent);
 return adapters[agent].normalize(events,options);
}
function capabilities(agent) {
 const profile=require('../../registry/agents.json').agents[agent];
 if(!Object.hasOwn(adapters,agent))throw Error('unsupported evaluation adapter: '+agent);
 return {agent,surfaces:profile?.surfaces||['operator review'],activationEvidence:['cursor','copilot','antigravity','manual'].includes(agent)?'operator-reviewed-only':'adapter-events',nativeActivationVerified:false,liveExecution:false};
}
module.exports={normalize,capabilities,agents:Object.keys(adapters)};
