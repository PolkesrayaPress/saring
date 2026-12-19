import test from 'node:test';
import assert from 'node:assert/strict';
import {aiRecord} from '../core.js';
import {parsePersonalJSON, assertImportMode} from '../personal-ai.js';

const sample={schema_version:'1.0',mode:1,name:'',basis:'serving',nutrition:{sodium_mg:125,energy_kcal:null,protein_g:null,fat_g:null,carbohydrate_g:14,sugar_g:1},serving_size_g:null,serving_size_ml:null,servings_per_package:null,ingredients:[]};
test('AI label without visible name remains an unconfirmed draft',()=>{
  const draft=assertImportMode(aiRecord(parsePersonalJSON(JSON.stringify(sample))),1);
  assert.equal(draft.name,''); assert.equal(draft.nutrition.sodium_mg,125);
  assert.equal(draft.basis,'serving'); assert.equal(draft.confirmed,false);
});
test('unknown names stay empty; invalid names and mode mismatch remain rejected',()=>{
  for(const name of [null,undefined,'  ']) assert.equal(aiRecord({...sample,name}).name,'');
  for(const name of [42,{},'x'.repeat(201)]) assert.throws(()=>aiRecord({...sample,name}));
  assert.throws(()=>assertImportMode(aiRecord(sample),2));
  assert.throws(()=>aiRecord({...sample,basis:null}));
});
