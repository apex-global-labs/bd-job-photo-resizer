# Phase B Route Inventory & Design Notes

- Repository: `apex-global-labs/bd-job-photo-resizer`
- Base ref audited: `main`
- HTML files inventoried: **63**
- Non-homepage aliases: **62**; all 31 .html / directory-index pairs have identical Git blob SHA.
- Unique homepage: `index.html`.
- Existing canonical URLs use clean trailing-slash routes.
- Internal outgoing-link audit: **63/63 HTML files checked; 0 broken local href/src/poster targets** against the tracked repository tree.
- `404.html` was absent on main; this PR adds a static GitHub Pages-compatible page.
- Existing route files, aliases, batch-resizer.js, image-to-pdf.js and deploy.yml are preserved.

## Route policy
- Keep all `/<tool-name>/` routes unchanged.
- Keep both `.html` and `/index.html` aliases; no deletion or redirect in Phase B.
- Canonical target remains the clean slash URL; sitemap and internal navigation should prefer clean routes.
- Index clean canonical URLs only; aliases should consolidate through canonical tags.

## Link audit scope
All local `href`, `src`, and `poster` targets found in the 63 HTML files were resolved against the repository tree, including `/bd-job-photo-resizer/` base-prefixed paths, relative paths, clean routes, directory index files, and static assets. No broken local targets were found. External URLs were not tested for availability.

## Shell implementation
- Bangla is the default document language and first-screen language.
- Compact header, H1, local-processing note, Photo / Signature / Custom mode buttons, upload area with browse/drop/paste, quick preset note, and privacy note.
- Existing editor controls and IDs remain in place for the existing app behavior.
- Existing clean route paths and compatibility alias files are untouched.
- Relative asset paths on the homepage support both GitHub Pages project path and root-domain deployment.
- `404.html` detects `/bd-job-photo-resizer/` and falls back to root-domain paths.

## Out of scope / remaining
Phase B remains in progress until browser/mobile/accessibility verification is complete. Phase C–F remain: shared image engine, decimal KB enforcement and blocked downloads, robust image lifecycle cleanup, extended format and memory tests, and SEO/route QA.
