import test from 'node:test';
import assert from 'node:assert/strict';
import {readLabelPhotos} from '../scan.js';
const file={type:'image/png',size:100};
const opts=(createWorker,events=[])=>({Detector:null,decoder:async()=>({width:10,height:10,close(){}}),loadEngine:async()=>({createWorker}),onDiagnostic:e=>events.push(e),timeouts:{init:100,read:100,decode:100}});
test('D22-01 worker language failure reaches adapter immediately even if vendor startup promise never settles',async()=>{
 const events=[]; let callback=false;
 const err=await readLabelPhotos([file],opts((l,o,c)=>{c.logger({status:'loading language traineddata',progress:.2});if(c.errorHandler){callback=true;c.errorHandler('Network error while fetching language. Response code: 404')}return new Promise(()=>{})},events)).catch(e=>e);
 assert.equal(callback,true);assert.equal(err.code,'OCR_INIT_FAILED');assert.equal(err.diagnostic?.stage,'loading language traineddata');assert.match(err.diagnostic?.detail||'',/404/);assert.ok(events.some(e=>e.stage==='loading language traineddata'));
});
test('D22-02 rejected startup promise retains actual cause and phase',async()=>{const events=[];const err=await readLabelPhotos([file],opts(async(l,o,c)=>{c.logger({status:'loading tesseract core',progress:0});throw 'Failed to load TesseractCore'},events)).catch(e=>e);assert.equal(err.code,'OCR_INIT_FAILED');assert.equal(err.diagnostic?.stage,'loading tesseract core');assert.match(err.diagnostic?.detail||'',/Failed to load TesseractCore/)});
test('D22-03 generic timeout distinguishable from reported worker error',async()=>{const o=opts(()=>new Promise(()=>{}));o.timeouts.init=10;const e=await readLabelPhotos([file],o).catch(e=>e);assert.equal(e.code,'OCR_INIT_FAILED');assert.equal(e.diagnostic?.stage,'starting worker');assert.match(e.diagnostic?.detail||'',/batas waktu/)});
test('D22-04 late worker after reported startup failure is terminated',async()=>{let closed=0;const o=opts((l,o,c)=>{c.errorHandler?.('initialization failed');return new Promise(r=>setTimeout(()=>r({terminate:async()=>closed++}),20))});const e=await readLabelPhotos([file],o).catch(e=>e);assert.equal(e.code,'OCR_INIT_FAILED');await new Promise(r=>setTimeout(r,40));assert.equal(closed,1)});
test('D22-05 successful worker does not leak diagnostic text into recognized label',async()=>{const events=[];let closed=0;const o=opts(async(l,o,c)=>{c.logger({status:'initializing api',progress:1});return {recognize:async()=>({data:{text:'Natrium 380 mg'}}),terminate:async()=>closed++}},events);assert.deepEqual(await readLabelPhotos([file],o),['Natrium 380 mg']);assert.equal(closed,1);assert.ok(events.some(e=>e.stage==='initializing api'))});
