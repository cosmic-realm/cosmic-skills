'use strict';
const adapters={codex:require('./codex'),claude:require('./claude'),gemini:require('./gemini'),antigravity:require('./trace-import'),manual:require('./trace-import')};
function normalize(agent,events,options){
 if(!Object.hasOwn(adapters,agent))throw Error('unsupported evaluation adapter: '+agent);
 return adapters[agent].normalize(events,options);
}
module.exports={normalize,agents:Object.keys(adapters)};
