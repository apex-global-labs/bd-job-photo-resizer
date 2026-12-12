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

## Current integrated delivery
- Add browser-only batch image resizing with per-file downloads.
- Add browser-only multi-image to A4 PDF conversion.
- Add advanced-tool pages to homepage navigation, sitemap and automated coverage.
- Continue with bilingual tool documentation, schema and complete core/advanced regression tests.
