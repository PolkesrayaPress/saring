/* One selected label only. A transcription hint, not a complete or verified ingredient list. */
const HEADING=/^(?:komposisi|ingredients|daftar\s+bahan)\s*(?::\s*(.*))?$/iu;
const BOUNDARY=/^(?:informasi\s+nilai\s+gizi|nutrition\s+(?:facts|information)|informasi\s+alergen|allergen\s+(?:information|advice)|mengandung\s+alergen|may\s+contain|diproduksi\s+oleh|manufactured\s+by|distributed\s+by|distribusikan\s+oleh|baik\s+digunakan\s+sebelum|best\s+before|expiry\s+date|tanggal\s+kedaluwarsa|kode\s+produksi|petunjuk\s+(?:penyimpanan|penyajian)|storage\s+instructions|net\s+weight|berat\s+bersih|bpom\s+ri|takaran\s+saji|serving\s+size|jumlah\s+sajian\s+per\s+kemasan|natrium\s+\d+|sodium\s+\d+|energi\s+total|total\s+energy|(?:protein|lemak(?:\s+total|\s+jenuh)?|(?:total\s+)?fat|saturated\s+fat|karbohidrat(?:\s+total)?|(?:total\s+)?carbohydrates?|gula(?:\s+total)?|(?:total\s+)?sugars?)\s+\d+)(?![\p{L}\p{N}])/iu;
const blank=status=>({status,text:'',hits:[]});
function validLine(s){return s.length<=500&&/\p{L}/u.test(s)&&!/[<>\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(s)&&!/^https?:|^www\./i.test(s)&&!/^\d+(?:[.,]\d+)?\s*(?:mg|g|ml|kkal|kcal|%)?$/i.test(s)}
export function ingredientLabelDraft(text,mode,detectTerms){
 if(![1,2,5].includes(mode)||typeof text!=='string'||text.length>30000)return blank('unavailable');
 const rows=text.split(/\r?\n/).map(s=>s.trim());
 const headers=rows.map((s,i)=>({i,m:s.match(HEADING)})).filter(r=>r.m);
 if(headers.length!==1)return blank(headers.length?'ambiguous':'not_found');
 const {i,m}=headers[0],parts=[];
 if(m[1]?.trim())parts.push(m[1].trim());
 for(let j=i+1;j<rows.length;j++){
  const row=rows[j];if(!row)continue;
  if(BOUNDARY.test(row))break;
  if(parts.length&& !/[,;]\s*$/.test(parts.at(-1)) && !/^,/.test(row))return blank('ambiguous');
  parts.push(row);if(parts.length>12)return blank('ambiguous');
 }
 if(!parts.length)return blank('not_found');
 if(parts.some(s=>!validLine(s)||BOUNDARY.test(s)||s.split(/[.;]\s+/).slice(1).some(t=>BOUNDARY.test(t))))return blank('ambiguous');
 const result=parts.join('\n');
 if(result.length>2000||/[,;]\s*$/.test(result))return blank('ambiguous');
 let depth=0;for(const c of result){if(c==='(')depth++;else if(c===')'&&--depth<0)return blank('ambiguous')}
 if(depth!==0)return blank('ambiguous');
 return {status:'candidate',text:result,hits:typeof detectTerms==='function'?detectTerms(result):[]};
}
