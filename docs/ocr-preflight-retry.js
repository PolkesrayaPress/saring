// Developer-only diagnostic. Fixed same-origin assets; no user files or uploads.
export const EXPECTED_ASSETS=Object.freeze([
  {
    "path": "vendor/tesseract.min.js",
    "bytes": 62961,
    "sha256": "10fff78484067759c43028a02a72d76d0b90eb17302bb23b58a9ec5410bc928b"
  },
  {
    "path": "vendor/worker.min.js",
    "bytes": 111162,
    "sha256": "38645599043239c0eb6db08a6504a92dcdc292200535f3e9339cd77c4443b842"
  },
  {
    "path": "vendor/core/tesseract-core-lstm.wasm.js",
    "bytes": 3954181,
    "sha256": "775a35df6f2ae100e02609443e6bd5cafcd07983dd6175454ca4a432a7730687"
  },
  {
    "path": "vendor/core/tesseract-core-lstm.wasm",
    "bytes": 2871085,
    "sha256": "220e2e87551edccb85519796a170469f8ab2a8055216789e3b8b1ada18b7bc2b"
  },
  {
    "path": "vendor/core/tesseract-core-simd-lstm.wasm.js",
    "bytes": 3954569,
    "sha256": "9d7c43fb206dc9f48475228b46bf35f888fa9e6259da2e67d5a75c77049f2dc7"
  },
  {
    "path": "vendor/core/tesseract-core-simd-lstm.wasm",
    "bytes": 2871377,
    "sha256": "187d76742dfc0d8929f0b49a619f145bb6370730776c7bd0d3e20c6b2098808d"
  },
  {
    "path": "vendor/lang/ind.traineddata.gz",
    "bytes": 607760,
    "sha256": "1a9644c3e49ee7ee1f7402196e0bcdd93e0ed31f299e98a4209ea99a35eeb291"
  },
  {
    "path": "vendor/lang/eng.traineddata.gz",
    "bytes": 1967599,
    "sha256": "384e37bf0f5ddcc4a1e24802322a837e0b5692e18150e6078ff1d4379b191f98"
  }
]);
// Diagnostic-only retry. Never accepts an asset without exact size AND SHA-256.
const transientHTTP=status=>status===408||status===429||(status>=500&&status<=599);
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export async function checkOCRAssets({
 fetcher=globalThis.fetch,base=new URL('../',import.meta.url),
 digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join(''),
 onResult=()=>{},onAttempt=()=>{},
 timeoutFor=asset=>asset.bytes>=1000000?120000:60000,retryDelay=1000
}={}){
 const rows=[];
 for(const expected of EXPECTED_ASSETS){
  const url=new URL(expected.path,base),attempts=[];
  let row;
  for(let attempt=1;attempt<=2;attempt++){
   const timeoutMs=timeoutFor(expected);
   onAttempt({path:expected.path,index:rows.length+1,total:EXPECTED_ASSETS.length,attempt,maxAttempts:2,timeoutMs});
   const controller=new AbortController(),started=Date.now();
   let expired=false,retry=false,phase='headers',timer;
   row={path:expected.path,expectedBytes:expected.bytes};
   try{
    timer=setTimeout(()=>{expired=true;controller.abort()},timeoutMs);
    const response=await fetcher(url,{cache:'no-store',redirect:'error',signal:controller.signal});
    row.http=response.status;row.type=response.headers.get('content-type');
    if(!response.ok){
     row.status='HTTP_ERROR';retry=transientHTTP(response.status);
     if(response.body) await response.body.cancel().catch(()=>{});
    }else{
     phase='body';
     const bytes=await response.arrayBuffer();
     if(expired)throw Error('Batas waktu unduhan terlampaui.');
     clearTimeout(timer);
     phase='hash';row.bytes=bytes.byteLength;row.sha256=await digest(bytes);
     row.status=row.bytes===expected.bytes&&row.sha256===expected.sha256?'MATCH':'MISMATCH';
    }
   }catch(error){
    row.status=phase==='hash'?'HASH_FAILED':expired?'TIMEOUT':'REQUEST_FAILED';
    row.phase=phase;
    row.detail=expired?'Batas waktu unduhan '+timeoutMs/1000+' detik terlampaui.':String(error?.message||error).slice(0,300);
    retry=phase!=='hash';
   }finally{clearTimeout(timer)}
   attempts.push({...row,attempt,timeoutMs,elapsedMs:Date.now()-started});
   if(!retry||attempt===2)break;
   await delay(retryDelay);
  }
  row.attempts=attempts;
  rows.push(row);onResult(row);
 }
 return rows;
}
