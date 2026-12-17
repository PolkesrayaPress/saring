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
