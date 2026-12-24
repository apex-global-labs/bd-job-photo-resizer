# Launch & Growth Playbook

This operational guide is for the existing free, browser-only BD Job Photo Resizer. It does not authorize deployment, paid services, analytics, advertising, URL migration or new public routes.

## Release status rules
- **Code complete:** changes committed to the release PR.
- **Verified:** final CI and relevant browser evidence pass on the exact PR head SHA.
- **Live:** authorized merge and successful GitHub Pages deployment.
- Search indexing, ranking, traffic growth and AdSense approval are external outcomes, never guaranteed.

## Pre-launch checklist
- [ ] Final combined CI/browser/SEO regression passes on the final PR SHA.
- [ ] All 63 existing HTML routes and legacy aliases remain present and equivalent.
- [ ] English/Bengali pages, hreflang, canonicals, metadata and structured data pass.
- [ ] Sitemap entries resolve to real canonical pages; robots.txt references the existing sitemap.
- [ ] Homepage, directory, tool pages, guides, About, Contact, Privacy and Terms work on mobile and desktop.
- [ ] Android Chrome and iOS Safari manual checks are recorded separately from CI.
- [ ] Keyboard, focus, labels, reduced-motion and screen-reader spot checks are recorded.
- [ ] Network inspection confirms selected image data and source filenames are not sent to image-processing services or unexpected third parties.
- [ ] Mobile/desktop Lighthouse evidence is captured for homepage, a tool page, batch workspace and PDF workspace.
- [ ] After authorized merge, verify the deployed commit and representative live URLs.

## Search Console routine
Use the already verified Google Search Console property. Do not create duplicate properties or change verification tokens during this release.

1. After approved release, inspect the existing sitemap submission and processing status.
2. Inspect representative URLs: homepage, directory, English tool, Bengali tool, guide and both advanced tools.
3. Check whether Google's selected canonical matches the declared canonical.
4. Review indexing exclusions and crawl errors; fix reproducible issues rather than repeatedly requesting indexing for every URL.
5. Compare 28-day Search performance: clicks, impressions, CTR and average position, segmented by page, query and language.
6. Treat low-volume data cautiously; Search Console reporting can lag. Rankings are not release acceptance tests.

## First 30 days after release

### Days 1–3: technical observation
- Confirm deployed SHA, HTTPS, homepage, directory, representative tools, Bengali pages, guides and 404 behavior.
- Check sitemap and URL inspection status.
- Record search and performance baselines where data is available.

### Days 4–14: query and content review
- Find queries with impressions but weak CTR; compare actual page title/description to intent before editing.
- Inspect pages with impressions but weak task completion; improve clarity and contextual links.
- Improve existing guides with original, practical instructions. Avoid doorway pages, near-duplicate content and unsupported claims about official recruitment requirements.
- Add internal links only when they help readers complete a task.

### Days 15–30: careful iteration
- Compare equivalent 28-day windows and annotate changes.
- Prioritize pages with measurable impressions and a clear user problem; do not rewrite every page at once.
- Keep Bengali and English guidance equivalent in meaning, not mechanically translated.
- Re-run relevant checks for every content/code change.

## Metrics
| Area | Measure | Interpretation |
|---|---|---|
| Search visibility | Impressions, clicks, queries, CTR, position | Trends, not guaranteed rankings |
| Indexing | Indexed pages, exclusions, sitemap status | Diagnose page-level issues |
| Experience | LCP, INP/TBT, CLS, mobile usability | Lighthouse is lab evidence; use field data when available |
| Utility | Processing/download completion, errors | Measure only with privacy-respecting approved instrumentation |
| Content | Guide visits, internal paths, user feedback | Improve task completion, not page count |

No analytics or event tracking is installed by this playbook. Any later instrumentation requires separate approval and privacy/consent review.

## AdSense readiness — no approval assumed
- Keep ad and publisher scripts absent until separately approved.
- Review the live site against current Google Publisher Policies and AdSense program policies before applying.
- Ensure each indexed page has distinct, useful content; avoid thin, repetitive or doorway content.
- Keep navigation, About, Contact, Privacy and Terms accessible and accurate.
- Ensure privacy statements match actual network behavior and hosting disclosures.
- Do not add ad placeholders, fake consent banners, fabricated traffic claims or copied content.
- Google alone decides application approval and ad serving. This checklist does not guarantee acceptance.

## Change-control boundaries
- Keep GitHub Pages as the free hosting target.
- No paid APIs, backends, analytics, ads, service workers or PWA caching without separate approval.
- Do not change existing routes, canonicals, sitemap, robots.txt, domain settings or image-processing logic as routine growth work.
- Keep changes in the existing draft PR until the user authorizes final combined tests, merge and deployment.
