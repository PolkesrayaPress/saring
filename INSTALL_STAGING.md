# SARING bilingual1 | Staging update

Base: SARING v1.0.0-rc13-design2.7-i18n4. This package includes the later manual entry and optional personal AI changes. It contains changed files only, not the full food/photo datasets.

1. Copy the complete i18n4 site to a staging folder. Back up the site and export any local records from the browser that will be used for testing.
2. Compare the i18n4 files with the before hashes in the accompanying manifest. Stop if the version or hashes do not match; reconcile the source rather than overwriting an unknown version.
3. Extract the ZIP at the root of the staging copy, preserving paths. Do not remove the unchanged assets and datasets.
4. Serve the staging folder over HTTP/HTTPS. Open every route in ID and EN, including the photo manager; test the manual label flow, optional AI JSON import, calculation and diary, plus a reload after the new service worker activates.
5. Review English health and BPOM wording with a qualified editor. Promote only after browser and domain checks. This package does not deploy itself.

Rollback: restore the i18n4 copy and reload after its service worker cache activates. Browser records are not changed by this update, but keep a data backup before testing.
