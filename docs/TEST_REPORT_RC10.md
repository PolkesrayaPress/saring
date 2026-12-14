# SARING RC10 | Test report (candidate)
Baseline RC9 FULL SHA256 55d2a34404f241b8774b2e330e9840f3cbbc882be061f75c13e18694bb40cd0c; 564 members; CRC clean. Environment Node v22.16.0, Python 3, Linux sandbox. New authored test only; pure reviewed core helper and new calculation module used. Archived scripts not executed. See external passport for final candidate binding.

| ID | AC | Criterion / method | Actual / status |
|---|---|---|---|
| T01 | AC01 | Synthetic math, null, invalid unit, portion and measured weight, finite values; node --test tests/recipe-calculation-rc10.test.js | 15/15 overall PASS; TEST_RECIPE_CALCULATION_RC10.txt. Includes draft guard tests T02. Initial RED import missing module (environment/module absence, not behavior-specific RED); no full TDD claim. |
| T02 | AC02/03 | Draft only known final, non-demo, no auto-save; separate denominators, invalidation paths | New helper actual tests PASS; UI wiring STATIC, actual browser behavior NOT_RUN. Mutations 3 selected KILLED; TEST_MUTATION_RC10.txt, not exhaustive. |
| T03 | AC04 | Hash/diff/syntax/cache checks | 150 assets byte-identical; core version only; CSS, storage, AI, mapping/review unchanged; app import and recipe functions only; 63 JS files parse; 68 precache paths exist; TEST_PRESERVATION_RC10.txt. PASS structural, not functional. |
| T04 | AC05 | FULL/parts/update CRC, paths and bytes, max 100 files | See external manifest and packaging verification. |
| T05 | AC02/03/06 | Full reviewed regression, browser, native PWA, accessibility, upgrade/rollback | NOT_RUN; staging checklist in guide. |
| T06 | AC01/06 | Scientific/domain and rights verification | NOT_RUN expert; BLOCKED rights. No approved dataset or additional recipe values. |
| T07 | AC06 | Security review and owner release approval | Scoped source review STATIC only; complete security review NOT_RUN; public release approval BLOCKED. |

Domain reference: FAO Food Composition Data, chapter on multi-ingredient food calculation, https://www.fao.org/4/y4705e/y4705e23.htm. Weight changes and nutrient retention are distinct. RC10 intentionally only simulates retained-all sodium (no loss/gain factor), measured cooked yield optional. Human verification is not scientific validation. Portion count positive, optional weight positive; no estimates from images. Null is not zero. Progas 68 records and all 376 candidates unchanged and separate. No automatic promotion. Risks: user may omit ingredients or misread units, cooked weight or reference data; equal portion assumption may not hold; sodium losses/gains may differ. No clinical advice. 
G1/G2 scope/criteria frozen; G3 scoped design and risk reviewed; G4 implementation candidate; G5 helper tests only; G6 partial review; G7 package candidate; G8 NOT_RUN/BLOCKED. No STABLE or production publication. 
