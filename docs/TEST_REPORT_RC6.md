# SARING RC6 test report | 2026-12-14
Baseline: RC5 FULL SHA256 4cdb0c02fc56b573a6cd551e39c182e90d72cf818834728626c4c4471868ffa1. Candidate SHA and per-file diff in external RC6 manifest. Node v22.16.0, isolated sandbox, mocked fetch; no keys or live endpoint calls. Scope AC in SARING_SCOPE_RC6.md. Tests authored for this batch only, existing test scripts not executed under source-archive trust policy. No RED stage claimed.

| ID | AC | Method | Criterion/actual | Status |
|---|---|---|---|---|
| G01-G11 | 01,02,03,05 | Node tests new Worker with synthetic HTTP responses | 11/11 passed, request routing, fallback, token, CORS, size, response validation, no raw error disclosure | PASS |
| N01-N05 | 02,03,05 | Node tests new frontend module with synthetic HTTP responses | 5/5 passed, endpoint allowlist, response validation, provider identity/error contract | PASS |
| S01 | 04 | node --check all JS files | 57 files, 0 syntax failures | PASS |
| S02 | 04 | compare baseline asset bytes and core formula source | 150/150 assets, style identical; core only version changed; no removed members | PASS |
| S03 | 04,06 | source inspection | vision mount only, original manual OCR/import confirmation retained; existing version test references updated without relaxing criterion | STATIC |
| B01 | 02,03,04,05 | authored Chromium/Playwright module-only browser fixture | navigation to localhost and intercepted fixture origin blocked by administrator before page load; no assertions reached | BLOCKED |
| R01 | 04 | existing entire test suite | not executed; archived tests/source scripts not run | NOT_RUN |
| R02 | 01,02,05 | actual deployed Worker, Gemini and OpenRouter credentials/vision | no deployment, keys, or account validation | NOT_RUN |
| R03 | 04 | native app, PWA, accessibility, browser/CORS and install/upgrade | not executed | NOT_RUN |
| D01 | 03 | independent nutrition expert, real labels, consent/privacy review | not executed | NOT_RUN |
| L01 | 04 | rights of bundled existing dataset/photos | unresolved | BLOCKED |

Test evidence: TEST_OUTPUT_GATEWAY_RC6.txt, TEST_OUTPUT_NUTRIBESTIE_RC6.txt, SYNTAX_RC6.txt. Gateway tests in separate gateway archive. Existing dataset unchanged, not newly licensed. Source code does not guarantee Gemini free tier if account is billing-enabled. No per-user or distributed rate limit; token protection for trusted pilot only. CORS not authentication. Prompt/validation do not prove extraction accuracy or exclude all sensitive content. Worker/provider requests and retention depend on their services. No real photo sent. Release candidate for restricted tests only. Rollback RC5 FULL and disable Worker/rotate secrets; no migration.
