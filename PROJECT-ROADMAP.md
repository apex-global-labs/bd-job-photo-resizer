# BD Job Photo Resizer — Integrated Project Roadmap

**Project:** BD Job Photo Resizer  
**Hosting:** GitHub Pages + GitHub Actions (free)  
**Processing:** Browser-local Canvas and browser APIs; no image-processing server  
**Budget:** ৳0. No paid domain, hosting, API, theme, plugin or SEO service.

## Delivery principles
- Preserve existing resize, crop, format conversion and compression behavior unless a regression is identified and tested.
- Every change is developed on a feature branch, tested by Playwright/GitHub Actions, reviewed, then merged and deployed only after checks pass.
- Distinguish automated test results from manual device checks, public live checks, Search Console indexing and AdSense decisions.
- Never describe convenience presets as official recruitment standards.
- Never promise Google rankings, indexing, traffic or AdSense approval.

## Six integrated phases

| Phase | Scope | Acceptance evidence |
|---|---|---|
| 1. Foundation & Branding | Product identity, responsive shell, Bengali/English UX, theme, accessible navigation | Browser tests, keyboard checks, responsive viewport checks |
| 2. Core Tools | Photo/signature resize, crop, compression, custom dimensions, JPG/PNG/WebP conversion and validation | Pixel dimensions, output MIME type, real Blob byte-size checks, error cases |
| 3. Advanced Tools | Batch resize, image-to-PDF, passport workflow, reusable job presets and richer previews | Multi-file tests, PDF signature/page count validation, memory/error handling |
| 4. SEO & Content | Unique tool pages, Bengali/English guides, FAQ, structured data, sitemap, canonicals, internal links | XML/link/meta/schema validation, content review |
| 5. Testing & Monetization | Cross-browser/mobile, keyboard/screen-reader, privacy, performance, AdSense policy-readiness | Playwright, Lighthouse evidence, manual device checklist, privacy/policy review |
| 6. Launch & Growth | GitHub Pages release, Search Console sitemap/URL inspection, free analytics options, maintenance | Successful deploy run, live HTTP checks, GSC status reported separately |

## Current verified baseline (13 Dec 2026)
- Phase 1 and the existing core single-image tools are present in the repository.
- Phase 2 premium homepage UI was merged in PR #3.
- GitHub Actions run #34 completed successfully: browser/SEO smoke test, Pages artifact build and deployment all passed.
- Search Console indexing, real Android/iOS manual checks and AdSense approval are not established by the Actions run.

## Current integrated delivery status
- Phase 1–2: delivered; premium homepage UI is merged and its Playwright, build and Pages deployment checks passed in run #34.
- Phase 3: batch image resizing and multi-image A4 PDF generation were merged in PR #4 after Playwright and build checks passed. PR checks now skip production deployment; the production push workflow remains responsible for publishing main.
- Phase 4: PR #5 adds Bengali landing pages for all seven core tools, reciprocal hreflang, structured metadata, sitemap coverage and accessibility-first navigation. Validation is pending.
- Phase 5: site-wide persistent dark/light theme and automatic skip navigation are being added to content and tool pages. Playwright now checks keyboard skip links and theme persistence across the complete page set. Manual Android/iOS, screen-reader and Lighthouse evidence remains outstanding.
- Phase 6: GitHub Pages deployment is automated on main. Search Console indexing, analytics setup and AdSense review remain external/manual tasks; no approval or ranking is assumed.


## Premium tool-suite expansion (13 Dec 2026)
- Precision editing controls are being added to the shared workspace: 90° rotation, horizontal/vertical flip, zoom-assisted crop, selectable background and transparent PNG output, iterative lossy compression targeting, and before/after size diagnostics.
- Batch workflow expansion: progress feedback, best-effort KB target and ZIP export of completed outputs.
- PDF workflow expansion: A4, US Letter or image-proportional pages, orientation, margins and JPEG quality settings.
- These are browser-local features; the GitHub Pages static-hosting model remains unchanged. They must pass the current browser workflow before release.


## SEO master upgrade (13 Dec 2026)
- Added SoftwareApplication metadata to English core tool landing pages and Bengali advanced-tool pages; added Article metadata to all eight bilingual applicant guides and CollectionPage/ItemList metadata to the tools directory.
- Added visible FAQ-aligned FAQPage data to the seven English core tool pages. Structured data is descriptive only and does not guarantee rich results or ranking.
- Expanded browser SEO smoke coverage to include the complete bilingual tool and guide set and JSON-LD parse validation. Sitemap remains a static inventory and is checked against local repository files.
- External Search Console actions, live indexing, backlink acquisition, Lighthouse field data and AdSense decisions remain separate from repository tests.


## Direct tool-first UX and SEO expansion (13 Dec 2026)
- Core English and Bengali tool landing pages place the live shared image workspace before explanatory SEO content; tool-specific presets are preselected from each landing page.
- The workspace uses a responsive auto-height embedded view. The redundant “Open/Explore tool” CTA is removed; SEO copy, FAQs, breadcrumbs and related-tool links remain below the interactive workspace.
- Expanded per-page Open Graph/Twitter metadata, author metadata, BreadcrumbList JSON-LD, Bengali FAQPage JSON-LD aligned to visible FAQs, and related bilingual internal links.
- Browser smoke coverage checks direct tool visibility, correct preset selection, iframe height updates, absence of redundant CTA, and existing sitemap/canonical/hreflang/schema/link checks.
- SEO remains quality-led: no keyword stuffing, purchased links, false official requirements, ranking guarantees or indexing guarantees.
