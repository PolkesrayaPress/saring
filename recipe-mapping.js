// RC9: lexical review candidates only. No sodium values, conversions, or approval.
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
const prefix=/^((?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?|[¼½¾⅓⅔])\s*(?:gram|gr|g|ml|sdm|sdt|siung|butir|buah|lembar|batang|cm|potong|helai|tangkai|ikat|bungkus|sachet)\b)\s+(.+)$/iu;
export function ingredientFragment(raw){
 const original=String(raw);const m=original.trim().match(prefix);
 // Do not strip preparation, qualifiers, alternate units or convert to mass.
 const suffix=m?.[2].match(/^\((\d+(?:[.,]\d+)?\s*(?:gram|gr|g|ml|sdm|sdt|butir|siung))\)\s+(.+)$/iu);
 const name=m?(suffix?suffix[2]:m[2]).trim():original.trim();
 const quantity=m?(suffix?m[1]+' ('+suffix[1]+')':m[1]):null;
 return {original,quantity_text:quantity,name_hint:name,key:norm(name)};
}
export function buildRecipeIndex(foods){
 const exact=new Map(),base=new Map();const ids=new Set();
 const add=(map,key,row)=>{if(!key)return;const list=map.get(key)||[];list.push(row);map.set(key,list);};
 for(const f of foods||[]){if(!f||typeof f.id!=='string'||typeof f.name!=='string'||ids.has(f.id))continue;ids.add(f.id);
 const row={id:f.id,name:f.name,basis:f.basis??null,source:f.source??null,status:f.status??null,sodium_available:typeof f.sodium_mg==='number'&&Number.isFinite(f.sodium_mg)&&f.sodium_mg>=0};
 const key=norm(f.name);add(exact,key,row);const first=f.name.match(/^([^,(]+),/u);if(first&&norm(first[1])!==key)add(base,norm(first[1]),row);
 }return {exact,base};
}
export function mapRecipeIngredients(record,index){
 const fragments=(record.ingredients||[]).map(ingredientFragment);const frequency=new Map();for(const f of fragments)frequency.set(f.key,(frequency.get(f.key)||0)+1);
 return fragments.map(f=>{const found=new Map();for(const x of index.exact.get(f.key)||[])found.set(x.id,{...x,match:'EXACT_NAME'});for(const x of index.base.get(f.key)||[])if(!found.has(x.id))found.set(x.id,{...x,match:'COMMA_PREFIX'});const all=[...found.values()];return {...f,repeat_hint:frequency.get(f.key)>1,candidate_count:all.length,candidates:all.slice(0,12),status:all.length===0?'UNMAPPED':all.length===1?'SINGLE_CANDIDATE':'MULTIPLE_CANDIDATES'};});
}
export function recipeReviewSummary(record,mapping){
 return {fragments:mapping.length,unmapped:mapping.filter(m=>m.status==='UNMAPPED').length,single:mapping.filter(m=>m.status==='SINGLE_CANDIDATE').length,multiple:mapping.filter(m=>m.status==='MULTIPLE_CANDIDATES').length,repeat_hints:mapping.filter(m=>m.repeat_hint).length,missing_ingredients:mapping.length===0,raw_sodium:record.sodium_source_value!==null,flags:[...record.flags],review_status:'PENDING',verified_sodium:null};
}
export function matchesReviewFilter(r,s,filter){
 switch(filter){case 'missing':return s.missing_ingredients;case 'unmapped':return s.unmapped>0;case 'ambiguous':return s.multiple>0;case 'raw-sodium':return s.raw_sodium;case 'source-issue':return r.flags.some(x=>['COPYRIGHT_PAGE_REGION_CONFLICT','MACRO_ENERGY_CONFLICT','DUPLICATE_TABLE_VALUES_REVIEW','COLUMN_LAYOUT_REVIEW','MULTIPAGE_MENU_CHECK','NUTRITION_UNPARSED'].includes(x));default:return true;}
}
