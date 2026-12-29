// SARING RC2: shared, deterministic education helpers, not clinical prescribing.
import {num,required,sodium,reformulate} from './core.js';
export const PUBLIC_MENUS=Object.freeze([
 ['vision','Periksa label makanan','Isi angka natrium dari label dan sesuaikan dengan porsi.'],
 ['calculator','Hitung natrium','Hitung jumlah dari label dan porsi.'],
 ['products','Cari produk kemasan','Cari nama atau barcode. Angka natrium perlu dibaca dari kemasan.'],
 ['recipe','Kurangi garam pada resep','Coba sesuaikan takaran garam dan bumbu dalam resep.'],
 ['nusantara','Resep Nusantara','Cari masakan, lihat bahan, dan coba hitung natrium.'],
 ['diary','Catat makanan','Lihat natrium dari catatan Anda.'],
 ['literacy','Belajar tentang garam','Kuis dan kebiasaan keluarga.']
].map(Object.freeze));
export const PROFESSIONAL_MENUS=Object.freeze([...PUBLIC_MENUS,Object.freeze(['research','Evaluasi edukasi','Catat hasil tes awal dan akhir kegiatan edukasi.'])]);
export const PUBLIC_PARENT=Object.freeze({hidden:'vision',database:'products',compare:'products',intelligence:'calculator',umami:'recipe',budget:'diary',family:'literacy'});
export const modeOf=v=>v==='professional'?'professional':'public';
export function routeForMode(route,mode){return modeOf(mode)==='public'&&route==='research'?'literacy':route;}
export const menuParent=(route,mode)=>PUBLIC_PARENT[routeForMode(route,mode)]??routeForMode(route,mode);
const sameUnit=u=>{if(!['g','ml'].includes(u))throw Error('Pilih satuan gram atau mL.');return u};
const portionCount=v=>{const p=required(v,{positive:true,max:10000});if(!Number.isInteger(p))throw Error('Jumlah porsi harus bilangan bulat positif.');return p};
export function packagedSodium({mg,serving,unit,amount,amountUnit,portions}){
 const u=sameUnit(unit);if(u!==sameUnit(amountUnit))throw Error('Satuan berbeda; jangan mengubah gram menjadi mL tanpa data konversi.');
 const s=required(serving,{positive:true,max:100000}),q=required(amount,{max:100000}),p=portionCount(portions),n=num(mg,{max:100000});
 const perUnit=n===null?null:n/s;
 const total=n===null?null:q===0?0:sodium(n,'serving',q/s,'serving');
 return {unit:u,perUnit,per100:perUnit===null?null:perUnit*100,total,perPortion:total===null?null:total/p};
}
export const SALT_MG=393, MSG_MG=123;
export function kitchenScenario({salt,percent,replace,existingMsg,otherBefore,otherAfter,portions}){
 const g=required(salt,{max:10000}),r=required(percent,{max:100}),m=required(existingMsg,{max:10000}),p=num(portions)===null?null:portionCount(portions);
 if(typeof replace!=='boolean')throw Error('Pilih skenario MSG.');
 const removed=g*r/100,added=replace?removed:0;
 const season=reformulate([{value:SALT_MG,basis:'g',unit:'g',before:g,after:g-removed},{value:MSG_MG,basis:'g',unit:'g',before:m,after:m+added}],p??1);
 const b=num(otherBefore,{max:1e7}),a=num(otherAfter,{max:1e7});
 const before=b===null?null:season.before.total+b,after=a===null?null:season.after.total+a;
 return {saltAfter:g-removed,msgAdded:added,msgAfter:m+added,seasonBefore:season.before.total,seasonAfter:season.after.total,seasonReduction:season.reduction,seasonPercent:season.before.total===0?null:season.reduction/season.before.total*100,before,after,perBefore:before===null||p===null?null:before/p,perAfter:after===null||p===null?null:after/p,reduction:before===null||after===null?null:before-after,percentReduction:before===null||after===null||before===0?null:(before-after)/before*100};
}
// Only individual sodium criteria from CISDI supplement table 1.1, not full NPM classification.
export function sodiumCriteria({mg,energy,kind,confirmed}){
 if(confirmed!==true||!['solid','liquid'].includes(kind))return {ratio:null,ratioFlag:null,concentrationFlag:null,status:'not_assessed'};
 const n=num(mg,{max:100000}),e=num(energy,{max:10000});
 const ratio=n===null||e===null||e===0?null:n/e;
 const concentrationFlag=n===null?null:kind==='solid'?n>=300:e===0?n>=40:null;
 const ratioFlag=ratio===null?null:ratio>=1;
 return {ratio,ratioFlag,concentrationFlag,status:ratioFlag===true||concentrationFlag===true?'threshold_met':ratioFlag===false&&(kind==='liquid'||concentrationFlag===false)?'criteria_not_met':'incomplete'};
}
