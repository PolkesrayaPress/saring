# SARING RC12 | Defensive Red Team batch 01 | 15 Desember 2026
**Status: CANDIDATE STAGING.** Baseline RC11.2 FULL SHA256 795b7ba1d48710342a6d9bc1c3ec38410aec912bbdfc5573412a424e75699dae, 605 entries CRC clean, 44,055,463 bytes expanded. Framework alpha3 matched header STATIC, no independent manifest or separate explicit new adoption record; no framework change. Scope frozen in SARING_SCOPE_RC12.md. Single-model defensive review, not independent audit.

## Confirmed findings and patch
- RT-F01 High (potential wrong sodium hint): core.js parseLabel previously collected any mg number from a line mentioning sodium, including unrelated potassium or sodium benzoate. Synthetic RED shows 200 mg for `Natrium tidak terbaca, kalium 200 mg`, 25 mg for `Natrium benzoat 25 mg`. Conservative dedicated line pattern, explicit integer mg and optional percentage; ambiguous/unmatched layouts require manual review. No conversion from salt. No clinical validation.
- RT-F02 High (stale context risk): app.js vision mode/photo handlers clear only some previous fields; explicit old basis/unit and amount can carry to a new label. STATIC confirmed source; behavior checked via new reset fixture and source wiring, not browser reproduction. Patch resets all product context on mode/photo or successful AI import, resets amount to 1, blanks basis/unit except valid AI basis, hides old result on invalidation. Clear sodium/takaran hints and basis/unit on raw label edits. User confirmation remains mandatory. Raw OCR text replaced on AI import by design. Old selected photo kept on mode change. Manual fill required for ambiguous layout. Actual UI retest pending.

## Tests and evidence
Node 22.16.0, authored `tests/defensive-rc12.test.js`, VM executes reviewed deterministic core functions and reset excerpts only; no archived test suite, app boot, external services or real browser execution. Same 33 cases baseline and candidate. RED 22 pass, 11 fail; GREEN and final 33 pass, 0 fail. Breakdown final: 20 OCR text cases, 8 numerical/AI/recipe regression cases, 1 synthetic DOM-field reset fixture, 4 static wiring assertions. The 4 static assertions are not runtime UI results. Logs RED/GREEN/FINAL_TEST in separate evidence ZIP. Existing version-specific test literals updated only, original tests otherwise preserved; full suite NOT_RUN. No claim of exhaustive mutation or security coverage.

| Check | Status | Evidence |
|---|---|---|
| RT01 OCR dedicated rows and ambiguity | PASS | RED/GREEN/FINAL_TEST.log 20 cases |
| RT02 reset fixture | PASS | one field adapter test; no actual UI |
| RT02 event wiring | STATIC | 4 source assertions passed |
| RT03 protected assets 151/151, core excluding OCR/version and app excluding vision/version | PASS (byte equality) | STATIC.json |
| RT03 non-vendor JS syntax 69/69; 74 precache references present | PASS (syntax/path only) | STATIC.json |
| RT04 packaging | See external manifest and ZIP verification | PACKAGING.json |
| RT05 actual browser/PWA/full functional regression | NOT_RUN | Prior blocked environment historical, not a new result |
| RT06 independent domain and redistribution rights | NOT_RUN / BLOCKED | No expert approval/rights evidence |
| RT07 whole-app security and release approval | NOT_RUN | No public approval |
| RT08 source inventory | PASS (hash/pages only) | DATA_AUDIT.json; 10/10 PDFs match recorded hash and pages |
| RT08 all recipe ingredients and Progas age-specific mapping | NOT_RUN | 376 unique IDs, 3258 fragments, 308 with fragments, 68 missing. 34 Progas detail pages inventoried; page PDF 27 visually reviewed; text extraction incomplete, visual transcription required. Source page 27 explicitly for 10 portions, two age variants not independently confirmed. No data promoted. |

Katalog 376 entries all nutrition null; unchanged byte-for-byte. No manual recipe JSON import reintroduced. No added API, no changes to SANTAP adapter, CSS, storage or menu definitions. All rights, domain, browser, full security/regression gates remain. No stable or deployment authorization.
