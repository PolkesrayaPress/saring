"""Authored RC4 DOM fixture. No live navigation, network or native storage/PWA claim."""
from pathlib import Path
import sys, re, base64, json, mimetypes
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve(); data_dir=Path(sys.argv[2]).resolve()
modules={}
def module_url(name):
    if name not in modules:
        code=(root/name).read_text(); code=re.sub(r"(from\s*['\"])(\./[^'\"]+)(['\"])",lambda m:m[1]+module_url(m[2][2:])+m[3],code)
        modules[name]='data:text/javascript;base64,'+base64.b64encode(code.encode()).decode()
    return modules[name]
html=(root/'index.html').read_text();html=re.sub(r'<script\s+type="module"[^>]*>\s*</script>','',html);html=re.sub(r'<link\b[^>]*>','',html);html=html.replace('</head>','<style>'+ (root/'style.css').read_text()+'</style></head>')
data={'./'+str(x.relative_to(root)):json.loads(x.read_text()) for x in (root/'assets').rglob('*.json')}
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'],timeout=8000);page=browser.new_page(service_workers='block');page.set_default_timeout(6000);page.route('**/*',lambda route:route.abort());errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.set_content(html)
    page.evaluate('(data)=>{window.fetch=async path=>({ok:Object.hasOwn(data,path),json:async()=>structuredClone(data[path])});}',data)
    page.evaluate("""()=>{const data={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v)}});window.__fixtureState={schema_version:'1.0',diary:[],goals:[],research:[],foods:[]};Object.defineProperty(window,'indexedDB',{configurable:true,value:{open(){const r={result:{close(){},transaction(name,mode){const tx={objectStore(){return {get(){const q={};setTimeout(()=>{q.result=structuredClone(window.__fixtureState);q.onsuccess();if(mode==='readonly')tx.oncomplete()},0);return q},put(v){setTimeout(()=>{window.__fixtureState=structuredClone(v);tx.oncomplete()},0)}}},abort(){setTimeout(()=>tx.onabort(),0)}};return tx}}};setTimeout(()=>r.onsuccess(),0);return r}}})}""")
    page.evaluate('(u)=>import(u).then(()=>true)',module_url('app.js'));page.wait_for_function("document.querySelector('#view').textContent.includes('9.810 data bawaan')",timeout=12000)
    def route(name):
        page.evaluate('(r)=>location.hash=r',name);page.wait_for_function('(r)=>document.body.dataset.route===r',arg=name)
    def mode(name):
        if page.locator('body').get_attribute('data-audience')!=name:page.locator('#audience').select_option(name)
        page.wait_for_function('(m)=>document.body.dataset.audience===m',arg=name)
    def fill(id,value):page.locator('#'+id).fill(str(value))
    def load(path,marker):
        page.locator('#harvestFile').evaluate("e=>e.closest('details').open=true");page.locator('#harvestFile').set_input_files(str(path));page.locator('#harvestLoad').click();page.wait_for_function('(m)=>document.querySelector("#harvestStatus").textContent.includes(m)',arg=marker)
    def fit():assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),page.evaluate('({width:innerWidth,scroll:document.documentElement.scrollWidth})')
    route('products');load(data_dir/'SARING-OFF-Indonesia-1458-kandidat-staging.json','1458 record OFF');load(data_dir/'SARING-Harvest-328-staging.json','328 record Harvester')
    for w in ([1440,768,390] if len(sys.argv)<4 else [int(x) for x in sys.argv[3].split(',')]):
        page.set_viewport_size({'width':w,'height':900})
        for theme in (['light','dark'] if len(sys.argv)<5 else sys.argv[4].split(',')):
            if page.locator('html').get_attribute('data-theme')!=theme:page.locator('#theme').click()
            mode('public');route('products');assert '1458 record OFF' in page.locator('#harvestStatus').inner_text();assert '328 record Harvester' in page.locator('#harvestStatus').inner_text()
            fill('productSearch','8998888000088');page.locator('[data-harvest-row]').first.click();assert '826,67 mg' in page.locator('#overlayMeasurement').inner_text();page.locator('#harvestTransfer').click();assert 'Periksa label asli' in page.locator('#harvestCalcResult').inner_text()
            page.locator('#overlayUnit').select_option('g');page.locator('#harvestConfirm').check();page.locator('#harvestTransfer').click();page.wait_for_function("document.body.dataset.route==='calculator'");assert abs(float(page.locator('#pkMg').input_value())-826.66665)<1e-8;assert page.locator('#pkServing').input_value()=='100';assert not page.locator('#pkConfirm').is_checked();fill('pkAmount',50);page.locator('#pkConfirm').check();page.locator('#pkCalculate').click();assert '413,33 mg' in page.locator('#pkOut').inner_text();fit()
            route('products');mode('professional');fill('productSearch','Masako');page.locator('#harvestSource').select_option('nilaigizi');page.locator('[data-harvest-row]').first.click();assert '610 mg' in page.locator('#harvestDetail').inner_text();fill('harvestQty',5);page.locator('#harvestConfirm').check();page.locator('#harvestCalc').click();assert '1.525 mg' in page.locator('#harvestCalcResult').inner_text();fit();assert page.evaluate('window.__fixtureState.diary.length===0');print(w,theme,'OFF + harvest search; basis confirmation; calculator draft; state isolation; layout PASS',flush=True)
    page.locator('#harvestFile').set_input_files({'name':'broken.json','mimeType':'application/json','buffer':b'{broken'});page.locator('#harvestLoad').click();page.wait_for_function("document.querySelector('#harvestStatus').textContent.includes('File ditolak')");assert '1458 record OFF' in page.locator('#harvestStatus').inner_text();assert '328 record Harvester' in page.locator('#harvestStatus').inner_text();page.locator('#harvestClear').click();assert '0 record OFF dan 0 record Harvester' in page.locator('#harvestStatus').inner_text();assert not errors,errors;print('Invalid JSON preserves prior dataset; explicit clear; no page errors PASS',flush=True);browser.close()
