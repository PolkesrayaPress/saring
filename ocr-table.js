/* Strict text-table transcription, not geometric reconstruction or nutrient validation.
 * A column is usable only with an explicit supported basis and one value+unit per cell. */
const BASIS='per\\s*(?:100\\s*(?:g|ml)|sajian|serving|kemasan|package|container)';
const headerToken=new RegExp(`^(?:${BASIS}|%\\s*(?:akg|dv|daily\\s+value)|persen\\s+akg)(?![\\p{L}\\p{N}])`,'iu');
const basisMention=new RegExp(`\\b${BASIS}(?![\\p{L}\\p{N}])`,'iu');
const meta=/^(?:takaran\s+saji|serving\s+size|jumlah\s+sajian\s+per\s+kemasan|servings\s+per\s+container)\b/i;
const boundary=/^(?:\*|(?:komposisi|ingredients|daftar\s+bahan|informasi\s+alergen|allergen\s+information|catatan|note|%\s*akg\s+(?:berdasarkan|dihitung))\b)/iu;
const headings=/^(?:informasi\s+nilai\s+gizi|nutrition\s+(?:facts|information))\s*:?$/i;
const rowspec=[
 ['sodium_mg','garam\\s*\\(\\s*natrium\\s*\\)|natrium|sodium','mg',100000],
 ['energy_kcal','energi total|total energy|energy|energi|calories','kkal|kcal',100000],
 ['saturated_fat_g','lemak jenuh|saturated fat','g',10000],
 ['fat_g','lemak total|total fat|lemak|fat','g',10000],
 ['protein_g','protein','g',10000],
 ['carbohydrate_g','karbohidrat total|total carbohydrates?|karbohidrat|carbohydrates?','g',10000],
 ['sugar_g','gula total|total sugars?|gula|sugars?','g',10000]
];
const child=/^(?:energi\s+dari\s+lemak|(?:calories|energy)\s+from\s+fat|lemak\s+(?:trans|tak\s+jenuh|tidak\s+jenuh)|trans\s+fat|gula\s+(?:tambahan|alkohol)|added\s+sugars?|sugar\s+alcohols?)\b/iu;
const unitLabels={serving:'Per sajian', '100g':'Per 100 g','100ml':'Per 100 mL',package:'Per kemasan (referensi saja)'};
const basisOf=s=>{s=s.toLowerCase().replace(/\s+/g,'');return s.startsWith('%')||s.startsWith('persen')?'percent':/100ml$/.test(s)?'100ml':/100g$/.test(s)?'100g':/(sajian|serving)$/.test(s)?'serving':'package'};
function columnsFrom(row){
 let rest=row.replace(/^(?:(?:jumlah|amount|nilai|nutrition|zat\s+gizi|nutrient)\s*[:|]?\s+)/i,'').trim();const cols=[];
 while(rest){const m=rest.match(headerToken);if(!m)return null;cols.push(basisOf(m[0]));rest=rest.slice(m[0].length).replace(/^[\s|/;]+/,'');if(cols.length>4)return null;}
 return cols.length&&cols[0]!=='percent'&&new Set(cols).size===cols.length&&(!cols.includes('percent')||cols.at(-1)==='percent')?cols:null;
}
// 1.000 and 1,000 intentionally ambiguous. Accept decimal (1-2 digits), or grouped
// numbers only when the other separator explicitly marks a decimal (1.234,50).
function amount(s,max){let n=null;if(/^\d{1,6}(?:[.,]\d{1,2})?$/.test(s))n=Number(s.replace(',','.'));
 else if(/^\d{1,3}(?:\.\d{3})+[,]\d{1,2}$/.test(s))n=Number(s.replace(/\./g,'').replace(',','.'));
 else if(/^\d{1,3}(?:,\d{3})+[.]\d{1,2}$/.test(s))n=Number(s.replace(/,/g,''));
 return Number.isFinite(n)&&n>=0&&n<=max?n:null;}
const blank=status=>({status,columns:[],rejected:[]});
export function labelTableDraft(text,mode){
 if(![1,2,5].includes(mode)||typeof text!=='string'||text.length>30000)return blank('unavailable');
 const rows=text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);const stop=rows.findIndex(s=>boundary.test(s));const label=stop<0?rows:rows.slice(0,stop);
 const mentions=label.map((s,i)=>({s,i})).filter(({s})=>!meta.test(s)&&(basisMention.test(s)||/^(?:(?:jumlah|amount|nilai|nutrition|zat\s+gizi|nutrient)\s+)?per\s+/i.test(s)));
 if(!mentions.length){const multiple=label.some(row=>rowspec.some(([,aliases])=>new RegExp(`^(?:${aliases})(?![\\p{L}\\p{N}])`,'iu').test(row))&&[...row.matchAll(/\d[\d.,]*\s*(?:mg|g|kkal|kcal)(?![\p{L}\p{N}])/giu)].length>1);return blank(multiple?'ambiguous':'not_found');}
 if(mentions.length!==1||label.filter(s=>headings.test(s)).length>1)return blank('ambiguous');
 const {s,i}=mentions[0],cols=columnsFrom(s);if(!cols)return blank('ambiguous');
 const result=cols.filter(b=>b!=='percent').map(b=>({basis:b,label:unitLabels[b],transferable:b!=='package',values:Object.fromEntries(rowspec.map(([k])=>[k,null]))}));
 const seen=new Set(),rejected=new Set();
 for(let j=0;j<label.length;j++){
  if(j===i||child.test(label[j]))continue;
  for(const [key,aliases,unit,max] of rowspec){
   const prefix=`(?:${aliases})(?![\\p{L}\\p{N}])`;
   if(!new RegExp('^'+prefix,'iu').test(label[j]))continue;
   if(seen.has(key)||j<i){rejected.add(key);break;}seen.add(key);
   const row=label[j].match(new RegExp(`^${prefix}(?:\\s*\\(\\s*(?:${aliases})\\s*\\))?\\s*[:=]?\\s*(.*)$`,'iu'));
   let rest=row?.[1]||'',values=[];let valid=true;
   for(const col of cols){const m=rest.match(new RegExp(`^([0-9][0-9.,]*)\\s*(?:${col==='percent'?'%':unit})(?![\\p{L}\\p{N}.,])`,'iu'));if(!m){valid=false;break;}
    const n=amount(m[1],col==='percent'?10000:max);if(n===null){valid=false;break;}if(col!=='percent')values.push(n);
    rest=rest.slice(m[0].length).replace(/^[\s|]+/,'');}
   // A single amount column may have an explicit trailing percentage even if the heading omitted it.
   if(cols.length===1&&/^\d+(?:[.,]\d{1,2})?\s*%$/.test(rest))rest='';
   if(!valid||rest||values.length!==result.length){rejected.add(key);break;}
   result.forEach((c,k)=>c.values[key]=values[k]);break;
  }
 }
 for(const c of result)for(const key of rejected)c.values[key]=null;
 return {status:result.some(c=>Object.values(c.values).some(v=>v!==null))?'candidate':'ambiguous',columns:result,rejected:[...rejected]};
}
