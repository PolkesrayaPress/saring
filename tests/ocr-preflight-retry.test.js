import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {EXPECTED_ASSETS,checkOCRAssets} from '../docs/ocr-preflight-retry.js';
const base=new URL('https://example.invalid/saring/');
const digest=async b=>createHash('sha256').update(new Uint8Array(b)).digest('hex');
const fixture=async path=>new Response(await readFile(new URL('../'+path,import.meta.url)),{status:200});
async function run(inject={},options={}){
 const seen=new Map(),progress=[],results=[];
 const rows=await checkOCRAssets({base,digest,retryDelay:0,onAttempt:a=>progress.push(a),onResult:r=>results.push(r),fetcher:async(url,opts)=>{
  assert.equal(url.origin,base.origin);assert.equal(opts.cache,'no-store');assert.equal(opts.redirect,'error');
  const path=url.pathname.slice(base.pathname.length),count=(seen.get(path)||0)+1;seen.set(path,count);
  const response=await inject[path]?.(count,opts);return response||await fixture(path)
 },...options});
 assert.equal(rows.length,8);assert.equal(results.length,8);
 return {rows,seen,progress}
}
const [a,b,c,d,e,f,g,h]=EXPECTED_ASSETS.map(x=>x.path);
const waitForAbort=signal=>new Promise((_,reject)=>{if(signal.aborted)reject(signal.reason);else signal.addEventListener('abort',()=>reject(signal.reason),{once:true})});
test('OCR-PF-01 exact eight hashed assets; default 60/120 second deadlines, no retry',async()=>{
 const {rows,seen,progress}=await run();assert.ok(rows.every(r=>r.status==='MATCH'&&r.attempts.length===1));assert.equal(seen.size,8);assert.equal(progress[0].timeoutMs,60000);assert.equal(progress[2].timeoutMs,120000);
});
test('OCR-PF-02 body timeout retried once with a new signal and same expected hash',async()=>{
 let previous,firstDeadline=true;
 const {rows,progress}=await run({[c]:async(n,opts)=>{if(n===1){previous=opts.signal;return {ok:true,status:200,headers:new Headers(),arrayBuffer:()=>waitForAbort(opts.signal)}}assert.notEqual(opts.signal,previous);assert.ok(previous.aborted)}},{timeoutFor:x=>{if(x.path===c&&firstDeadline){firstDeadline=false;return 30}return 60000}});
 assert.equal(rows[2].status,'MATCH');assert.deepEqual(rows[2].attempts.map(r=>r.status),['TIMEOUT','MATCH']);assert.equal(rows[2].attempts[0].phase,'body');assert.equal(progress.filter(x=>x.path===c).length,2);
});
test('OCR-PF-03 persistent timeout finishes with two attempts, still checks remainder',async()=>{
 const {rows}=await run({[d]:(_,opts)=>waitForAbort(opts.signal)},{timeoutFor:x=>x.path===d?5:60000});
 assert.equal(rows[3].status,'TIMEOUT');assert.equal(rows[3].attempts.length,2);assert.equal(rows[3].attempts[0].phase,'headers');assert.ok(rows.slice(4).every(x=>x.status==='MATCH'));
});
test('OCR-PF-04 temporary network and server failures recover; 404 and mismatch never retry',async()=>{
 const {rows,seen}=await run({[a]:n=>{if(n===1)throw Error('offline')},[b]:n=>n===1?new Response('server unavailable',{status:503}):undefined,[c]:()=>new Response('not found',{status:404}),[d]:()=>new Response('<html>bad</html>')});
 assert.deepEqual(rows.slice(0,4).map(x=>x.status),['MATCH','MATCH','HTTP_ERROR','MISMATCH']);assert.equal(seen.get(a),2);assert.equal(seen.get(b),2);assert.equal(seen.get(c),1);assert.equal(seen.get(d),1);
});
test('OCR-PF-05 hash failure never recovers by accepting bytes or retrying',async()=>{
 const {rows}=await run({}, {digest:()=>{throw Error('unavailable')}});
 assert.ok(rows.every(x=>x.status==='HASH_FAILED'&&x.attempts.length===1));
});
