# BD Job Photo Resizer — Quality, Testing & Release Notes

## Product scope
A free, static, browser-based image preparation toolkit for Bangladesh job applicants. Hosting and deployment use GitHub Pages and GitHub Actions. No paid hosting, API, domain, analytics, or advertising integration is required.

## Current tools
- Job photo preset: 300 × 300 px (convenience only; not a universal recruitment standard).
- Signature preset: 300 × 80 px (convenience only; not a universal recruitment standard).
- 35 × 45 mm convenience preset: approximately 413 × 531 px at 300 DPI.
- Custom dimensions: 1–5000 px per side.
- Image formats: JPG, PNG and WebP, subject to browser encoding support.
- Fit modes: cover (crop to fill) and contain (show the full image).
- Crop positioning: horizontal and vertical controls.
- Best-effort KB targets for lossy formats with iterative quality search and actual output-size reporting. PNG is lossless and the target cannot be guaranteed.
- Precision editor: 90-degree rotation, horizontal/vertical flip, zoom-assisted crop framing, crop positioning and selectable output background/PNG transparency.
- Before/after file-size comparison, real encoded Blob size and explicit target-limit status.
- Browser-local Canvas processing; selected source images are not uploaded to this project's image-processing server.

## Important limitations
Presets do not represent official government or recruitment standards. The user must follow the current recruitment notice and destination portal. Pixel dimensions do not validate background, head position, identity, recency, signature authenticity, or portal acceptance. A selected compression target is not a guarantee.

## Advanced tools
- Batch image resizer: up to 20 JPG/PNG/WebP images, each up to 15 MB, with shared dimensions, fit, format, quality, best-effort KB target, progress and individual downloads; successful outputs can also be packaged into one ZIP.
- Image-to-PDF: up to 10 JPG/PNG/WebP images, each up to 15 MB, embedded as individual pages with A4/US Letter/original-proportion page sizing, portrait/landscape orientation, adjustable margins and image quality.
- Both tools run entirely in the browser; no image upload service or external runtime dependency is used.

## Site-wide accessibility checks
- Every public HTML route, including clean routes and legacy aliases, must expose a keyboard skip link before the page header/content.
- Automated route sweep checks document language, exactly one main landmark and H1, skip-link target/name/first keyboard focus, accessible names for buttons and links, associated labels or accessible names for form controls, and alt attributes on images.
- Reduced-motion browser coverage verifies the homepage hero motion and advanced workspace hover states are suppressed when the user requests reduced motion.
- Theme preference persists across homepage, tool landing pages, Bengali pages, guides and policy pages.
- Dark theme retains readable text, links, form controls and footer contrast.
- Automated checks do not replace manual keyboard, screen-reader, Android Chrome or iOS Safari review.

## Integrated project acceptance checks
- Batch resize must produce one output per valid input, retain the selected MIME type, respect dimension limits, and reject unsupported formats and files over 15 MB.
- Image-to-PDF must produce a valid PDF header, correct page count, A4 page boxes, and a downloadable file; unsupported inputs and oversized batches must be rejected.
- Bengali core and advanced pages must have unique titles, descriptions, canonicals and reciprocal hreflang alternates.
- All 63 public HTML files must remain present; all 31 legacy .html aliases must be byte-identical to their clean-route /index.html counterparts.

## Automated checks
The GitHub Actions workflow runs Playwright Chromium tests before deploying to GitHub Pages. The browser test checks:
- Rotation, flips, zoom framing controls and output size diagnostics.
- Batch ZIP export and selected PDF page-size/margin/quality controls.
- Sitemap entries point to files in the repository.
- Each indexed page has a unique title, useful meta description and canonical URL.
- Local links resolve to existing files.
- Photo and signature presets, custom dimensions and JPG/PNG/WebP output.
- Bengali/English language toggle in both directions.
- Reset followed by a fresh image upload and processing.
- Tool deep links can preselect a preset, format and compression target.
- No horizontal overflow at 320, 360, 390, 768, 1024 and 1440 CSS-pixel viewport widths.

A successful workflow run is required before describing the latest source as tested and deployed. A previous successful run does not certify later commits.

## Search and monetization readiness checklist
- Keep sitemap.xml and robots.txt aligned with real, useful pages.
- Keep page titles, descriptions and canonicals unique and accurate.
- Publish original, genuinely useful instructions; avoid mass-produced doorway pages.
- Keep About, Contact, Privacy and Terms accessible.
- Do not add advertising until the site has been reviewed for content quality, navigation, privacy disclosures and policy compliance.
- Google decides whether and how to show title snippets and descriptions. Indexing and AdSense approval are not guaranteed.


## SEO master validation additions
- All English and Bengali tool landing pages and applicant guides are included in browser metadata/link checks.
- JSON-LD is required on the homepage, tools directory, every tool landing page and all eight guides; every JSON-LD block must parse as valid JSON.
- Structured data must describe visible page content. FAQ markup mirrors the FAQ text displayed on the relevant English tool pages; it is not a promise of FAQ rich-result display.


## Phase 5 — Testing & Monetization Readiness (pre-release gate)
- Automated regression coverage is maintained in `tests/browser-smoke.mjs`; the complete suite is intentionally run once after all planned phases are complete.
- Final browser matrix: Chromium automation plus manual Android Chrome and iOS Safari checks at narrow mobile, standard mobile, tablet and desktop widths.
- Accessibility review: keyboard-only navigation, visible focus, skip-link behavior, meaningful page language/landmarks/headings, labeled controls, reduced-motion behavior and screen-reader spot checks.
- Privacy review: verify image bytes and source filenames are not sent to third-party endpoints; verify local object URLs are released on reset; inspect every external request and hosting disclosure.
- Performance review: capture mobile and desktop Lighthouse reports for homepage, tool landing page, batch workspace and PDF workspace; report LCP, INP/TBT, CLS, accessibility and best-practices scores without assuming a score.
- Monetization gate: keep AdSense/analytics scripts disabled until the site has passed content, navigation, privacy and policy review. No ads, tracking pixels, consent claims or publisher IDs are added in this phase. Approval is solely Google's decision and is not guaranteed.
- Manual checks and external approvals must be reported separately from automated CI results. Do not call this phase fully verified until the final evidence is collected.


## Phase 6 — Launch & Growth Operations
- Added `LAUNCH-AND-GROWTH.md` with release evidence gates, Search Console review steps, a 30-day content/measurement routine, metric definitions and a separate AdSense policy gate.
- No new public routes, URL changes, sitemap/robots/canonical edits, analytics, advertising, paid services, service worker or backend were introduced.
- Search indexing, ranking, traffic growth and AdSense approval remain external outcomes and are not guaranteed.
