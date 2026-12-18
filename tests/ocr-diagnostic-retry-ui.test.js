import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {labelTableDraft} from '../ocr-table.js';
import {ingredientLabelDraft} from '../ocr-ingredients.js';
import {nutritionLabelDraft} from '../ocr-draft.js';
import {parseLabel,detect} from '../core.js';
const source=(await readFile(new URL('../docs/ocr-check-design2.7-diagnostic1.js',import.meta.url),'utf8')).replace(/^import .*;\n/gm,'');
const texts=[
 'INFORMASI NILAI GIZI\nTakaran saji 30 g\nJumlah sajian per kemasan 2\nNatrium 380 mg\nKalium 200 mg',
 'NUTRITION INFORMATION\nServing size 100 mL\nSodium 80 mg\nPotassium 120 mg',
 'INFORMASI NILAI GIZI\nTakaran saji 40 g\nJumlah sajian per kemasan 2\nEnergi Total 180 kkal\nProtein 4 g\nLemak Total 6 g\nLemak Jenuh 2 g\nKarbohidrat Total 27 g\nGula 5 g\nNatrium 260 mg',
 'KOMPOSISI\nTepung terigu, minyak nabati,\ngaram, MSG (INS 621),\nnatrium benzoat (INS 211).\nInformasi Alergen: gandum',
 'INFORMASI NILAI GIZI\nPer sajian Per 100 g %AKG\nNatrium 300 mg 1000 mg 13%\nProtein 3 g 10 g 5%\nGula 6 g 20 g 12%'
];
async function execute({bad=false,readError=false,values=texts}={}){
 const btn={},status={},out={};let readCount=0,fetchCount=0,attemptSeen=false;
 const sandbox={document:{querySelector:s=>({'#run':btn,'#status':status,'#result':out}[s])},isSecureContext:true,Worker:function(){},WebAssembly:{},File,
  labelTableDraft,ingredientLabelDraft,nutritionLabelDraft,parseLabel,detect,
  checkOCRAssets:async({onAttempt,onResult})=>{
   const result=Array.from({length:8},(_,i)=>({path:'asset'+i,status:bad&&i===2?'TIMEOUT':'MATCH'}));
   for(let i=0;i<8;i++){onAttempt({path:result[i].path,index:i+1,total:8,attempt:1,maxAttempts:2,timeoutMs:120000});attemptSeen ||= status.textContent.includes('percobaan 1/2');onResult(result[i])}return result
  },
  fetch:async()=>{fetchCount++;return new Response('synthetic')},
  readLabelPhotos:async()=>{readCount++;if(readError)throw Error('worker failed');return values}
 };
 vm.runInNewContext(source,sandbox);await btn.onclick();
 return {report:JSON.parse(out.textContent),status:status.textContent,readCount,fetchCount,attemptSeen,disabled:btn.disabled};
}
test('OCR-DIAG-01 unverified assets prevent reading and fixture requests',async()=>{
 const r=await execute({bad:true});assert.equal(r.report.phase,'preflight_failed');assert.equal(r.report.assets.length,8);assert.equal(r.readCount,0);assert.equal(r.fetchCount,0);assert.ok(r.attemptSeen);assert.equal(r.disabled,false);
});
test('OCR-DIAG-02 verified assets lead to all five synthetic comparisons and final pass',async()=>{
 const r=await execute();assert.equal(r.readCount,1);assert.equal(r.fetchCount,5);assert.equal(r.report.phase,'completed');assert.ok(r.report.matches.every(Boolean)&&r.report.draftMatches.every(Boolean)&&r.report.tableMatch&&r.report.ingredientMatch);assert.match(r.status,/^LULUS/);assert.equal(r.disabled,false);
});
test('OCR-DIAG-03 verified assets do not hide a subsequent engine failure',async()=>{
 const r=await execute({readError:true});assert.equal(r.report.phase,'error');assert.equal(r.report.failedPhase,'ocr');assert.match(r.status,/Uji gagal/);assert.equal(r.disabled,false);
});
test('OCR-DIAG-04 wrong table result cannot produce success',async()=>{
 const r=await execute({values:texts.map((v,i)=>i===4?v.replace('300 mg','301 mg'):v)});assert.equal(r.report.tableMatch,false);assert.match(r.status,/^BELUM LULUS/);
});
