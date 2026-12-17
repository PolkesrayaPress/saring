import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {pathToFileURL} from 'node:url';
const root=process.env.ROOT||new URL('..',import.meta.url).pathname;
const mod=await import(pathToFileURL(root+'/ocr-draft.js'));
const core=readFileSync(root+'/core.js','utf8');
// Execute only the inspected pure parseLabel function, not the app or archive test scripts.
const parse=core.match(/^export function parseLabel\(text\)\{[^\n]+$/m)[0].replace('export ','');
const parseLabel=Function(parse+';return parseLabel')();
const old=(t,m=1)=>mod.ocrLabelDraft(t,m,parseLabel);
const d=(t,m=1)=>(mod.nutritionLabelDraft||mod.ocrLabelDraft)(t,m,parseLabel);
const empty={sodium_mg:null,grams:null,ml:null,pack:null,energy_kcal:null,protein_g:null,fat_g:null,carbohydrate_g:null,sugar_g:null,saturated_fat_g:null};
const cases=[
['01 Indonesian full','INFORMASI NILAI GIZI\nTakaran saji 30 g\nJumlah sajian per kemasan 2\nEnergi Total 150 kkal\nProtein 3 g 5%\nLemak Total 7 g\nLemak Jenuh 2 g\nKarbohidrat Total 20 g\nGula 5 g\nNatrium 380 mg',1,{sodium_mg:380,grams:30,pack:2,energy_kcal:150,protein_g:3,fat_g:7,carbohydrate_g:20,sugar_g:5,saturated_fat_g:2}],
['02 English full','NUTRITION INFORMATION\nServing size 100 mL\nServings per container 3\nEnergy 50 kcal\nProtein 0 g\nTotal Fat 1.5 g\nSaturated Fat 0.5 g\nTotal Carbohydrate 9 g\nTotal Sugars 7 g\nSodium 80 mg',2,{sodium_mg:80,ml:100,pack:3,energy_kcal:50,protein_g:0,fat_g:1.5,saturated_fat_g:.5,carbohydrate_g:9,sugar_g:7}],
['03 decimal comma','Protein 2,5 g\nLemak Total 0,25 g\nGula 0 g',1,{protein_g:2.5,fat_g:.25,sugar_g:0}],
['04 zero sodium','Natrium 0 mg',5,{sodium_mg:0}],
['05 wrong unit','Protein 5 mg\nGula 2 mg\nEnergi 500 kJ',1,{}],
['06 percent only','Protein 5%\nLemak Total 10%',1,{}],
['07 multi values','Protein 5 g 10 g\nGula 2 g 4 g\nNatrium 100 mg 200 mg',1,{}],
['08 duplicate same','Protein 5 g\nProtein 5 g',1,{}],
['09 duplicate alias','Lemak Total 5 g\nTotal Fat 6 g',1,{}],
['10 malformed duplicate','Gula Total 5 g\nGula Total tidak terbaca 4 g',1,{}],
['11 no child promotion','Energi dari Lemak 70 kkal\nLemak Jenuh 2 g\nLemak Trans 1 g\nGula Tambahan 4 g\nAdded Sugars 4 g\nDietary Fiber 6 g',1,{saturated_fat_g:2}],
['12 total plus children','Lemak 5 g\nLemak Jenuh 2 g\nLemak Trans 0 g\nGula 6 g\nGula Tambahan 3 g\nEnergi Total 100 kkal\nEnergi dari Lemak 45 kkal',1,{fat_g:5,saturated_fat_g:2,sugar_g:6,energy_kcal:100}],
['13 bilingual','Lemak Total (Total Fat) 2 g\nProtein 1 g\nGula Total (Total Sugars) 3 g',1,{fat_g:2,protein_g:1,sugar_g:3}],
['14 grouped','Natrium 1.200 mg\nProtein 1.200 g\nEnergi 1,200 kcal',1,{}],
['15 signs and ranges','Protein -2 g\nGula <1 g\nLemak Total 1-2 g',1,{}],
['16 additive','Natrium benzoat 25 mg\nGula 2g',1,{sugar_g:2}],
['17 section boundary','Protein 3 g\nKomposisi: tepung\nNatrium 200 mg\nGula 5 g',1,{protein_g:3}],
['18 obvious two bases','Takaran saji 30 g\nPer sajian / per 100 g\nNatrium 200 mg\nProtein 3 g',1,{grams:30}],
['19 package count not basis','Jumlah sajian per kemasan 2\nJumlah per sajian\nNatrium 200 mg\nGula 2 g',1,{pack:2,sodium_mg:200,sugar_g:2}],
['20 nonlabel dish','Protein 3 g\nNatrium 300 mg',3,{}],
['21 nonlabel raw','Protein 3 g\nNatrium 300 mg',4,{}],
['22 nonlabel recipe','Protein 3 g\nNatrium 300 mg',6,{}],
['23 wrong numeric mode','Protein 3 g', '1',{}],
['24 blank','',1,{}],
['25 bounded input','x'.repeat(30001),1,{}],
['26 missing amount and OCR letter','Gula 29\nProtein 5 O g\nNatrium 80 MJ',1,{}],
['27 unknown other field unaffected','Natrium 200 mg\nProtein 3 g 8 g\nEnergi 150 kcal',1,{sodium_mg:200,energy_kcal:150}],
['28 mixed unit energy','Energy 50 kcal 209 kJ',1,{}],
['29 unsupported sugar alcohol','Sugar Alcohol 3 g\nGula Alkohol 4 g\nTotal Sugars 2 g',1,{sugar_g:2}],
['30 label text no nutrient inference','Tepung, gula, garam, lemak 2 g\nVitamin C 100 mg',1,{}],
['31 mixed label heading across rows','Per serving\nPer package\nProtein 5 g\nSodium 20 mg',1,{}],
['32 numeric bound','Energy 999999 kcal\nProtein 99999 g',1,{}],
['33 repeated nutrition headers','Nutrition Facts\nSodium 200 mg\nNutrition Facts\nProtein 5 g',1,{}],
['34 false section declaration','Ingredients\nSodium 30 mg\nProtein 2 g',1,{}],
['35 multi-line basis headings','Amount per serving\nPer 100 mL\nSodium 80 mg\nTotal Fat 2 g',2,{}],
['36 total sugar subrow','Total Sugars 3 g\nIncludes 2 g Added Sugars',1,{sugar_g:3}],
['37 same unit formatting','Protein:3g\nEnergy = 10 kcal',1,{protein_g:3,energy_kcal:10}],
['38 source row extra words','Protein 3 g verified\nGula 2 g (per serving)',1,{}],
['39 legacy serving','Takaran saji 2,5 g\nJumlah sajian per kemasan 1,5',1,{grams:2.5,pack:1.5}],
['40 percentage after number','Natrium 50 mg 2%\nLemak Total 5 g 8%\nGula 0 g 0%',1,{sodium_mg:50,fat_g:5,sugar_g:0}]
];
for(const [n,t,m,w] of cases)test(n,()=>assert.deepEqual({...empty,...d(t,m)},{...empty,...w}));
for(const [i,t,m,w] of [[1,'Natrium 380 mg\nTakaran saji 30 g\nJumlah sajian per kemasan 2',1,{sodium_mg:380,grams:30,ml:null,pack:2}],[2,'Natrium 100 mg\nNatrium 100 mg',1,{sodium_mg:null,grams:null,ml:null,pack:null}],[3,'Sodium 80 mg\nServing size 100 mL',2,{sodium_mg:80,grams:null,ml:100,pack:null}],[4,'Natrium 0 mg',3,{sodium_mg:null,grams:null,ml:null,pack:null}]])test('legacy API '+i,()=>assert.deepEqual(old(t,m),w));
