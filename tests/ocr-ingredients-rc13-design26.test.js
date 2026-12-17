import test from 'node:test';
import assert from 'node:assert/strict';
import {ingredientLabelDraft as parse} from '../ocr-ingredients.js';
import {detect,parseLabel} from '../core.js';
import {nutritionLabelDraft} from '../ocr-draft.js';
const d=(s,m=1)=>parse(s,m,detect);
const msg='MSG / INS 621',salt='Garam / salt / NaCl',benzoate='Natrium benzoat / INS 211';
const cases=[
 ['inline ID','Komposisi: Tepung terigu, garam, MSG.','candidate','Tepung terigu, garam, MSG.',[salt,msg]],
 ['heading next line','Komposisi\nGaram, gula','candidate','Garam, gula',[salt]],
 ['English','Ingredients: Wheat flour, salt, sodium benzoate (INS 211).','candidate','Wheat flour, salt, sodium benzoate (INS 211).',[salt,benzoate]],
 ['multiline punctuation','Komposisi: Tepung terigu,\nminyak nabati, garam,\nMSG (INS 621).\nInformasi Nilai Gizi\nNatrium 380 mg','candidate','Tepung terigu,\nminyak nabati, garam,\nMSG (INS 621).',[salt,msg]],
 ['allergen boundary','Komposisi: Tepung, garam.\nMengandung alergen: gandum','candidate','Tepung, garam.',[salt]],
 ['manufacturer boundary','Ingredients: Sugar, salt.\nManufactured by Example','candidate','Sugar, salt.',[salt]],
 ['nutrient boundary','Komposisi: Garam, gula\nNatrium 380 mg','candidate','Garam, gula',[salt]],
 ['no heading','Natrium 380 mg\nGaram','not_found','',[]],
 ['multiple headings','Komposisi: Garam\nIngredients: Salt','ambiguous','',[]],
 ['heading absent content','Komposisi\nInformasi nilai gizi','not_found','',[]],
 ['no colon inline','Komposisi Garam, gula','not_found','',[]],
 ['unmarked wrap','Komposisi: Tepung terigu\nminyak nabati, garam','ambiguous','',[]],
 ['trailing comma','Komposisi: Tepung, garam,','ambiguous','',[]],
 ['unbalanced parenthesis','Komposisi: Garam, MSG (INS 621','ambiguous','',[]],
 ['unexpected closing','Ingredients: salt)','ambiguous','',[]],
 ['quantity only','Komposisi: 380 mg','ambiguous','',[]],
 ['macro boundary','Komposisi: Garam, gula\nProtein 4 g','candidate','Garam, gula',[salt]],
 ['enhancer codes','Komposisi: Garam, INS 631, INS 627','candidate','Garam, INS 631, INS 627',[salt,'Dinatrium inosinat / INS 631','Dinatrium guanilat / INS 627']],
 ['numeric only','Komposisi: 380 mg'.replace(' mg',''),'ambiguous','',[]],
 ['embedded new section','Komposisi: Garam. Diproduksi oleh Contoh','ambiguous','',[]],
 ['markup','Komposisi: <img src=x> garam','ambiguous','',[]],
 ['oversize row','Komposisi: '+ 'a'.repeat(501),'ambiguous','',[]],
 ['oversize text','Komposisi: '+ 'a'.repeat(30001),'unavailable','',[]],
 ['no detected terms','Komposisi: Tepung, gula','candidate','Tepung, gula',[]],
 ['preservative code','Ingredients: Sugar, INS 211','candidate','Sugar, INS 211',[benzoate]],
 ['allergens in list','Komposisi: Tepung (gandum), susu, garam','candidate','Tepung (gandum), susu, garam',[salt]],
 ['sodium number before heading','Natrium 260 mg\nKomposisi: Garam, gula','candidate','Garam, gula',[salt]],
 ['ingredient number preserved','Komposisi: Tepung 50%, MSG (INS 621)','candidate','Tepung 50%, MSG (INS 621)',[msg]],
];
for(const [name,input,status,text,hits] of cases)test(name,()=>{const r=d(input);assert.equal(r.status,status);assert.equal(r.text,text);for(const hit of hits)assert.ok(r.hits.includes(hit));if(!hits.length)assert.deepEqual(r.hits,[]);assert.deepEqual(Object.keys(r).sort(),['hits','status','text']);});
for(const mode of [3,4,6,0,'1'])test('reject mode '+JSON.stringify(mode),()=>assert.deepEqual(d('Komposisi: Garam',mode),{status:'unavailable',text:'',hits:[]}));
for(const mode of [2,5])test('supported mode '+mode,()=>assert.equal(d('Komposisi: Garam',mode).status,'candidate'));
test('existing nutrition parser does not promote ingredient amounts',()=>{const t='Informasi Nilai Gizi\nNatrium 260 mg\nProtein 4 g\nKomposisi: Garam, MSG (INS 621)';assert.equal(nutritionLabelDraft(t,1,parseLabel).sodium_mg,260);assert.equal(nutritionLabelDraft(t,1,parseLabel).protein_g,4);assert.equal(nutritionLabelDraft('Komposisi: MSG (INS 621)',1,parseLabel).sodium_mg,null);assert.equal(d(t).text,'Garam, MSG (INS 621)')});
