/* Conservative draft from ONE selected label. No inferred basis, conversions or quantities. */
export function ocrLabelDraft(text, mode, parseSodium){
 const empty={sodium_mg:null,grams:null,ml:null,pack:null};
 if(![1,2,5].includes(mode)||typeof text!=='string'||text.length>30000)return empty;
 const rows=text.split(/\r?\n/).map(s=>s.trim());
 const serving=rows.filter(s=>/^(?:takaran\s+saji|serving\s+size)\b/i.test(s));
 const packs=rows.filter(s=>/^(?:jumlah\s+sajian\s+per\s+kemasan|servings\s+per\s+container)\b/i.test(s));
 const sm=serving.length===1?serving[0].match(/^(?:takaran\s+saji|serving\s+size)\s*[:=]?\s*(\d+(?:[.,]\d{1,2})?)\s*(g|ml)$/i):null;
 const pm=packs.length===1?packs[0].match(/^(?:jumlah\s+sajian\s+per\s+kemasan|servings\s+per\s+container)\s*[:=]?\s*(\d+(?:[.,]\d{1,2})?)$/i):null;
 const amount=m=>{const n=m?Number(m[1].replace(',','.')):0;return n>0&&n<=10000?n:null};
 const sodiumRows=rows.filter(s=>/^(?:garam\s*\(\s*natrium\s*\)|natrium|sodium)(?![\p{L}\p{N}])/iu.test(s));
 const sodium=sodiumRows.length===1?parseSodium(sodiumRows[0]).sodium_mg:null;
 return {sodium_mg:sodium,grams:sm?.[2].toLowerCase()==='g'?amount(sm):null,ml:sm?.[2].toLowerCase()==='ml'?amount(sm):null,pack:amount(pm)};
}

/* Nutrition Label Intelligence: strict single-line transcription hints.
 * Retain ocrLabelDraft for existing callers. Do not infer a nutrient basis or convert units. */
const NUTRIENT_ROWS=[
 ['energy_kcal','energi total|total energy|energy|energi|calories','kkal|kcal',100000],
 ['saturated_fat_g','lemak jenuh|saturated fat','g',10000],
 ['fat_g','lemak total|total fat|lemak|fat','g',10000],
 ['protein_g','protein','g',10000],
 ['carbohydrate_g','karbohidrat total|total carbohydrate|total carbohydrates|karbohidrat|carbohydrates|carbohydrate','g',10000],
 ['sugar_g','gula total|total sugars|total sugar|gula|sugars|sugar','g',10000]
];
const CHILD_ROW=/^(?:energi\s+dari\s+lemak|calories\s+from\s+fat|energy\s+from\s+fat|lemak\s+(?:trans|tak\s+jenuh|tidak\s+jenuh)|trans\s+fat|gula\s+(?:tambahan|alkohol)|added\s+sugars?|sugar\s+alcohols?)(?![\p{L}\p{N}])/iu;
const HEADER=/^(?:informasi\s+nilai\s+gizi|nutrition\s+(?:facts|information))\s*[:]?$/i;
function labelBases(rows){
 const seen=new Set();
 for(const row of rows){
  if(!/^(?:(?:jumlah|amount|nilai|nutrition)\s+)?per\s+/i.test(row))continue;
  for(const m of row.matchAll(/\bper\s+(100\s*(?:g|ml)|sajian|serving|kemasan|package|container)(?![\p{L}\p{N}])/giu)){
   const v=m[1].toLowerCase().replace(/\s/g,'');seen.add(/^(sajian|serving)$/.test(v)?'serving':/^(kemasan|package|container)$/.test(v)?'package':v);
  }
 }
 return seen;
}
export function nutritionLabelDraft(text,mode,parseSodium){
 const empty={...ocrLabelDraft('',mode,parseSodium),energy_kcal:null,protein_g:null,fat_g:null,carbohydrate_g:null,sugar_g:null,saturated_fat_g:null};
 if(![1,2,5].includes(mode)||typeof text!=='string'||text.length>30000)return empty;
 const rows=text.split(/\r?\n/).map(s=>s.trim());
 const boundary=rows.findIndex(s=>/^(?:komposisi|ingredients|daftar\s+bahan)(?![\p{L}\p{N}])/iu.test(s));
 const label=boundary<0?rows:rows.slice(0,boundary);
 // Repeated complete label headings can indicate two different labels. Do not combine them.
 if(label.filter(s=>HEADER.test(s)).length>1)return empty;
 const base=ocrLabelDraft(label.join('\n'),mode,parseSodium);
 const result={...empty,...base};
 if(labelBases(label).size>1)return {...result,sodium_mg:null};
 const buckets=Object.fromEntries(NUTRIENT_ROWS.map(([key])=>[key,[]]));
 for(const row of label){
  if(CHILD_ROW.test(row))continue;
  for(const [key,aliases,units,max] of NUTRIENT_ROWS){
   const prefix=`(?:${aliases})(?![\\p{L}\\p{N}])`;
   if(!new RegExp('^'+prefix,'iu').test(row))continue;
   const m=row.match(new RegExp(`^${prefix}(?:\\s*\\(\\s*(?:${aliases})\\s*\\))?\\s*[:=]?\\s*(\\d{1,5}(?:[.,]\\d{1,2})?)\\s*(?:${units})(?:\\s+\\d+(?:[.,]\\d{1,2})?\\s*%)?$`,'iu'));
   const n=m?Number(m[1].replace(',','.')):null;
   buckets[key].push(n!==null&&Number.isFinite(n)&&n<=max?n:null);
   break;
  }
 }
 for(const [key] of NUTRIENT_ROWS)if(buckets[key].length===1)result[key]=buckets[key][0];
 return result;
}
