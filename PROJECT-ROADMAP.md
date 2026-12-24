# BD Job Photo Resizer — Integrated Project Roadmap

**Hosting:** Free GitHub Pages  
**Processing:** Browser-local image processing; no image-processing backend  
**Scope:** Existing 63 public HTML routes (including clean routes and legacy aliases)

## Delivery guardrails
- Preserve the existing image engine, dimensions, file-size rules, formats, batch/PDF behavior, route inventory and privacy boundaries.
- Do not add paid services, backend processing, analytics, advertising, service workers or PWA caching without separate approval.
- Keep convenience presets distinct from official recruitment requirements.
- Keep all work in PR #19 until the final combined checks pass and the user separately authorizes merge and deployment.
- Report automated checks, manual device checks, live deployment, Search Console indexing and AdSense decisions separately. Never assume green.

## Six-phase delivery plan and current PR scope

| Phase | Delivered scope in PR #19 | Acceptance evidence |
|---|---|---|
| 1 — Premium Homepage Hero | Dark emerald hero, primary CTA, decorative photo/signature previews, existing language/mode controls and workspace anchor retained; reduced-motion styling | Chromium interaction and responsive checks; reduced-motion emulation |
| 2 — Site-wide Motion | Scroll reveal, card stagger and restrained hover motion with progressive enhancement; content remains visible without JavaScript/IntersectionObserver | Normal-motion and reduced-motion browser checks across page types |
| 3 — Advanced Workspace | Scoped presentation for existing batch resize and image-to-PDF pages; processing behavior unchanged | Existing batch/PDF regression tests and reduced-motion hover checks |
| 4 — Bilingual SEO Content | Existing English/Bengali guides expanded with upload/export checklists, FAQs and contextual internal links | 63-route inventory, clean/legacy alias parity, metadata, canonical, hreflang, link, sitemap and JSON-LD checks |
| 5 — Testing & Monetization Readiness | Browser/SEO/privacy assertions, all-route accessibility sweep, manual device and Lighthouse evidence checklist | Combined Playwright/Chromium regression; accessibility checks on every public HTML route; manual checks reported separately |
| 6 — Launch & Growth Operations | Release gates, Search Console review routine, first-30-day content plan, metrics and separate AdSense policy gate | Final SHA CI/build evidence; authorized release and live verification later; external outcomes never guaranteed |

## Current release state — 24 December 2026
- PR #19 is open and draft. Its branch is feat/premium-homepage-motion-phase-1.
- Phases 1–6 are implemented in the draft PR, but the final combined test gate has not yet passed.
- A re-audit found two Bengali guide legacy .html aliases that had not been synchronized with their clean-route index.html counterparts. Both legacy aliases have now been synchronized with their clean-route counterparts.
- The advanced workspace upload hover had a transform under prefers-reduced-motion; the reduced-motion rule now removes that hover transform and is covered by browser regression.
- Accessibility assertions now cover all 63 public HTML routes, including document language, main landmark, one primary heading, skip-link behavior, accessible names for buttons/links, labeled form controls and image alt attributes.
- The roadmap is being reconciled with the actual six-phase PR #19 scope; older historical phase/PR statements are not release evidence.
- Run #143 previously failed at browser/SEO smoke tests. Its failure was traced to Bengali alias parity. The new final combined run must execute on the resulting final PR head SHA.

## Final verification gate
1. Confirm all 63 public HTML files remain present and all 31 legacy .html aliases are byte-identical to their clean-route /index.html counterparts.
2. Run the complete existing image-engine, editor, batch ZIP, image-to-PDF, output-size, privacy/network and responsive regression suite.
3. Run the complete SEO inventory: sitemap, robots, clean routes, local links, unique titles/descriptions, canonicals, Open Graph/Twitter metadata, hreflang and JSON-LD validity.
4. Run accessibility checks on every public HTML route and reduced-motion checks for hero, site-wide reveal and advanced workspace hover.
5. Require GitHub Actions browser/SEO tests and Pages artifact build to pass on the same final PR head SHA. PR validation must not deploy.
6. Record Android Chrome, iOS Safari, screen-reader, privacy/network and Lighthouse evidence separately; automated Chromium is not a substitute for these manual checks.
7. Do not merge or deploy until the user explicitly authorizes that final release step.

## Growth and external outcomes
Search Console indexing, ranking, traffic, analytics availability and AdSense approval are not guaranteed by code changes or CI. Follow LAUNCH-AND-GROWTH.md only after an authorized release; do not introduce tracking or advertising as part of this PR.
