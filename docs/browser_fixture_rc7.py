# Authored fixture for RC7 module only, no remote provider, no archived scripts.
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, json, io
from PIL import Image
root=Path(__file__).resolve().parent.parent
source=(root/'nutribestie.js').read_text(); source=re.sub(r'\bexport (?=(?:async )?function )','',source)
image=io.BytesIO();Image.new('RGB',(120,80),'white').save(image,format='JPEG'); jpg=image.getvalue()
base='''<!doctype html><html><body><main><section class="card"><label>Foto<input type="file" id="photos" multiple></label><label>Mode<select id="mode"><option value="1">Pangan kemasan</option><option value="3">Hidangan</option></select></label><div id="host"></div><details id="ai"><summary>Bantuan AI</summary><textarea id="json"></textarea><label><input type="checkbox" id="confirmed">Konfirmasi</label></details></section></main></body></html>'''
mock='''window.calls=[]; window.onDraftCount=0; window.fetch=async(u,o)=>{const b=JSON.parse(o.body);calls.push(b);const d={gatewayVersion:'1.0.0-rc7',provider:'gemini',model:'gemini-3.5-flash-lite',requestedModel:'gemini-3.5-flash-lite',reportedModel:null,fallback:false};if(b.action==='status')return Response.json({gatewayVersion:'1.0.0-rc7',scope:'isolate',providers:[{provider:'gemini',requestedModel:'gemini-3.5-flash-lite',vision:true,ready:true,reason:null,cooldownSeconds:0},{provider:'openrouter',requestedModel:'openrouter/free',vision:true,ready:false,reason:'PROVIDER_COOLDOWN',cooldownSeconds:45}]});if(b.action==='test')return Response.json({...d,test:true});return Response.json({...d,draft:{schema_version:'1.0',mode:1,name:'Fixture',basis:'serving',nutrition:{energy_kcal:null,protein_g:null,fat_g:null,carbohydrate_g:null,sugar_g:null,sodium_mg:12},serving_size_g:20,serving_size_ml:null,servings_per_package:2,ingredients:['garam']}})};mountNutriBestie(document.querySelector('#host'),{photos:document.querySelector('#photos'),mode:document.querySelector('#mode'),json:document.querySelector('#json'),confirmed:document.querySelector('#confirmed'),onDraft:()=>window.onDraftCount++});'''
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    for width,theme in [(390,'dark'),(1440,'light')]:
        page=browser.new_page(viewport={'width':width,'height':920})
        page.route('**/*',lambda route: route.abort())
        page.set_content(base);page.evaluate('(theme)=>document.documentElement.dataset.theme=theme',theme);page.add_style_tag(content=(root/'style.css').read_text());page.add_script_tag(content=source+'\n'+mock)
        q=lambda k:page.locator(f'[data-nb="{k}"]')
        page.locator('#host summary').click();q('url').fill('https://saring.demo.workers.dev');q('token').fill('synthetic-token-0123456789abcdef');q('health').click();q('healthStatus').get_by_text('Konfigurasi siap, koneksi belum diuji',exact=False).wait_for();assert page.evaluate('calls.length')==1
        page.locator('#photos').set_input_files({'name':'label.jpg','mimeType':'image/jpeg','buffer':jpg});q('send').click();assert page.evaluate('calls.length')==1
        q('consent').check();q('provider').select_option('gemini');assert not q('consent').is_checked();q('consent').check();q('send').click();page.wait_for_function('document.querySelector("#json").value.includes("Fixture")');assert not page.locator('#confirmed').is_checked();assert page.evaluate('calls.length')==2
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'horizontal overflow'
        # deliberately delay image compression and revoke consent before sending.
        page.evaluate('window.realBitmap=createImageBitmap;window.createImageBitmap=(...args)=>new Promise(resolve=>{window.resumeBitmap=()=>realBitmap(...args).then(resolve)})')
        q('consent').check();q('send').click();page.wait_for_function('typeof window.resumeBitmap === "function"');q('consent').uncheck();page.evaluate('window.resumeBitmap()');page.wait_for_timeout(200);assert page.evaluate('calls.length')==2
        q('clear').click();assert q('token').input_value()=='';assert q('healthStatus').inner_text()==''
        print(f'B{width} {theme} PASS: status, consent gate, changed provider, mock draft, revoke before dispatch, no horizontal overflow, clear token')
        page.close()
    browser.close()
