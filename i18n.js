// SARING bilingual preview: translate only the application shell and home page.
// User-entered values, tool pages, OCR, data records and application logic are excluded.
export const LOCALE_KEY='saring-language';
export const languageOf=v=>v==='en'?'en':'id';
export function loadLanguage(storage){try{return languageOf(storage.getItem(LOCALE_KEY))}catch{return 'id'}}
export function saveLanguage(storage,value){const lang=languageOf(value);try{storage.setItem(LOCALE_KEY,lang)}catch{}return lang}
export const EN=Object.freeze(Object.fromEntries([
['Lewati ke konten','Skip to content'],
['Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam','Interactive Sodium and Salt Analysis and Recommendation System'],
['Beranda SARING, Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam','SARING home, Interactive Sodium and Salt Analysis and Recommendation System'],
['Logo SARING','SARING logo'],['Gratis · Tanpa akun','Free · No account'],['Navigasi utama','Main navigation'],['Beranda','Home'],['Periksa','Check'],['Catatan','Diary'],['Belajar','Learn'],['Panduan','Guide'],
['Mode penggunaan','User mode'],['Masyarakat','Public'],['Tenaga Kesehatan','Healthcare professional'],
['Ubah tema','Change theme'],['Mode terang','Light mode'],['Mode gelap','Dark mode'],['Pasang aplikasi','Install app'],
['PILIH KEGIATAN','CHOOSE AN ACTIVITY'],['Mau melakukan apa?','What would you like to do?'],['Pilih menu sesuai kebutuhan Anda.','Choose a menu that suits your needs.'],
['Semua menu SARING','All SARING menus'],['Menu SARING','SARING menus'],['Versi','Version'],['Penyimpanan','Storage'],['Catatan di perangkat Anda','Records on your device'],['Fokus','Focus'],['Kenali garam dan natrium sebelum makan','Understand salt and sodium before eating'],
['Informasi aplikasi dan pengembang','App and developer information'],['Penafian.','Disclaimer.'],['Dikembangkan oleh:','Developed by:'],
['SARING membantu Anda belajar memilih makanan. Aplikasi ini bukan alat diagnosis, pengobatan atau pengganti penilaian tenaga kesehatan. Acuan umum WHO dewasa kurang dari 2.000 mg natrium per hari; kebutuhan individu dapat berbeda.','SARING helps you learn to make food choices. It is not a diagnostic or treatment tool, or a substitute for professional assessment. The general WHO reference for adults is less than 2,000 mg of sodium per day; individual needs may vary.'],
['▣ Periksa foto & label','▣ Check photos & labels'],['⌕ Natrium tersembunyi','⌕ Hidden sodium'],['＋ Hitung natrium','＋ Calculate sodium'],['▤ Daftar pangan','▤ Food database'],['⇄ Bandingkan makanan','⇄ Compare foods'],['▧ Kurangi garam resep','▧ Reduce salt in recipes'],['◷ Rencana natrium harian','◷ Daily sodium plan'],['◇ Bumbu & rempah','◇ Seasonings & herbs'],['▢ Catatan makan','▢ Food diary'],['✓ Belajar & kuis gizi','✓ Learn & nutrition quiz'],['⌂ Kebiasaan sehat keluarga','⌂ Healthy family habits'],['▥ Evaluasi edukasi','▥ Education assessment'],
['Informasi','Information'],['Panduan penggunaan','User guide'],['Pertanyaan umum','Frequently asked questions'],['Sumber, privasi & cadangan','Sources, privacy & backup'],
['▤ Panduan penggunaan','▤ User guide'],['? Pertanyaan umum (FAQ)','? Frequently asked questions (FAQ)'],['▣ Sumber, privasi & cadangan','▣ Sources, privacy & backup'],['↗ Dokumentasi sumber data','↗ Data source documentation'],['↗ Perpustakaan Poltekkes','↗ Poltekkes Library'],['↗ Jurusan Gizi','↗ Nutrition Department'],
['Langkah kecil, kebiasaan sehat','Small steps, healthy habits'],['Saring Sebelum','Check Before'],['Memilih','You Choose'],
['SARING adalah Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam. Kenali natrium dalam makanan dan minuman sebelum membeli, memasak atau makan.','SARING is the Interactive Sodium and Salt Analysis and Recommendation System. Understand sodium in food and drinks before buying, cooking or eating.'],
['Mulai periksa','Start checking'],['Cara menggunakan','How to use'],['Foto hidangan','Meal photo'],['Hidangan lokal di piring kayu dengan bumbu segar','Local dish on a wooden plate with fresh seasonings'],
['Sumber dan lisensi foto hero','Hero photo source and licence'],['Sumber dan lisensi foto','Photo source and licence'],['Kredit foto','Photo credit'],
['Dokumentasi pribadi; bukan lisensi terbuka.','Personal documentation; not openly licensed.'],['Ukuran dan format disesuaikan. Ilustrasi kegiatan, bukan penilaian kadar natrium.','Size and format adjusted. Illustrates an activity, not an assessment of sodium content.'],['Ukuran dan format disesuaikan.','Size and format adjusted.'],
['Natrium yang tercatat hari ini','Sodium recorded today'],['Memuat catatan','Loading records'],['Catatan belum dapat dibuka','Records unavailable'],['Belum ada catatan','No records yet'],['Belum diketahui','Unknown'],['Proporsi natrium tercatat terhadap acuan dewasa','Recorded sodium relative to the adult reference'],
['Rencanakan sebelum makan →','Plan before eating →'],['Pilih kegiatan','Choose an activity'],['Apa yang ingin Anda lakukan?','What would you like to do?'],['Pilih kegiatan edukasi atau pemeriksaan pangan sesuai kebutuhan.','Choose an education or food-checking activity that fits your needs.'],['Pilih satu kegiatan untuk memulai. Tidak perlu menggunakan semua menu.','Choose one activity to get started. You do not need to use every menu.'],
['Informasi dan bantuan','Information and help'],['Daftar pangan','Food database'],['Target keluarga','Family goals'],['Kebiasaan yang telah dilakukan.','Habits completed.'],['Catatan nilai belajar','Learning assessment records'],['Untuk kegiatan edukasi.','For education activities.'],
['Mulai dari sini','Start here'],['Tiga langkah sederhana','Three simple steps'],['Sebelum membeli','Before buying'],['Sebelum memasak','Before cooking'],['Sebelum makan','Before eating'],['Sesudah makan','After eating'],
['Periksa makanan','Check food'],['Baca label atau cari nama makanan. Perhatikan jumlah natrium dan takaran saji.','Read the label or search for the food name. Pay attention to sodium content and serving size.'],
['Sesuaikan porsi','Adjust portions'],['Masukkan jumlah yang akan Anda makan. Pastikan angka dan sumber informasi sesuai.','Enter the amount you will eat. Check the figures and source information.'],
['Pilih dengan bijak','Choose wisely'],['Bandingkan produk, coba kurangi garam dalam resep, atau rencanakan makan berikutnya.','Compare products, try reducing salt in recipes, or plan your next meal.'],
['Garam dan natrium tidak sama','Salt and sodium are not the same'],['Natrium terdapat pada garam dan juga kecap, kaldu, saus serta bahan lainnya. WHO menganjurkan orang dewasa mengonsumsi kurang dari 2.000 mg natrium per hari dari seluruh sumber.','Sodium is found in salt as well as soy sauce, stock, sauces and other ingredients. WHO recommends that adults consume less than 2,000 mg of sodium per day from all sources.'],
['Periksa sebelum percaya','Check before trusting'],['Foto saja tidak dapat memastikan kadar garam hidangan. Jika angka belum tersedia, jangan menganggapnya nol. SARING membantu Anda belajar, bukan menentukan diagnosis atau terapi.','A photo alone cannot establish the salt content of a meal. If a value is unavailable, do not assume it is zero. SARING helps you learn; it does not determine diagnoses or treatment.'],
['Baca pertanyaan umum','Read the FAQ'],['Contoh kegiatan sehari-hari','Everyday activities'],['Foto kegiatan','Activity photo'],['Buka menu','Open menu'],['Foto belum tersedia','Photo unavailable'],
['Periksa informasi nilai gizi dan daftar bahan pada kemasan. Kenali kandungan natrium serta takaran saji sebelum menentukan berapa banyak makanan atau minuman yang akan Anda konsumsi.','Check the nutrition information and ingredient list on packaging. Identify sodium content and serving size before deciding how much to consume.'],
['Coba sesuaikan takaran garam, kecap, saus dan kaldu dalam resep keluarga. Bandingkan perkiraan natrium sebelum dan sesudah perubahan, lalu pilih bumbu dan rempah untuk menambah cita rasa.','Try adjusting the amounts of salt, soy sauce, sauces and stock in family recipes. Compare estimated sodium before and after changes, then use herbs and spices to add flavour.'],
['Cari makanan atau minuman berdasarkan nama, merek atau barcode. Periksa komposisi dan cocokkan angka natrium pada label asli sebelum membandingkan pilihan belanja.','Search for food or drinks by name, brand or barcode. Check ingredients and match sodium values against the original label before comparing shopping choices.'],
['Catat makanan, minuman dan porsi yang benar-benar Anda konsumsi. Tinjau jumlah natrium yang sudah diketahui dan gunakan catatan sebagai bahan belajar untuk merencanakan pilihan berikutnya.','Record the food, drinks and portions you actually consumed. Review known sodium amounts and learn from your records to plan future choices.'],
['Hitung natrium','Calculate sodium'],['Bijak berbelanja','Shop wisely'],['Masak lebih sehat','Cook more healthily'],['Resep Nusantara','Indonesian recipes'],['Catat makanan','Log food'],['Belajar bijak garam','Learn about salt'],['Evaluasi edukasi','Education assessment'],
['Baca label dan kenali sumber natrium.','Read labels and identify sodium sources.'],['Hitung jumlah dari label dan porsi.','Calculate the amount from labels and portions.'],['Cari dan bandingkan makanan.','Find and compare foods.'],['Coba kurangi garam dalam resep.','Try reducing salt in recipes.'],['Cari masakan, lihat bahan, dan coba hitung natrium.','Find dishes, view ingredients and try calculating sodium.'],['Lihat natrium dari catatan Anda.','Review sodium in your records.'],['Kuis dan kebiasaan keluarga.','Quizzes and family habits.'],['Catat hasil tes awal dan akhir kegiatan edukasi.','Record pre- and post-education assessment results.'],
['Ganti mode? Isian yang belum disimpan pada halaman ini akan ditutup. Catatan tersimpan tetap ada.','Change user mode? Unsaved inputs on this page will be closed. Saved records will remain.'],
['SARING (Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam), aplikasi edukasi gizi preventif, gratis dan nonkomersial.','SARING (Interactive Sodium and Salt Analysis and Recommendation System), a free, non-commercial preventive nutrition education app.']
]));
// The numeric substitutions are for presentation only, and narrowly match known home UI strings.
const groupedInteger=s=>s.replace(/\./g,',');
const decimal=s=>s.replace(/\./g,',').replace(/,(\d{1,2})$/g,'.$1'); // ID formatted decimal for sodium/percentage
export function translate(lang,raw,{home=false}={}){
 if(languageOf(lang)!=='en'||typeof raw!=='string')return raw;
 const key=raw.trim();if(!key)return raw;
 let out=Object.hasOwn(EN,key)?EN[key]:null;
 if(out===null&&/^SARING v[\w.-]+ · Kandidat rilis uji terbatas · 2026$/.test(key))out=key.replace('Kandidat rilis uji terbatas','Limited-testing release candidate');
 if(out===null&&home){
  let m;
  if((m=key.match(/^Kembali ke (\d+) menu$/)))out='Back to '+m[1]+' menus';
  else if((m=key.match(/^Buka menu (.+)$/))&&Object.hasOwn(EN,m[1]))out='Open menu: '+EN[m[1]];
  else if((m=key.match(/^Sumber dan lisensi foto (.+)$/))&&Object.hasOwn(EN,m[1]))out='Photo source and licence: '+EN[m[1]];
  else if((m=key.match(/^([\d.,]+) mg tercatat$/)))out=decimal(m[1])+' mg recorded';
  else if((m=key.match(/^([\d.,]+) mg$/)))out=decimal(m[1])+' mg';
  else if(key==='/ 2.000 mg')out='/ 2,000 mg';
  else if((m=key.match(/^(\d[\d.]*) data bawaan\. (Siap dicari\.|Data belum lengkap, coba muat ulang\.)$/)))out=groupedInteger(m[1])+' built-in records. '+(m[2]==='Siap dicari.'?'Ready to search.':'Data incomplete; try reloading.');
  else if(key.endsWith('Catatan belum tentu lengkap.')){
   out=key.replace(/^([\d.,]+)% dari acuan umum harian dewasa berdasarkan angka yang tercatat\./,(_,v)=>decimal(v)+'% of the general daily adult reference, based on recorded amounts.')
    .replace('Periksa izin penyimpanan pada browser. Catatan belum dapat dibaca.','Check your browser storage permissions. Records could not be read.')
    .replace('Mulai catat makanan dan minuman untuk melihat jumlah natrium yang diketahui.','Start logging food and drinks to see the known sodium amount.')
    .replace(/Ada (\d+) catatan yang belum diketahui angkanya\./,(_,n)=>n==='1'?'1 record has an unknown value.':n+' records have unknown values.')
    .replace('Catatan belum tentu lengkap.','Records may be incomplete.');
  }else if(/^\d+(?:\.\d{3})+$/.test(key))out=groupedInteger(key);
 }
 if(out===null)return raw;
 const start=raw.match(/^\s*/)[0],end=raw.match(/\s*$/)[0];
 return start+out+end;
}
// Preserve node identity, input values, route, open details and existing event handlers.
// Track original strings rather than globally replacing Indonesian text.
const textState=new WeakMap(),attrState=new WeakMap();
function localizeValue(current,previous,lang,home){const source=previous&&current===previous.rendered?previous.source:current;return {source,rendered:translate(lang,source,{home})}}
export function localizeTree(root,lang,{home=false}={}){
 if(!root)return;
 const doc=root.ownerDocument;
 const walker=doc.createTreeWalker(root,4); // SHOW_TEXT
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  if(node.parentElement?.closest('script,style,textarea,[contenteditable],#language,[data-locale-preserve]'))continue;
  const next=localizeValue(node.nodeValue,textState.get(node),lang,home);
  textState.set(node,next);if(node.nodeValue!==next.rendered)node.nodeValue=next.rendered;
 }
 for(const el of [root,...root.querySelectorAll('[aria-label],[aria-valuetext],[title],[alt]')]){
  if(el.closest('#language,[data-locale-preserve]'))continue;
  const previous=attrState.get(el)||{},next={...previous};
  for(const attr of ['aria-label','aria-valuetext','title','alt'])if(el.hasAttribute(attr)){
   const value=localizeValue(el.getAttribute(attr),previous[attr],lang,home);next[attr]=value;
   if(el.getAttribute(attr)!==value.rendered)el.setAttribute(attr,value.rendered);
  }
  attrState.set(el,next);
 }
}
export function localizeInterface(doc,lang,route){
 lang=languageOf(lang);
 doc.documentElement.lang=lang;
 for(const selector of ['.skip','.topbar','.sidebar','.site-footer'])localizeTree(doc.querySelector(selector),lang);
 doc.title='SARING | '+translate(lang,'Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam');
 const meta=doc.querySelector('meta[name="description"]');
 if(meta)meta.content=translate(lang,'SARING (Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam), aplikasi edukasi gizi preventif, gratis dan nonkomersial.');
 const control=doc.getElementById('language');
 control.setAttribute('aria-pressed',String(lang==='en'));control.setAttribute('aria-label',lang==='en'?'Language: English. Switch to Bahasa Indonesia':'Bahasa: Indonesia. Beralih ke English');
 control.title=lang==='en'?'Switch to Bahasa Indonesia':'Switch to English';
 const view=doc.getElementById('view'),note=doc.getElementById('language-scope');
 view.lang=route==='home'?lang:'id';note.hidden=lang!=='en'||route==='home'||!route;
 if(route==='home')localizeTree(view,lang,{home:true});
}
