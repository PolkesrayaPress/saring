# SARING RC13-design2.1 | OCR runtime integration
2026-12-16 | CANDIDATE STAGING, browser recognition unverified.

## Changes
Owner supplied `tesseract.js-6.0.1.tgz` and `tesseract.js-core-6.0.0.tgz`. Exact versions and both SHA-512 SRI match the historical public ai-utils lockfile at commit 709ba05e28bf7b22201b689e9bc6338c1e2069ce (https://git.zakscode.com/ztimson/ai-utils/src/commit/709ba05e28bf7b22201b689e9bc6338c1e2069ce/package-lock.json, entries node_modules/tesseract.js and node_modules/tesseract.js-core). Direct npm registry DNS failed, so independent registry authentication is NOT established. Tar paths, member types/limits, package metadata, Apache-2.0 declarations and WASM magic checked; runtime files copied byte-identical; original licenses and bundle notices preserved. No npm install or upstream scripts executed. Additional transitive license/security review is required before public distribution.

- Browser library + worker + 4 core WASM JS builds and 4 matching WASM binaries in vendor/, model ind/eng unchanged. `scan.js` unchanged from design2. Local worker/core/lang paths already configured. No new remote OCR/API. No mandatory OCR precache; first use needs reachable application assets, offline OCR not established.
- Added optional developer diagnostic `docs/ocr-check.html`, two synthetic PNGs and test script; not a user menu, no writing to diary, no private image input. Run from installed staging origin. Version markers and cache version updated; no formula, catalog, UI or storage changes from design2.

## Evidence
| Check | Result | Limitation |
|---|---|---|
| AC01 archive metadata, SRI, copied assets | PASS, 2/2 SRI match historical public lockfile | Not official registry authentication or full supply-chain audit |
| AC02 real browser adapter test | BLOCKED | Chromium navigation http://127.0.0.1 refused ERR_BLOCKED_BY_ADMINISTRATOR before loading; no actual photo-to-text result; no egress claim from this attempt |
| AC03 newly authored adapter/barcode fixtures | 12/12 PASS | Simulated engine; 15 prior tests retained, historical, not rerun |
| AC03 existing assets | 151/151 identical | Byte comparison, not functional test |
| AC03 non-vendor JS syntax | 71/71 PASS | Syntax only |
| AC03 precache refs | 75/75 present | Static path check, not PWA runtime |
| AC05 full UI, both modes, phone, real labels, offline | NOT_RUN | Actual recognition blocked by environment |
| AC05 public distribution, data rights, domain/UAT | BLOCKED / NOT_RUN | Staging only; no publication or production change |

## Install and test
If exact design1 is installed, use direct design1-to-design2.1 UPDATE (includes design2 changes and engine). If exact design2 is installed, use design2-to-design2.1 UPDATE. Otherwise use FULL. Unzip and upload preserving folder paths, including vendor/core and vendor/lang, not tar archives. Use a private staging server, not public GitHub Pages while dataset rights are unresolved. Back up diary via About; don't clear IndexedDB. Close old tabs, reload, confirm footer version 1.0.0-rc13-design2.1. Open `docs/ocr-check.html` relative to staging root, click Jalankan uji OCR. PASS only when label A 380 mg and B 80 mg recognized separately; report diagnostic screenshot if not. Then in Periksa makanan upload a readable label, click Baca tulisan pada foto, select output, verify label, find sodium, choose basis and quantity, confirm before calculating. Test both modes, cancel, change photos and offline separately. No assertion about numeric accuracy on real labels. Do not share private photos in diagnostic.

Rollback: restore exact prior FULL design1 or design2, preserving IndexedDB and user backups; remove only new OCR vendor/test files from clean staging deployment if necessary. Do not use destructive browser data clearing. No Android, paid API, framework edits or remote deployment.

## Framework
CORE/KNOWLEDGE header match SP-BUNDLE-1 v3.1-alpha3 STATIC; no independent manifest/adoption evidence. Bounded owner-authorized app integration; no full framework compliance claim. P02/P03/P05/P07 applied manually (actual scope, reviewed local integration, evidence and checkpoint); prior audit outcomes historical.
