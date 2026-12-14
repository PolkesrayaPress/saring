import {buildRecipeIndex,mapRecipeIngredients,recipeReviewSummary,matchesReviewFilter,ingredientFragment} from './recipe-mapping.js';
// Local recipe review: optional device-only copy and human-selected blank ingredient templates. No nutrition promotion or network.
export const RECIPE_MAX_BYTES=5_000_000;
const fail=()=>{throw Error('Format data resep telaah tidak valid.');};
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const exact=(x,keys)=>object(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
const str=(x,max=300)=>typeof x==='string'&&x.trim().length>0&&x.length<=max&&!/[\u0000-\u001f\u007f]/.test(x);
const n=(x,max=100000)=>x===null||(typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=max);
const int=(x,max)=>Number.isInteger(x)&&x>0&&x<=max;
const N=['energy_kcal','protein_g','fat_g','carbohydrate_g','sodium_mg'];
const S=['id','region','title','publisher','year','rights_note','file','pages','sha256'];
const R=['id','source_id','name','region','target_population','pdf_page','detail_page','servings','nutrition_basis','nutrition','sodium_source_value','sodium_source_unit','ingredients','flags','review_status','redistribution_status'];
export function readRecipeReview(raw){
 if(typeof raw!=='string'||new TextEncoder().encode(raw).length>RECIPE_MAX_BYTES)fail();
 const d=JSON.parse(raw);if(!exact(d,['schema','status','sources','records'])||d.schema!=='saring-recipe-review-1'||d.status!=='LOCAL_REVIEW_ONLY'||!Array.isArray(d.sources)||!d.sources.length||d.sources.length>100||!Array.isArray(d.records)||!d.records.length||d.records.length>5000)fail();
 const sources=new Map();for(const s of d.sources){if(!exact(s,S)||!str(s.id,64)||!/^[-A-Z0-9]+$/.test(s.id)||sources.has(s.id)||!['region','title','publisher','rights_note','file'].every(k=>str(s[k],300))||!int(s.year,2100)||s.year<1900||!int(s.pages,10000)||!str(s.sha256,64)||!/^[a-f0-9]{64}$/.test(s.sha256))fail();sources.set(s.id,s);}
 const ids=new Set(),variants=new Set();for(const r of d.records){if(!exact(r,R)||!str(r.id,100)||!str(r.source_id,64)||!str(r.name,200)||!str(r.target_population,200)||ids.has(r.id)||!sources.has(r.source_id))fail();const s=sources.get(r.source_id);if(r.region!==s.region||!int(r.pdf_page,s.pages)||!int(r.detail_page,s.pages)||!(r.servings===null||int(r.servings,10000))||![null,'per_serving'].includes(r.nutrition_basis)||!exact(r.nutrition,N)||!N.every(k=>n(r.nutrition[k]))||r.nutrition.sodium_mg!==null||r.sodium_source_unit!==null||!n(r.sodium_source_value)||!Array.isArray(r.ingredients)||r.ingredients.length>100||!r.ingredients.every(x=>str(x))||!Array.isArray(r.flags)||r.flags.length>30||!r.flags.every(x=>str(x,100))||r.review_status!=='PENDING'||r.redistribution_status!=='UNVERIFIED')fail();
 const hasMacro=N.slice(0,4).some(k=>r.nutrition[k]!==null);if(hasMacro!==(r.nutrition_basis==='per_serving'))fail();const key=JSON.stringify([r.source_id,r.pdf_page,r.target_population]);if(variants.has(key))fail();variants.add(key);ids.add(r.id);}
 return d;
}
const norm=x=>String(x??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim();
export function searchRecipeReview(d,{query='',source='',population='',region=''}={}){if(!d)return [];const tokens=norm(query).slice(0,200).split(/\s+/).filter(Boolean);return d.records.filter(r=>(!source||r.source_id===source)&&(!population||r.target_population===population)&&(!region||r.region===region)&&tokens.every(t=>norm([r.name,r.region,...r.ingredients].join(' ')).includes(t)));}
export function recipeReviewPage(hits,requested=1){const pages=Math.max(1,Math.ceil(hits.length/30)),page=Math.min(pages,Math.max(1,Number.isInteger(requested)?requested:1));return {page,pages,items:hits.slice((page-1)*30,page*30)};}
export function restoreRecipeReview(storage,key){const raw=storage.getItem(key);return raw===null?null:readRecipeReview(raw);}
export function saveRecipeReview(storage,key,data,keep){if(keep===true){const raw=JSON.stringify(data);readRecipeReview(raw);storage.setItem(key,raw);}else storage.removeItem(key);}
export function recipeReviewTemplate(data,id,indices,{confirmed,ordinaryCooking}={}){
 if(confirmed!==true||ordinaryCooking!==true)throw Error('Periksa sumber dan kelengkapan bahan; hanya untuk masakan biasa, bukan pengawetan atau fermentasi.');
 const d=readRecipeReview(JSON.stringify(data)),r=d.records.find(r=>r.id===id);
 if(!r||!Array.isArray(indices)||!indices.length||new Set(indices).size!==indices.length||!indices.every(i=>Number.isInteger(i)&&i>=0&&i<r.ingredients.length))throw Error('Pilih bahan yang sudah diperiksa.');
 const s=d.sources.find(s=>s.id===r.source_id);
 return {id:r.id,name:r.name,source:`${s.title} (${s.year}), PDF ${r.pdf_page} / detail ${r.detail_page}`,rows:indices.map(i=>{const f=ingredientFragment(r.ingredients[i]);return {name:f.name_hint,original:f.original,group:'Fragmen telaah Nusantara; periksa sumber',value:'',before:'',after:'',source:'',basis:'',unit:'',template:true,reviewTemplate:true};})};
}

// Same-origin catalog provided by the operator, not an end-user file import.
export const NUSANTARA_PATH='./assets/datasets/nusantara-recipes.json';
export async function loadNusantaraCatalog(fetcher=fetch){
 const response=await fetcher(NUSANTARA_PATH,{credentials:'same-origin'});
 if(!response.ok)throw Error('Katalog resep belum tersedia.');
 const declared=Number(response.headers.get('content-length'));
 if(declared>RECIPE_MAX_BYTES)fail();
 const data=readRecipeReview(await response.text());
 if(data.records.some(r=>r.nutrition_basis!==null||r.sodium_source_value!==null||Object.values(r.nutrition).some(v=>v!==null)))fail();
 return data;
}
export function mountRecipeReview(root,foods=[],{onLoad,professional=false,fetcher=fetch}={}){
 let session=null,page=1,loading=false;const index=buildRecipeIndex(foods),reviewCache=new Map();
 const el=(tag,text,cls)=>{const a=document.createElement(tag);if(text!==undefined)a.textContent=text;if(cls)a.className=cls;return a;};
 const section=el('section',undefined,'card');section.id='nusantaraCatalog';section.append(el('h2','Cari resep'),el('p','Pilih masakan dari buku referensi. Daftar bahan dan takaran masih perlu dicocokkan dengan sumber; natrium belum terverifikasi.','callout'));
 const status=el('p');status.setAttribute('role','status');const retry=el('button','Coba lagi','secondary');retry.type='button';retry.hidden=true;
 const controls=el('div');controls.hidden=true;const search=el('input');search.type='search';search.maxLength=200;const sl=el('label','Cari nama masakan atau bahan');sl.append(search);const region=el('select'),src=el('select'),pop=el('select'),filter=el('select');const rl=el('label','Wilayah sumber');rl.append(region);const count=el('p');count.setAttribute('role','status');const results=el('div');const prev=el('button','Sebelumnya','secondary'),next=el('button','Berikutnya','secondary'),pageLabel=el('span');prev.type=next.type='button';const pages=el('div',undefined,'actions');pages.append(prev,pageLabel,next);controls.append(sl,rl);
 const options=(sel,values)=>{sel.replaceChildren();for(const [value,label] of values){const a=el('option',label);a.value=value;sel.append(a);}};
 if(professional){const more=el('details');more.append(el('summary','Filter dan telaah sumber'));for(const [select,label] of [[src,'Buku sumber'],[pop,'Kelompok sasaran'],[filter,'Prioritas telaah']]){const l=el('label',label);l.append(select);more.append(l);}controls.append(more);}
 options(filter,[['','Semua entri'],['missing','Bahan belum tersedia'],['unmapped','Bahan belum ditemukan'],['ambiguous','Beberapa kandidat rujukan'],['raw-sodium','Angka natrium perlu konfirmasi satuan'],['source-issue','Catatan pemeriksaan sumber']]);
 controls.append(count,results,pages);section.append(status,retry,controls);root.append(section);
 function review(r){if(!reviewCache.has(r.id)){const mapping=mapRecipeIngredients(r,index);reviewCache.set(r.id,{mapping,summary:recipeReviewSummary(r,mapping)});}return reviewCache.get(r.id);}
 function draw(){results.replaceChildren();const hits=searchRecipeReview(session,{query:search.value,source:professional?src.value:'',population:professional?pop.value:'',region:region.value}).filter(r=>!professional||!filter.value||(filter.value==='raw-sodium'?r.flags.includes('SODIUM_UNIT_UNCONFIRMED'):matchesReviewFilter(r,review(r).summary,filter.value)));const shown=recipeReviewPage(hits,page);page=shown.page;count.textContent=`${hits.length} resep dan varian ditemukan.`;pageLabel.textContent=`Halaman ${page} dari ${shown.pages}`;prev.disabled=page<=1;next.disabled=page>=shown.pages;const sources=new Map((session?.sources||[]).map(s=>[s.id,s]));
 if(!hits.length)results.append(el('p','Tidak ada resep yang cocok. Coba kata pencarian atau wilayah lain.'));
 for(const r of shown.items){const s=sources.get(r.source_id);const item=el('details');item.append(el('summary',`${r.name} · ${r.region}`));item.append(el('p',`Sumber: ${s.title} (${s.year}), ${s.publisher}. Halaman PDF ${r.pdf_page} / detail ${r.detail_page}.`),el('p',`Kelompok sasaran sumber: ${r.target_population}. Porsi tercatat: ${r.servings??'Belum diketahui'}. Natrium: belum terverifikasi.`));
 if(r.ingredients.length){item.append(el('h3','Daftar bahan'),el('p','Cuplikan dari sumber, mungkin belum lengkap.'));const ul=el('ul');for(const x of r.ingredients)ul.append(el('li',x));item.append(ul);}else item.append(el('p','Rincian bahan belum tersedia. Lihat buku sumber; resep ini belum dapat dipakai untuk mengisi kalkulator.'));
 if(professional){const panel=el('details');panel.append(el('summary','Telaah rujukan bahan'),el('p','Kecocokan nama hanya petunjuk; periksa bentuk pangan, berat bersih, satuan dan sumber.'));panel.addEventListener('toggle',()=>{if(!panel.open||panel.dataset.rendered)return;panel.dataset.rendered='yes';const {mapping,summary}=review(r);panel.append(el('p',`${summary.single} satu kandidat, ${summary.multiple} beberapa, ${summary.unmapped} belum ditemukan.`));for(const m of mapping){const line=el('div',undefined,'row-item');line.append(el('strong',m.original),el('p',`Takaran tertulis: ${m.quantity_text??'belum dipisahkan'} · ${m.repeat_hint?'Periksa duplikasi. ':''}${m.candidate_count} kandidat.`));for(const c of m.candidates)line.append(el('p',`${c.name} (${c.id}) · ${c.basis??'basis belum diketahui'} · ${c.source??'sumber belum diketahui'}`));panel.append(line);}panel.append(el('p','Catatan telaah: '+r.flags.join(', ')));});item.append(panel);}
 if(r.ingredients.length&&typeof onLoad==='function'){
 const transfer=el('details');transfer.append(el('summary','Gunakan bahan untuk menghitung'),el('p','Centang bahan yang benar-benar digunakan dan sudah diperiksa. Lengkapi bahan, takaran, sumber natrium, dan porsi pada kalkulator.','callout'));
 const mapping=review(r).mapping;const picks=r.ingredients.map((x,i)=>{const box=el('input');box.type='checkbox';const label=el('label');label.append(box,document.createTextNode(' '+x+(mapping[i].repeat_hint?' (periksa duplikasi)':'')));transfer.append(label);return box;});
 const check=el('input');check.type='checkbox';const checkLabel=el('label');checkLabel.append(check,document.createTextNode(' Saya sudah mencocokkan bahan dengan sumber, memeriksa duplikasi dan akan melengkapi bahan yang kurang. Ini masakan biasa, bukan pengawetan atau fermentasi.'));
 const load=el('button','Gunakan bahan terpilih','secondary');load.type='button';load.disabled=true;const msg=el('p');msg.setAttribute('role','status');const update=()=>{load.disabled=!check.checked||!picks.some(b=>b.checked);};check.onchange=update;for(const b of picks)b.onchange=()=>{check.checked=false;update();};
 load.onclick=()=>{try{if(!section.isConnected||!transfer.isConnected)throw Error('Buka kembali resep.');const draft=recipeReviewTemplate(session,r.id,picks.flatMap((b,i)=>b.checked?[i]:[]),{confirmed:check.checked,ordinaryCooking:check.checked});if(onLoad(draft)!==true){msg.textContent='Isian lama dipertahankan.';return;}check.checked=false;update();msg.textContent='Bahan sudah disalin. Lengkapi takaran, sumber angka, dan porsi.';}catch(e){msg.textContent=e.message;}};transfer.append(checkLabel,load,msg);item.append(transfer);
 }results.append(item);}}
 function refresh(){options(src,[['','Semua sumber'],...session.sources.map(s=>[s.id,s.title])]);options(pop,[['','Semua kelompok'],...Array.from(new Set(session.records.map(r=>r.target_population))).sort().map(x=>[x,x])]);options(region,[['','Semua wilayah'],...Array.from(new Set(session.records.map(r=>r.region))).sort().map(x=>[x,x])]);status.textContent=`${session.records.length} resep dan varian tersedia. Angka natrium belum terverifikasi.`;controls.hidden=false;draw();}
 async function open(){if(loading)return;loading=true;retry.hidden=true;controls.hidden=true;status.textContent='Sedang membuka katalog resep...';try{const data=await loadNusantaraCatalog(fetcher);if(!section.isConnected)return;session=data;refresh();}catch{if(section.isConnected){status.textContent='Katalog resep belum dapat dibuka. Periksa koneksi atau hubungi pengelola SARING.';retry.hidden=false;}}finally{loading=false;}}
 const refilter=()=>{page=1;draw();};search.oninput=refilter;src.onchange=refilter;pop.onchange=refilter;region.onchange=refilter;filter.onchange=refilter;prev.onclick=()=>{page--;draw();};next.onclick=()=>{page++;draw();};retry.onclick=open;open();return section;
}
