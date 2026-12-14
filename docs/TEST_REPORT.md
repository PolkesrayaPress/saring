# RC5 test report | 2026-12-14
Candidate: partial UPDATE over RC4 UPDATE, exact hashes in external manifest.
- T-DATA PASS: actual generated JSON accepted by authored validator; 376 unique source/variant records, 10 source registry records, all sodium_mg null; no rights assertion. Extraction not fully visually verified; no scientific validation.
- T-VALIDATOR PASS: 8 authored Node tests (see TEST_OUTPUT_RC5.txt); syntax 7 JS files. No meaningful RED; new module.
- T-SCOPE PASS: exact inverse textual diff check for app import/mount, core/version metadata, SW precache addition and two version-bound test assertions. No full source, asset checks unavailable; no broad regression claim.
- T-UI-FIXTURE PASS: authored module only, Chromium at 390 and 1440 px; actual JSON import, filtering, invalid input retention, remount, explicit clear, no page errors. See BROWSER_FIXTURE_RC5.txt. Whole-app/native UI NOT_RUN (complete app and CSS missing).
- T-REGRESSION NOT_RUN: archive scripts not executed; exact complete RC4 missing.
- T-DOMAIN NOT_RUN: expert verification needed; source values, ingredients, population and basis pending.
- T-RIGHTS BLOCKED: permissions unverified.
- T-PACKAGE: external manifest records final CRC and member check. No deployment.

## Full reconstruction verification | 2026-12-14
Batch SARING-RC5-FULL-20261214. Python 3.13.5, Node v22.16.0. Six RC2 parts (502 files) + RC3 (511) + RC4 (522) + RC5 (528). Candidate runtime files exactly match reconstructed RC5. No deletion. 150/150 assets byte-identical across all stages. 510 RC4 non-RC5-update files initially identical; one version test metadata expectation now corrected, so 509 of those remain byte-identical. Source code and data unchanged. Static checks: 112 non-root local references resolve, 65 SW precache entries including root; 138 declared asset hash entries match; 55 JS files syntax parse (C08 rechecked after correction). C08 stale literal mismatch identified by static inspection, corrected from RC4 to RC5 without changing assertion semantics; test execution NOT_RUN. External JSON: 376 unique IDs and source-page-population keys, 10/10 uploaded source file hashes match, all pages in declared bounds, 68 raw sodium values, no confirmed sodium. This checks integrity not extraction accuracy. All archive member bytes reopened and checked in the final manifest.
T01/T02/T05 structural PASS; T03 static references and syntax PASS only; T04 data integrity PASS only; T06 full behavioral regression NOT_RUN; T07 native UI/PWA/storage NOT_RUN; T08 dietitian review NOT_RUN; T09 rights BLOCKED; T10 full security/accessibility review NOT_RUN. Archive tests/scripts not executed. Earlier RC3/RC4/RC5 test logs historical. No independent audit, release approval or deployment.
