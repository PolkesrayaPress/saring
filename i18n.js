// SARING display translations. Input values and stored data are never rewritten.
import {EXTRA_EN} from './i18n-extra.js';
import {translateDynamic} from './i18n-dynamic.js';
export const LOCALE_KEY='saring-language';
export const languageOf=v=>v==='en'?'en':'id';
export function loadLanguage(storage){try{return languageOf(storage.getItem(LOCALE_KEY))}catch{return 'id'}}
export function saveLanguage(storage,value){const lang=languageOf(value);try{storage.setItem(LOCALE_KEY,lang)}catch{}return lang}
export const EN=Object.freeze(Object.fromEntries([
['Apakah saya perlu memakai aplikasi AI lain?','Do I need another AI service?'],['Tidak. Anda dapat mengisi angka dari label secara manual. Jika memakai AI pilihan Anda, unggah foto sendiri lalu periksa draf hasilnya dengan label asli sebelum menghitung.','No. You can enter values from the label yourself. If you use an AI service, upload the photo yourself and check its draft against the original label before calculating.'],['01 Periksa label makanan','01 Check a food label'],['Isi langsung dari label. Jika ingin bantuan, buka bantuan AI pilihan Anda di bawah. SARING tidak mengirim foto otomatis. Jika menggunakan AI pilihan, Anda sendiri yang mengunggah foto ke layanan tersebut.','Enter values from the label. For optional help, use an AI service of your choice below. SARING does not send photos automatically. You upload the photo yourself to that service.'],['Menu','Menu'],['Periksa','Check'],['Catatan','Records'],['Menu kegiatan','Activity menu'],['Isi angka natrium dari label dan sesuaikan dengan porsi.','Enter sodium from the label and adjust for the portion.'],['Cari nama atau barcode. Angka natrium perlu dibaca dari kemasan.','Search by name or barcode. Read sodium from the package.'],['Coba sesuaikan takaran garam dan bumbu dalam resep.','Try adjusting salt and seasonings in a recipe.'],['Kuis dan kebiasaan keluarga.','Quizzes and family habits.'],['Kegiatan lain','Other activities'],['Cari produk kemasan','Find packaged products'],['Kurangi garam pada resep','Reduce salt in a recipe'],['Periksa label makanan','Check a food label'],['Belajar tentang garam','Learn about salt'],['Natrium dari catatan yang memiliki angka','Sodium from records with known values'],['Catatan hari ini','Today’s records'],['Kenali natrium pada makanan','Understand sodium in food'],['Periksa natrium sebelum memilih makanan','Check sodium before choosing food'],['Kebiasaan keluarga yang dicatat','Recorded family habits'],['Tiga langkah memeriksa label','Three steps to check a label'],['Bantu isi dengan AI pilihan Anda (opsional)','Fill in with your chosen AI (optional)'],['Masukkan draf AI ke formulir','Put AI draft into the form'],['Catatan disimpan di browser perangkat ini','Records are saved in this device’s browser'],['SARING tidak mengirim foto otomatis. Jika menggunakan AI pilihan, Anda sendiri yang mengunggah foto ke layanan tersebut.','SARING does not send photos automatically. If you use an AI service, you upload the photo to that service yourself.'],['Pilih kegiatan yang Anda perlukan, lalu ikuti langkah pada halaman tersebut.','Choose an activity and follow the steps on its page.'],['Kuis ini berisi 30 pertanyaan. Jawab sesuai pengetahuan Anda, lalu baca penjelasannya.','This quiz has 30 questions. Answer them, then read the explanations.'],['Ada 1 catatan yang belum diketahui angkanya. Total hari ini belum dapat dihitung.','One record has no known value. Today’s total cannot be calculated.'],
['Lewati ke konten','Skip to content'],
['Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam','Interactive Sodium and Salt Analysis and Recommendation System'],
['Beranda SARING, Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam','SARING home, Interactive Sodium and Salt Analysis and Recommendation System'],
['Logo SARING','SARING logo'],['Gratis · Tanpa akun','Free · No account'],['Navigasi utama','Main navigation'],['Beranda','Home'],['Fitur lainnya','More features'],['Catatan belum tentu lengkap. Acuan umum dewasa kurang dari 2.000 mg per hari.','Records may be incomplete. The general adult reference is below 2,000 mg per day.'],['Periksa label makanan','Check a food label'],['Baca angka natrium pada kemasan, sesuaikan dengan jumlah yang dimakan, lalu periksa hasilnya.','Read the sodium value on the package, adjust for the amount eaten, then review the result.'],['Pilih kegiatan lain','Choose another activity'],['Hitung dari label dan porsi.','Calculate from the label and portion.'],['Kegiatan lainnya','Other activities'],['Buka catatan makan','Open food diary'],['2. Isi angka dari label','2. Enter values from the label'],['Bantuan AI (opsional)','AI help (optional)'],['3. Periksa dan hitung','3. Review and calculate'],['Isi langsung dari label. Jika ingin bantuan, buka AI mandiri di bawah. SARING tidak mengirim foto dan tidak menggunakan API.','Enter values from the label. For help, open the independent AI option below. SARING does not send photos or use an API.'],['Periksa','Check'],['Catatan','Diary'],['Belajar','Learn'],['Panduan','Guide'],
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
['Salin nilai natrium dari tabel gizi kemasan, bukan dari persentase AKG.','Copy sodium from the package nutrition table, not the daily value percentage.'],['Periksa apakah label memakai dasar per sajian atau per 100 mL.','Check whether the label uses per serving or per 100 mL.'],['Foto hidangan tidak menentukan natrium. Gunakan Hitung bahan dan porsi jika datanya tersedia.','A meal photo cannot determine sodium. Calculate from ingredients and portions if reliable data is available.'],['Gunakan sumber angka yang sesuai dengan bahan dan berat pangan.','Use sodium data that matches the ingredient and its weight.'],['Periksa label bumbu; jangan menambahkan MSG lagi bila sudah termasuk natrium total.','Check the seasoning label; do not count MSG again if it is already included in total sodium.'],['Gunakan Hitung bahan dan porsi untuk resep.','Use the ingredient and portion calculator for recipes.'],
['Jenis makanan berubah. Isi ulang data sesuai label dan gunakan instruksi AI yang baru jika perlu.','Food type changed. Re-enter label data and use the updated AI instructions if needed.'],['Instruksi disalin. Buka AI pilihan Anda dan tempel bersama foto label.','Instructions copied. Open your chosen AI and paste them with the label photo.'],['Salin teks yang dipilih secara manual (Ctrl+C atau menu Salin).','Copy the selected text manually (Ctrl+C or Copy menu).'],['Format diterima sebagai draf. Cocokkan angka, satuan, dasar, nama dan komposisi dengan label.','Format accepted as a draft. Check the values, units, basis, name and ingredients against the label.'],['Nama belum diketahui, isi sebelum menghitung.','Name is unknown; enter it before calculating.'],['Gunakan menu Hitung natrium atau Hitung bahan dan porsi dengan berat yang sudah diperiksa.','Use the sodium or ingredient calculator with verified amounts.'],
['Baca cara menggunakan menu ini','Read how to use this section'],['Pilihan dalam menu ini','Options in this section'],['Kenali sumber natrium','Identify sodium sources'],['Kembali ke Periksa makanan','Back to Check food'],['menu utama','main menu'],
['1. Pilih jenis makanan','1. Choose food type'],['2. Pilih cara mengisi','2. Choose how to enter data'],['3. Periksa dan lengkapi isian dari label','3. Check and complete the label details'],['4. Periksa dan hitung','4. Check and calculate'],
['Jenis makanan atau minuman','Food or drink type'],['Pangan kemasan','Packaged food'],['Minuman kemasan','Packaged drink'],['Makanan siap konsumsi','Ready-to-eat meal'],['Bahan mentah','Raw ingredient'],['Bumbu dan penyedap','Seasoning'],['Resep lengkap','Complete recipe'],
['Gunakan AI mandiri (opsional)','Use your own AI (optional)'],['Instruksi untuk AI pilihan Anda','Instructions for your chosen AI'],['Salin instruksi AI','Copy AI instructions'],['Tempel hasil AI (SARING atau SANTAP)','Paste AI result (SARING or SANTAP)'],['Periksa data AI','Check AI data'],
['Nama makanan atau minuman','Food or drink name'],['Natrium dari label (mg), kosong jika tidak diketahui','Sodium from the label (mg), leave blank if unknown'],['Angka natrium berlaku untuk','Sodium value applies to'],['Pilih dasar angka','Choose value basis'],['Per sajian','Per serving'],['Per 100 g','Per 100 g'],['Per 100 mL','Per 100 mL'],['Per gram','Per gram'],['Per mL','Per mL'],['Jumlah yang akan dimakan atau diminum','Amount you will eat or drink'],['Satuan jumlah','Amount unit'],['Pilih satuan jumlah','Choose amount unit'],['Sajian','Servings'],['Gram','Grams'],
['Takaran kemasan dan nilai gizi lain, bila diketahui','Serving details and other nutrients, if known'],['Takaran saji (g)','Serving size (g)'],['Takaran saji (mL)','Serving size (mL)'],['Jumlah sajian per kemasan','Servings per package'],['Energi (kkal)','Energy (kcal)'],['Protein (g)','Protein (g)'],['Lemak (g)','Fat (g)'],['Karbohidrat (g)','Carbohydrate (g)'],['Gula (g)','Sugar (g)'],['Daftar bahan atau komposisi (salin dari kemasan)','Ingredients (copy from the package)'],
['Hitung dan tampilkan hasil','Calculate and show result'],['Hitung bahan dan porsi','Calculate ingredients and portions'],['Catat hasil ke hari ini','Add result to today'],['Periksa natrium tersembunyi','Check hidden sodium'],['Rencanakan sebelum makan','Plan before eating'],['Siapkan catatan makan','Prepare a food record'],
['Baca angka pada kemasan asli, isi sendiri, lalu hitung. Semua angka yang tidak diketahui dibiarkan kosong.','Read the original package, enter the values and calculate. Leave unknown values blank.'],
['Isi langsung dari label pada langkah 3. Jika ingin bantuan, buka AI mandiri di bawah. SARING tidak mengirim foto dan tidak menggunakan API.','Enter values directly from the label in step 3. For help, open your own AI below. SARING does not send photos or use an API.'],
['Unggah foto label di AI pilihan Anda, tempel instruksi, lalu salin satu blok JSON lengkap. Jangan sertakan wajah atau data pribadi.','Upload the label photo to your chosen AI, paste the instructions, then copy one complete JSON block. Do not include faces or personal data.'],
['Nama yang belum terlihat boleh kosong saat impor, tetapi harus diisi sebelum menghitung. Angka, satuan dan dasar sajian wajib dicocokkan.','An unreadable name may stay blank on import, but you must fill it in before calculation. Check the values, units and serving basis.'],
['Periksa nama, satuan natrium mg, dan dasar angka: per sajian, per 100 g, atau per 100 mL. Jangan menyalin persentase AKG sebagai miligram. Jika tidak terbaca, biarkan kosong.','Check the name, sodium in mg, and whether the value is per serving, per 100 g or per 100 mL. Do not copy a daily value percentage as milligrams. Leave unreadable values blank.'],
['Saya sudah mencocokkan nama, natrium, satuan, dasar angka, jumlah dan bahan dengan label asli. Untuk hidangan tanpa label, gunakan perhitungan bahan dan porsi.','I checked the name, sodium, unit, value basis, amount and ingredients against the original label. For meals without a label, calculate from ingredients and portions.'],
['Pilih jenis makanan yang valid.','Choose a valid food type.'],['Tulis nama makanan atau minuman.','Enter the food or drink name.'],['Catatan tersimpan di perangkat ini.','Record saved on this device.'],['Belum dapat dihitung','Cannot be calculated yet'],
['SARING (Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam), aplikasi edukasi gizi preventif, gratis dan nonkomersial.','SARING (Interactive Sodium and Salt Analysis and Recommendation System), a free, non-commercial preventive nutrition education app.']
,...EXTRA_EN]));
// Numeric substitutions are for presentation only; values used by calculations are untouched.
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
    .replace('Total hari ini belum dapat dihitung.','Today’s total cannot be calculated.').replace('Catatan belum tentu lengkap.','Records may be incomplete.');
  }else if(/^\d+(?:\.\d{3})+$/.test(key))out=groupedInteger(key);
 }
 if(out===null&&key.includes('\n')){const lines=key.split('\n').map(line=>translate(lang,line,{home}));if(lines.some((line,i)=>line!==key.split('\n')[i]))out=lines.join('\n')}
 if(out===null){let m;
  if((m=key.match(/^Format diterima sebagai draf\. Cocokkan angka, satuan, dasar, nama dan komposisi dengan label\.(.*)$/)))out=EN['Format diterima sebagai draf. Cocokkan angka, satuan, dasar, nama dan komposisi dengan label.']+(m[1].includes('Nama belum diketahui')?' '+EN['Nama belum diketahui, isi sebelum menghitung.']:'');
  else if((m=key.match(/^Natrium untuk jumlah yang dipilih: (.*)$/)))out='Sodium for the selected amount: '+m[1];
  else if((m=key.match(/^([\d.,]+)% dari acuan umum dewasa 2\.000 mg\.$/)))out=m[1]+'% of the general adult reference of 2,000 mg.';
  else if(key==='Nilai natrium belum diketahui. Gunakan Hitung bahan dan porsi jika ada sumber angka yang sesuai.')out='Sodium is unknown. Calculate from ingredients and portions if you have suitable source values.';
  else if((m=key.match(/^Istilah bahan yang ditemukan: (.*)$/)))out='Ingredient terms found: '+(m[1]==='Tidak terdeteksi dari teks yang dimasukkan.'?'None found in the entered text.':m[1]);
  else if(key==='Daftar bahan tidak menunjukkan jumlah natrium masing-masing.')out='The ingredient list does not show sodium amounts for individual ingredients.';
 }
 if(out===null)out=translateDynamic(key,s=>translate(lang,s));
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
 for(const el of [root,...root.querySelectorAll('[aria-label],[aria-valuetext],[title],[alt],[placeholder]')]){
  if(el.closest('#language,[data-locale-preserve]'))continue;
  const previous=attrState.get(el)||{},next={...previous};
  for(const attr of ['aria-label','aria-valuetext','title','alt','placeholder'])if(el.hasAttribute(attr)){
   const value=localizeValue(el.getAttribute(attr),previous[attr],lang,home);next[attr]=value;
   if(el.getAttribute(attr)!==value.rendered)el.setAttribute(attr,value.rendered);
  }
  attrState.set(el,next);
 }
}
export function localizeInterface(doc,lang,route){
 lang=languageOf(lang);
 doc.documentElement.lang=lang;
 for(const selector of ['.skip','.topbar','.sidebar','.mobile-nav','.site-footer'])localizeTree(doc.querySelector(selector),lang);
 doc.title='SARING | '+translate(lang,'Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam');
 const meta=doc.querySelector('meta[name="description"]');
 if(meta)meta.content=translate(lang,'SARING (Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam), aplikasi edukasi gizi preventif, gratis dan nonkomersial.');
 const control=doc.getElementById('language');
 control.setAttribute('aria-label',lang==='en'?'Language':'Bahasa');
 doc.getElementById('lang-id').setAttribute('aria-pressed',String(lang==='id'));
 doc.getElementById('lang-en').setAttribute('aria-pressed',String(lang==='en'));
 const view=doc.getElementById('view'),note=doc.getElementById('language-scope');
 const notice=doc.getElementById('notice');if(notice){notice.lang=lang;localizeTree(notice,lang)}
 view.lang=lang;note.hidden=lang!=='en';
 localizeTree(view,lang,{home:route==='home'});
}
