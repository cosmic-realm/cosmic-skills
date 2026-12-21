'use strict';
// Strict reader for the regular-file USTAR subset emitted by npm pack here.
// No extraction, links, PAX extensions, special entries or unbounded decompression.
const {gunzipSync}=require('node:zlib');
const assert=require('node:assert/strict');
const {validPath,hash}=require('./policy');
const zero=b=>b.every(v=>v===0);
const str=b=>b.subarray(0,b.indexOf(0)===-1?b.length:b.indexOf(0)).toString('utf8');
function oct(b){const s=str(b).trim();assert.match(s,/^[0-7]+$/,'invalid tar number');return parseInt(s,8);}
function inspect(bytes){
  assert.ok(bytes.length<=16*1024*1024,'archive too large');
  const tar=gunzipSync(bytes,{maxOutputLength:32*1024*1024}), entries=new Map(), folded=new Set();
  let i=0;
  for(;i+512<=tar.length;){
    const h=tar.subarray(i,i+512);
    if(zero(h)){assert.ok(tar.length-i>=1024&&zero(tar.subarray(i)),'invalid tar terminator');return entries;}
    const sum=h.reduce((s,b,j)=>s+(j>=148&&j<156?32:b),0);
    assert.equal(oct(h.subarray(148,156)),sum,'tar header checksum mismatch');
    assert.ok(h[156]===48||h[156]===0,'unsupported tar entry type');
    assert.ok(zero(h.subarray(157,257)),'unexpected link target');
    const prefix=str(h.subarray(345,500)),name=(prefix?prefix+'/':'')+str(h.subarray(0,100));
    assert.ok(name.startsWith('package/'),'invalid package root');
    const p=name.slice(8);assert.ok(validPath(p),'unsafe archive path: '+p);
    assert.ok(!folded.has(p.toLowerCase()),'duplicate archive entry');folded.add(p.toLowerCase());
    const size=oct(h.subarray(124,136));assert.ok(Number.isSafeInteger(size)&&size<=tar.length-i-512,'invalid entry length');
    const begin=i+512,end=begin+size;
    entries.set(p,{size,sha256:hash(tar.subarray(begin,end))});
    i=begin+Math.ceil(size/512)*512;
  }
  throw Error('missing tar terminator');
}
function verifyEntries(bytes,expected){
  const actual=inspect(bytes);
  assert.deepEqual([...actual.keys()].sort(),Object.keys(expected).sort(),'archive files differ from allowlist');
  for(const [p,v] of actual)assert.deepEqual(v,expected[p],'archive content mismatch: '+p);
  return actual.size;
}
module.exports={inspect,verifyEntries};
