'use strict';
const {agents}=require('../registry/agents.json');
const capabilities={
 codex:{discovery:'version-dependent',notes:'CLI 0.176.0+ defaults to name/location; older or configured clients can include descriptions.',source:'https://developers.openai.com/codex/skills'},
 claude:{discovery:'description-budget-dependent',notes:'Metadata listing can truncate descriptions; compaction may drop older skill bodies.',source:'https://code.claude.com/docs/en/skills'},
 gemini:{discovery:'name-description',notes:'Instructions loaded on activation; resources on demand.',source:'https://geminicli.com/docs/cli/skills/'},
 antigravity:{discovery:'name-description-budget-dependent',notes:'20,000-token customization budget is shared; preloaded body maximum 24,000 bytes.',source:'https://antigravity.google/docs/skills/'},
 cursor:{discovery:'surface-dependent',notes:'Local Agents Window supports metadata and optional path scope; actual serialization unverified.',source:'https://cursor.com/docs/context/skills'},
 copilot:{discovery:'surface-dependent',notes:'CLI, IDE and cloud surfaces differ; exact metadata serialization unverified.',source:'https://docs.github.com/en/copilot/concepts/customizations/agent-skills'}
};
function agentProfile(id){if(!Object.hasOwn(agents,id)||!Object.hasOwn(capabilities,id))throw Error('unknown agent: '+id);return {id,surfaces:agents[id].surfaces,...capabilities[id],nativeDiscoveryVerified:false};}
module.exports={agentProfile};
