# SARING RC8 test report | candidate | 2026-12-14
Project SARING, scope RC8, baseline RC7 FULL SHA256 76d3fe4f1a8229b0b56201d2b4363154bb39e9a328e89588e6b5dc3e9b5842c7. Environment Python 3 and Node v22.16.0 Linux sandbox; no real API, source scripts not executed. Only newly authored pure helper tests executed; `node --check` parses archived JS without executing it. External manifest binds final ZIP and evidence hashes. Historical test records retained, not current PASS.

| ID/AC | Criterion | Actual | Status/evidence |
|---|---|---|---|
| T01/AC01 | no app import or precache path to RC7 gateway | 23 reachable local modules / 36 import edges, no gateway; no active mount | PASS static check criterion, TEST_STATIC_RC8.txt, GRAPH_RC8_STATIC.json |
| T02/AC02 | six prompt variants, null numbers, parse valid/fenced JSON, reject invalid/oversize/wrong mode | 9/9 tests | PASS TEST_PERSONAL_AI_RC8.txt |
| T03/AC03 | six common + evaluation; every old route mapped; public research guard and pro panels intact | static mapping confirms 12 old professional modules plus intelligence/products; related links | PASS static check criterion, TEST_PRESERVATION_RC8.txt; usability NOT_RUN |
| T04/AC04 | assets/CSS/formula/storage unchanged; cache and syntax | 150/150 assets; 66/66 paths; 60/60 JS parse; no deleted files | PASS TEST_PRESERVATION_RC8.txt |
| T05/AC05 | CRC, bytes, batch <=100, file <=25 MiB | external manifest/report | final packaging checked externally |
| T06/AC01-04 | actual functional suite/browser/light/dark/mobile/PWA/upgrade/rollback | not executed | NOT_RUN |
| T07/AC02/04 | independent nutrition verification and rights | no expert/rights approval | NOT_RUN / BLOCKED |
| T08/AC01-05 | full security/UX review and release approval | not independently verified or authorized | NOT_RUN / BLOCKED |

Static RED: 4 checks fail on unmodified baseline; same checks pass candidate. This is static before/after, not behavioral TDD for app. Previous test expectations intentionally updated only for new menu grouping and version/cache; old gateway files/tests unchanged, not a current runtime dependency. Human confirmation, formula body and storage preserved by source comparison, runtime correctness not established. G1 baseline/G2 scope/G3 local architecture/G4 implementation and G7 packaging addressed for candidate, G5 full regression/G6 security and scientific review/G8 runtime/approval remain open. NOT STABLE. No publishing/deploying or modifying external Cloudflare. See guide and external report.
