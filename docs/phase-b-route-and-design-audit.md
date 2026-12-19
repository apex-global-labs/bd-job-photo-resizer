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


## Phase E route / SEO verification addendum

- Phase E branch inventory: **63 HTML route files excluding `404.html`**, resolving to **32 unique clean canonical URLs** (the homepage plus 31 legacy/clean alias pairs).
- Canonical policy: every `.html` alias and `/index.html` twin points to its clean trailing-slash route; keep aliases as compatibility copies and do not index them separately. Alias pairs are kept byte-identical after metadata updates.
- Sitemap policy: **32 clean canonical URLs only**; `.html` and `/index.html` aliases are excluded. `robots.txt` allows crawling and references the project-base sitemap.
- The static `404.html` remains a real GitHub Pages 404 page with `noindex,follow` and runtime base-path-safe navigation; it is intentionally not canonicalized or listed in the sitemap.
- Unique titles/descriptions, one H1, canonical URL, OG/Twitter title/description/image and matching `og:url` are standardized and smoke-tested across all 32 canonical routes (including the `/tools/` directory page). The homepage's OG/Twitter image and structured-data logo URLs were corrected to include `/bd-job-photo-resizer/assets/`.
- Image bytes, selected filename, EXIF and temporary preview URL are not intentionally transmitted. Repository code search found no Google Analytics, AdSense, gtag, Google Tag Manager or `sendBeacon` tracking markers; smoke tests now guard against those integrations in tool HTML and image-engine/app source.
- Decimal KB policy remains **1 KB = 1000 bytes**; min/max failure leaves download disabled and now exposes a specific reason plus Reset KB limits and Edit custom KB limits actions.
- Content decision: Bengali guidance, preset explanations, FAQ, official BPSC reference and no-acceptance-guarantee disclaimer are placed below the homepage tool workspace. Presets are informational; the specific recruitment notice/application portal remains authoritative.


## Explicit legacy KB-unit exception
- Main single-image Resizer UI, engine and tests use decimal KB: **1 KB = 1000 bytes**.
- Protected legacy `assets/batch-resizer.js` and `assets/image-to-pdf.js` retain their existing binary display/conversion behavior: **1 KB = 1024 bytes**.
- This is an explicit compatibility exception, not a repo-wide uniform KB policy. The protected legacy files are not modified by this phase.
