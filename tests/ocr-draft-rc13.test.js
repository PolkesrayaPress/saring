import test from 'node:test';import assert from 'node:assert/strict';import {ocrLabelDraft} from '../ocr-draft.js';
// Reviewed exact parseLabel function from core.js; no application or upstream test execution.
const parseLabel = text => {let candidates=[],ambiguous=false;for(const line of String(text).split(/\r?\n/)){const row=line.trim();if(!/^(?:garam\s*\(\s*natrium\s*\)|natrium(?:\s*\(\s*sodium\s*\))?|sodium(?:\s*\(\s*natrium\s*\))?)(?![\p{L}\p{N}])/iu.test(row))continue;const m=row.match(/^(?:garam\s*\(\s*natrium\s*\)|natrium(?:\s*\(\s*sodium\s*\))?|sodium(?:\s*\(\s*natrium\s*\))?)\s*[:=]?\s*(\d+)\s*mg(?:\s+\d+(?:[.,]\d+)?\s*%)?\s*$/iu);if(!m||Number(m[1])>100000){ambiguous=true;continue;}candidates.push(Number(m[1]));}const unique=[...new Set(candidates)];return {candidates:unique,sodium_mg:!ambiguous&&unique.length===1?unique[0]:null};};
const d=(s,m=1)=>ocrLabelDraft(s,m,parseLabel), empty={sodium_mg:null,grams:null,ml:null,pack:null};
for(const [name,s,m,want] of [
['Indonesian','Takaran saji 30 g\nJumlah sajian per kemasan 2\nNatrium 380 mg\nKalium 200 mg',1,{...empty,sodium_mg:380,grams:30,pack:2}],
['English','Serving size 100 mL\nSodium 80 mg\nPotassium 120 mg',2,{...empty,sodium_mg:80,ml:100}],
['zero','Natrium 0 mg',5,{...empty,sodium_mg:0}],
['dish','Natrium 380 mg',3,empty],['raw','Natrium 380 mg',4,empty],['recipe','Natrium 380 mg',6,empty],
['additive','Natrium benzoat 25 mg',1,empty],['wrong row','Natrium tidak terbaca, kalium 200 mg',1,empty],['columns','Natrium 100 mg 200 mg',1,empty],['duplicate','Natrium 100 mg\nNatrium 100 mg',1,empty],['conflict','Takaran saji 30 g\nTakaran saji 50 g\nJumlah sajian per kemasan 2-3',1,empty],['invalid serving','Takaran saji 30 g 50 g\nJumlah sajian per kemasan 1.200',1,empty],['decimal','Takaran saji 2,5 g\nJumlah sajian per kemasan 1,5',1,{...empty,grams:2.5,pack:1.5}],['empty','',1,empty],['size','x'.repeat(30001),1,empty]])test(name,()=>assert.deepEqual(d(s,m),want));
