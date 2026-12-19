import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GUIDE,FAQ} from '../help-content.js';
import {GUIDE_EN,FAQ_EN} from '../help-content-en.js';
import {CHALLENGE_TASKS,MENU_MEALS,MENU_CATEGORIES} from '../core.js';
import {translate,EN} from '../i18n.js';
import {PUBLIC_MENUS,PROFESSIONAL_MENUS} from '../nutrition-tools.js';
import {makePersonalPrompt,parsePersonalJSON} from '../personal-ai.js';

test('English guidance has the same routes, steps and FAQ count',()=>{
 assert.deepEqual(GUIDE_EN.map(x=>x.route),GUIDE.map(x=>x.route));
 assert.equal(FAQ_EN.length,FAQ.length);
 for(let i=0;i<GUIDE.length;i++){
  assert.equal(GUIDE_EN[i].steps.length,GUIDE[i].steps.length);
  for(const field of ['title','when','example','note'])assert.ok(GUIDE_EN[i][field].length>10,field+' '+i);
 }
 for(const [question,answer] of FAQ_EN)assert.ok(question.length>8&&answer.length>40);
});

test('all activity, meal, category and 30-day task labels have English',()=>{
 for(const [,name,description] of PROFESSIONAL_MENUS)for(const raw of [name,description])assert.notEqual(translate('en',raw),raw);
 for(const [,name] of [...MENU_MEALS,...MENU_CATEGORIES])assert.notEqual(translate('en',name),name);
 assert.equal(CHALLENGE_TASKS.length,30);
 for(const raw of CHALLENGE_TASKS)assert.notEqual(translate('en',raw),raw);
 assert.equal(PUBLIC_MENUS.length,7);
});

test('dynamic messages retain user data and translate surrounding UI',()=>{
 const cases=[
  ['17 resep dan varian ditemukan.','17 recipes and variants found.'],
  ['Halaman 2 dari 4','Page 2 of 4'],
  ['Skor 24/30','Score 24/30'],
  ['1. Tepat: Natrium MSG sudah termasuk dalam total produk.','1. Correct: MSG sodium is already included in the product total.'],
  ['Kode ditemukan: 8996001234567. Cocokkan semua digit dengan kemasan, lalu gunakan kode untuk mencari.','Code found: 8996001234567. Match every digit to the package before searching.'],
  ['Natrium pada label: 125 mg','Sodium on label: 125 mg'],
  ['Total natrium seluruh resep berkurang 25%.','Whole-recipe sodium decreased by 25%.']
 ];
 for(const [raw,expected] of cases){assert.equal(translate('en',raw),expected);assert.equal(translate('id',raw),raw)}
});

test('AI and data identifiers stay unchanged, and all visible application text has a translation record',()=>{
 for(const value of ['125 mg','schema_version','Sumber pengguna','Yetti Wira Citerawati SY, S.Pd., S.Gz., M.Pd.'])assert.equal(translate('en',value),value);
 const text=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 assert.match(text,/const ask=message=>window\.confirm\(translate\(language,message\)\)/);
 assert.match(text,/MutationObserver/);
 assert.ok(Object.keys(EN).length>550);
});

test('English AI instructions preserve the JSON contract and accept the return notice',()=>{
 const prompt=makePersonalPrompt(1,'Packaged food','en');
 assert.match(prompt,/Copy one complete JSON code block/);
 assert.match(prompt,/Check AI data/);
 const draft={schema_version:'1.0',mode:1,name:'',basis:'serving',nutrition:{sodium_mg:125,energy_kcal:null,protein_g:null,fat_g:null,carbohydrate_g:14,sugar_g:1},serving_size_g:null,serving_size_ml:null,servings_per_package:null,ingredients:[]};
 const block='```json\n'+JSON.stringify(draft,null,2)+'\n```';
 const notice=prompt.match(/After the block write only this sentence outside the block: (.*?) Use this structure/)[1];
 assert.deepEqual(parsePersonalJSON(block+'\n'+notice),draft);
 assert.equal(makePersonalPrompt(1,'Pangan kemasan').includes('Kembali ke aplikasi SARING'),true);
});
