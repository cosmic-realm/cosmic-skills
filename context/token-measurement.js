'use strict';
// Optional independently measured local-tokenizer or provider telemetry import.
// This module never invokes a tokenizer executable or API, downloads artifacts,
// or assumes counts from a different encoding are interchangeable.
function nonnegative(value){return Number.isSafeInteger(value)&&value>=0;}
function validateImportedCounts(data,registry){
 if(!data||data.schema_version!==1||data.kind!=='external-local-tokenizer-counts'||typeof data.tokenizer!=='string'||!data.tokenizer.trim()||typeof data.version!=='string'||!data.version.trim()||typeof data.encoding!=='string'||!data.encoding.trim()||! /^[a-f0-9]{64}$/.test(data.artifact_sha256)||!Array.isArray(data.skills))throw Error('invalid tokenizer count envelope');
 const rows=new Map(registry.skills.map(r=>[r.name,r])),seen=new Set();
 for(const r of data.skills){
  const current=rows.get(r.name);
  if(!current||seen.has(r.name)||r.source_sha256!==current.source_sha256||r.metadata_sha256!==current.metadata_sha256||r.body_sha256!==current.body_sha256||
   !nonnegative(r.metadataTokens)||!nonnegative(r.bodyTokens)||!r.metadataTokens||!r.bodyTokens)throw Error('stale or malformed tokenizer count: '+r.name);
  seen.add(r.name);
 }
 if(seen.size!==rows.size)throw Error('tokenizer counts must cover every skill');
 return {kind:'imported-unverified-local-counts',tokenizer:data.tokenizer,version:data.version,encoding:data.encoding,artifact_sha256:data.artifact_sha256,skills:data.skills.length,metadataTokens:data.skills.reduce((a,r)=>a+r.metadataTokens,0),bodyTokens:data.skills.reduce((a,r)=>a+r.bodyTokens,0),limitations:'Artifact identity is declared by the operator; no execution or authenticity attestation.'};
}
function usage(record){
 if(!record||record.schema_version!==1||record.kind!=='operator-imported-usage'||!['agent','agentVersion','model','case_id','evidence_ref'].every(k=>typeof record[k]==='string'&&record[k].trim())||!['inputTokens','outputTokens','cachedInputTokens'].every(k=>nonnegative(record[k]))||record.cachedInputTokens>record.inputTokens)throw Error('invalid imported usage');
 return {kind:record.kind,agent:record.agent,agentVersion:record.agentVersion,model:record.model,case_id:record.case_id,inputTokens:record.inputTokens,outputTokens:record.outputTokens,cachedInputTokens:record.cachedInputTokens,uncachedInputTokens:record.inputTokens-record.cachedInputTokens,verified:false};
}
module.exports={validateImportedCounts,usage};
