'use strict';
const {assert,exact,integer,sha}=require('../pilot/common');
function reconcile(record,limit){
 exact(record,['requestId','complete','inputTokens','outputTokens','reasoningTokens','totalTokens','billedMicroUsd']);
 assert.ok(sha(record.requestId)&&record.complete===true,'unknown usage');
 for(const k of ['inputTokens','outputTokens','reasoningTokens','totalTokens','billedMicroUsd'])assert.ok(integer(record[k],0,Number.MAX_SAFE_INTEGER),'invalid usage');
 assert.ok(record.reasoningTokens<=record.outputTokens&&record.totalTokens===record.inputTokens+record.outputTokens&&record.totalTokens<=limit,'usage exceeds reservation or inconsistent totals');
 return {input:record.inputTokens,output:record.outputTokens,tokens:record.totalTokens,billed:record.billedMicroUsd};
}
function charge(rates,input,output){const n=BigInt(rates.input)*BigInt(input)+BigInt(rates.output)*BigInt(output);const c=Number((n+999999n)/1000000n)+rates.other;assert.ok(Number.isSafeInteger(c));return c;}
module.exports={reconcile,charge};
