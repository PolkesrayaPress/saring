// Local secondary-source overlay. No catalogue mutation, network, or storage.
import {validGTIN} from './scan.js';
import {harvestSimulation} from './harvest-review.js';
import {packagedSodium} from './nutrition-tools.js';
export const OFF_MAX_BYTES=5_000_000;
const str=(x,max,empty=false)=>{if(typeof x!=='string'||x.length>max||(!empty&&!x.trim())||/[\u0000-\u001f\u007f]/.test(x))throw Error('Teks tidak valid.');return x.trim()};
const gram=(x,max=100)=>{if(typeof x!=='string'||!/^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(x))return null;const n=Number(x);return Number.isFinite(n)&&n>=0&&n<=max?n:null};
const numeric=(n,max=100000)=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=max;
const close=(a,b)=>numeric(a)&&numeric(b)&&Math.abs(a-b)<=Math.max(0.00001,Math.abs(b)*1e-9);
const canonical=b=>b.padStart(14,'0');
export function readOffStaging(raw){
 if(typeof raw!=='string'||new TextEncoder().encode(raw).length>OFF_MAX_BYTES)throw Error('File maksimal 5 MB.');
 const obj=JSON.parse(raw);if(obj?.schema!=='saring-staging-1'||obj.source!=='off_id'||obj.status!=='UNVERIFIED_NOT_RC1_IMPORT'||!Array.isArray(obj.records)||obj.records.length>5000)throw Error('Skema staging OFF Indonesia tidak sesuai.');
 const seen=new Set();return obj.records.map((r,i)=>{try{
 if(r?.source!=='off_id'||r.source_family!=='OFF'||r.license!=='ODbL-1.0'||r.confirmed!==false||r.product_state!=='unknown'||r.source_date!==null||!validGTIN(r.barcode)||r.gtin14!==canonical(r.barcode)||seen.has(r.gtin14))throw Error('Identitas atau kontrak sumber OFF tidak sesuai.');
 if(r.source_url!=='https://world.openfoodfacts.org/product/'+r.barcode)throw Error('URL sumber OFF tidak sesuai barcode.');
 seen.add(r.gtin14);if(!Array.isArray(r.flags)||r.flags.length>30||!Array.isArray(r.measurements)||!r.measurements.length||r.measurements.length>2)throw Error('Pengukuran tidak valid.');
 const flags=r.flags.map(f=>str(f,100)),bases=new Set();const measurements=r.measurements.map(m=>{
 if(!['100g_or_100ml','serving'].includes(m.basis)||bases.has(m.basis)||m.unit_sodium!=='g'||m.unit_salt!=='g'||!numeric(m.sodium_mg))throw Error('Basis atau satuan tidak valid.');bases.add(m.basis);
 const rawNa=gram(m.raw_sodium),rawSalt=gram(m.raw_salt,250);const na=rawNa===null?null:rawNa*1000,salt=rawSalt===null?null:rawSalt*400;
 // Keep anomalous original rows visible only; never transfer their numbers.
 const anomalous=flags.some(f=>f.startsWith('invalid_sodium:')||f==='salt_derived'||f==='high_sodium_review');
 if(m.method==='source_sodium_field'){if(!close(m.sodium_mg,na)||!close(m.source_sodium_mg,na))throw Error('Konversi natrium tidak sesuai sumber.');}
 else if(m.method==='derived_from_salt'){if(!anomalous||m.source_sodium_mg!==null||!close(m.sodium_mg,salt))throw Error('Konversi garam tidak sesuai sumber.');}
 else throw Error('Metode tidak diketahui.');
 if(rawSalt!==null&&rawSalt>100)flags.push('high_sodium_review');
 if(salt!==null&&m.salt_equivalent_sodium_mg!==null&&!close(m.salt_equivalent_sodium_mg,salt))throw Error('Ekuivalen garam tidak sesuai.');
 if(na!==null&&salt!==null&&Math.abs(na-salt)>Math.max(5,Math.max(na,salt)*.05)&&!flags.some(f=>f.startsWith('salt_sodium_difference:')))flags.push('salt_sodium_difference:'+m.basis);
 if(m.sodium_mg>100000||m.sodium_mg>40000&&m.basis==='100g_or_100ml')flags.push('high_sodium_review');
 return Object.freeze({basis:m.basis,sodium_mg:m.sodium_mg,method:m.method,raw_sodium:str(m.raw_sodium,50,true),raw_salt:str(m.raw_salt,50,true)});
 });
 return Object.freeze({id:'off:'+r.gtin14,source:'off_id',source_url:r.source_url,source_date:null,name:str(r.name,250),brand:str(r.brand,200,true),barcode:r.barcode,bpom:null,ingredients:null,flags:Object.freeze([...new Set(flags)]),measurements:Object.freeze(measurements)});
 }catch(e){throw Error('Baris OFF '+(i+1)+': '+e.message)}});
}
export function searchOverlay(rows,query,source='all'){
 const q=String(query).normalize('NFKC').toLowerCase().trim();if(!q)return {count:0,records:[]};const tokens=q.split(/\s+/),digits=/^\d+$/.test(q);
 const matches=rows.filter(r=>(source==='all'||r.source===source)&&(digits?validGTIN(q)&&validGTIN(r.barcode)&&canonical(q)===canonical(r.barcode):tokens.every(t=>[r.name,r.brand,r.bpom,r.barcode].join(' ').normalize('NFKC').toLowerCase().includes(t))));
 return {count:matches.length,records:matches.slice(0,30)};
}
export function overlayDraft(r,index,unit,size,confirmed){
 if(confirmed!==true)throw Error('Periksa label asli dan konfirmasi identitas, angka, takaran dan kondisi.');
 let mg,serving,sourceUnit;
 if(r.source==='off_id'){
  if(r.flags.some(f=>f==='high_sodium_review'||f==='salt_derived'||f.startsWith('invalid_sodium:')||f.startsWith('salt_sodium_difference:')))throw Error('Data sumber bertentangan atau tidak wajar. Isi angka langsung dari label pada kalkulator utama.');
  const m=r.measurements[index];if(!m||m.method!=='source_sodium_field'||!['g','ml'].includes(unit))throw Error('Pilih angka dan satuan yang benar-benar sesuai label.');
  mg=m.sodium_mg;sourceUnit=unit;serving=m.basis==='100g_or_100ml'?100:size;
 }else if(['gizipedia','nilaigizi'].includes(r.source)){
  harvestSimulation(r,1,r.serving_unit,true);mg=r.sodium_mg;serving=r.serving_size;sourceUnit=r.serving_unit;
 }else throw Error('Sumber tidak dikenal.');
 if(mg===null||!numeric(mg))throw Error('Natrium belum diketahui.');
 const verified=packagedSodium({mg,serving,unit:sourceUnit,amount:1,amountUnit:sourceUnit,portions:1});
 const s=Number(serving);if(sourceUnit==='g'&&mg>s*1000)throw Error('Natrium melebihi massa bahan.');
 const label=r.source==='off_id'?'Open Food Facts':r.source==='gizipedia'?'Gizipedia':'NilaiGizi.id';
 return Object.freeze({mg,serving:s,unit:verified.unit,source:label+' · '+r.name+' · '+r.source_url+' · kandidat dicocokkan pengguna; periksa kembali label.'});
}
