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
export async function checkOCRAssets({fetcher=globalThis.fetch,base=new URL('../',import.meta.url),digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join(''),onResult=()=>{}}={}){
 const rows=[];
 for(const expected of EXPECTED_ASSETS){const url=new URL(expected.path,base);const c=new AbortController();const timer=setTimeout(()=>c.abort(),20000);let row={path:expected.path,expectedBytes:expected.bytes};try{const r=await fetcher(url,{cache:'no-store',redirect:'error',signal:c.signal});row.http=r.status;row.type=r.headers.get('content-type');if(!r.ok){row.status='HTTP_ERROR'}else{const b=await r.arrayBuffer();row.bytes=b.byteLength;row.sha256=await digest(b);row.status=row.bytes===expected.bytes&&row.sha256===expected.sha256?'MATCH':'MISMATCH'}}catch(e){row.status='REQUEST_FAILED';row.detail=String(e?.message||e).slice(0,300)}finally{clearTimeout(timer)}rows.push(row);onResult(row)}return rows;
}
