import fs from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const root=process.env.SARING_ROOT || new URL('..',import.meta.url).pathname;
const core=fs.readFileSync(root+'/core.js','utf8');
// Read and execute only the reviewed pure OCR helper, not app boot or archived tests.
const line=core.split('\n').find(x=>x.startsWith('export function parseLabel('));
assert.ok(line);
const parse=vm.runInNewContext(line.replace('export function parseLabel','(function parseLabel')+')');
const cases=[['Natrium 380 mg',380],['Sodium 0mg',0],['Garam (Natrium) 210 mg 14%',210],['Natrium: 120 mg 6%',120],['Natrium 120 mg\nSodium 120 mg',120],['Natrium 1.200 mg',null],['Natrium 120 mg 760 mg',null],['Natrium −120 mg',null],['Natrium 10–20 mg',null],['Natrium <5 mg',null],['Natrium 1 200 mg',null],['Natrium 1e3 mg',null],['Natrium 120 mg\nSodium 1,200 mg',null],['Natrium tidak terbaca, kalium 200 mg',null],['Natrium benzoat 25 mg',null],['Besi 20 mg, natrium tidak terbaca',null],['Natrium 10% kalium 300 mg',null],['Natrium 0 mg kalium 100 mg',null],['Natrium 200 mg / 100 g',null],['Natrium 120 mg\nNatrium tidak terbaca',null]];
for(const [text,expected] of cases)test('OCR '+text.replace(/\n/g,' / '),()=>assert.equal(parse(text).sodium_mg,expected));
const app=fs.readFileSync(root+'/app.js','utf8');
const vision=app.slice(app.indexOf('function vision(){'),app.indexOf('\nfunction ',app.indexOf('function vision(){')+1));
// Static guards for actual wiring; not a browser test.
test('vision blank basis and unit at entry',()=>{assert.ok(vision.includes("[['','Pilih dasar angka'],...basisOpts]"));assert.ok(vision.includes("[['','Pilih satuan jumlah'],...unitOpts]"));});
test('context reset handler wired for both changes',()=>{assert.match(vision,/\$\('#mode'\)\.onchange=\(\)=>\{help\(\);resetVisionContext\(\)/);assert.match(vision,/\$\('#photos'\)\.onchange=\(\)=>\{clearOcr\(\);resetVisionContext\(\)/);});
test('AI import resets old basis, amount and context before filling',()=>{assert.match(vision,/assertImportMode\([^\n]+?;help\(\);resetVisionContext\(\{keepJSON:true\}\);/);});
test('raw edits invalidate old basis and unit',()=>{assert.match(vision,/rawField\.addEventListener\('input',\(\)=>\{clearLabelHints\(\);clearVisionBasis\(\)/);});
const reset=vision.match(/const clearVisionBasis=\(\)=>\{[^\n]+\};\nconst resetVisionContext=\([^\n]+\n/);
test('reset fixture old identity, all numerics and confirmations cleared, preserve amount default and JSON only on import',()=>{
 assert.ok(reset,'reset functions missing');const ids=['name','na','basis','unit','amount','ingredients','servingSize','servingMl','pack','energy','protein','fat','carb','sugar','raw','json','confirmed','out','ocrout','jsonout'];
 for(const keepJSON of [false,true]){const fields=Object.fromEntries(ids.map(id=>[id,{value:'STALE',checked:true,hidden:false,textContent:'STALE'}]));let ctx=vm.createContext({$:s=>fields[s.slice(1)]});vm.runInContext('let last={old:true};\n'+reset[0]+'\nresetVisionContext({keepJSON:'+keepJSON+'}); globalThis.resultLast=last;',ctx);for(const id of ids.filter(x=>!['amount','json','confirmed','out','ocrout','jsonout'].includes(x)))assert.equal(fields[id].value,'',id);assert.equal(fields.amount.value,'1');assert.equal(fields.json.value,keepJSON?'STALE':'');assert.equal(fields.confirmed.checked,false);assert.equal(fields.out.hidden,true);assert.equal(ctx.resultLast,null);}
});
// Reviewed deterministic module (no imports/network/DOM), execute only pure exported function declarations in VM.
const C=vm.runInNewContext(core.replace(/\bexport\s+/g,'')+'\n({num,sodium,total,reformulate,aiRecord,diaryRecord})');
test('numeric 380 mg x 2 servings',()=>assert.equal(C.sodium(380,'serving',2,'serving'),760));
test('numeric 250 mg/100g x 60g',()=>assert.equal(C.sodium(250,'100g',60,'g'),150));
test('numeric 80 mg/100ml x 250ml',()=>assert.equal(C.sodium(80,'100ml',250,'ml'),200));
test('numeric true zero and unknown separate',()=>{assert.equal(C.sodium(0,'100g',60,'g'),0);assert.equal(C.sodium(null,'100g',60,'g'),null);assert.equal(C.total([100,null]).total,null)});
test('numeric wrong unit and blank basis rejected',()=>{assert.throws(()=>C.sodium(200,'100g',50,'ml'));assert.throws(()=>C.sodium(200,'',1,''));});
test('AI photo-only mode cannot import nutrient/takaran data',()=>{for(const mode of [3,4,6]){const r=C.aiRecord({schema_version:'1.0',mode,name:'Sintetis',basis:'serving',nutrition:{sodium_mg:300,energy_kcal:200,protein_g:20},serving_size_g:50,serving_size_ml:10,servings_per_package:2});assert.ok(Object.values(r.nutrition).every(x=>x===null));for(const k of ['basis','serving_size_g','serving_size_ml','servings_per_package'])assert.equal(r[k],null);assert.equal(r.confirmed,false)}});
test('AI label no basis rejects, explicit zero preserved',()=>{assert.throws(()=>C.aiRecord({schema_version:'1.0',mode:1,name:'Sintetis',nutrition:{energy_kcal:20}}));assert.equal(C.aiRecord({schema_version:'1.0',mode:1,name:'Sintetis',basis:'serving',nutrition:{sodium_mg:0}}).nutrition.sodium_mg,0)});
test('recipe unknown blocks total, actual zero contributes zero',()=>{const r=C.reformulate([{value:null,basis:'g',unit:'g',before:2,after:0}],2);assert.equal(r.perBefore,null);assert.equal(r.perAfter,0)});
