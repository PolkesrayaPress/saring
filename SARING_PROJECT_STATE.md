# SARING | Checkpoint bilingual1

- Project ID: SARING
- Candidate: 1.0.0-rc13-design2.7-manualai1-bilingual1
- Development baseline: 1.0.0-rc13-design2.7-manualai1
- Update ZIP baseline: 1.0.0-rc13-design2.7-i18n4 (includes the manualai1 changes)
- Status: CANDIDATE, staging only
- Scope: ID/EN presentation for active application routes, guide, FAQ and photo manager; preserve manual label entry and optional user-controlled AI JSON import.
- Non-goals: OCR reactivation, API configuration, source catalog translation, dataset or calculation changes, production deployment.

## Acceptance criteria and evidence

| ID | Criterion | Evidence | Status |
| --- | --- | --- | --- |
| BI-01 | ID/EN controls translate navigation, forms, options, results and help without clearing input | i18n unit tests, source inspection | STATIC / PASS for unit tests |
| BI-02 | Fifteen guide sections and twenty FAQ entries have English counterparts | i18n-bilingual unit test | PASS |
| BI-03 | Quiz questions/explanations, 30-day activities and meal categories translate | i18n-bilingual unit test | PASS |
| BI-04 | AI prompt changes language; JSON schema and manual verification remain | targeted AI tests | PASS |
| BI-05 | New translation assets are cached and file paths resolve | static asset check | STATIC |
| BI-06 | Browser flow in ID and EN on mobile/desktop, async data, offline PWA and photo manager | no executable browser available in local environment | NOT_RUN |
| BI-07 | Clinical and regulatory wording in English reviewed by a domain professional | no independent domain review | NOT_RUN |

## Test checkpoint

- Targeted i18n and AI tests passed before final packaging; rerun after last edits.
- Full legacy suite: 554/571 passed, 17 failed. The 17 match the prior manualai1 baseline categories: retired OCR flow expectations and pre-existing manifest/help checks. They are not evidence for bilingual runtime.
- No production or staging deployment was performed.

## Changed files and rollback

The update ZIP contains only changed/new files relative to i18n4 and includes the manualai1 changes. Apply it to a copy of that exact baseline. Before deployment, keep the previous package and export local records. Rollback by restoring the i18n4 files and reopening the site so its service worker cache activates. The source catalogs and user records are not part of this patch.

## Next checkpoint

Inspect every route in a real browser at desktop and mobile widths, exercise an AI JSON import, calculation, diary save, guide/FAQ language switch, asynchronous catalog rendering, photo manager and offline reload. Review BPOM/WHO wording with a qualified editor before treating this as stable.
