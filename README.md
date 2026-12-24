# BD Job Photo Resizer Pro

Free, static, browser-based photo and signature preparation tools for Bangladesh job applicants.

## Live site
https://apex-global-labs.github.io/bd-job-photo-resizer/

## Features
- 300×300 px job photo and 300×80 px signature convenience presets
- 35×45 mm at 300 DPI convenience preset (413×531 px)
- Custom pixel dimensions (1–5000 px)
- Cover/contain fit and horizontal/vertical crop positioning
- JPG, PNG and WebP export where supported by the browser
- Best-effort target-size compression for lossy formats
- English/Bengali homepage interface toggle
- Dedicated SEO landing pages for photo, signature, compression, conversion, custom resizing, batch resizing and image-to-PDF
- Bengali and English applicant guides
- Bengali landing pages for all seven core tools, with reciprocal hreflang and localized instructions
- Batch image resizing (up to 20 images) and multi-image A4 PDF conversion (up to 10 images), processed locally in the browser
- Six-phase integrated roadmap in PROJECT-ROADMAP.md
- Launch and growth operations playbook in LAUNCH-AND-GROWTH.md
- Premium mobile-first workspace with drag-and-drop upload, persistent site-wide dark/light theme, accessible controls and skip navigation, custom SVG branding, reset and local browser processing
- About, Contact, Privacy and Terms pages
- XML sitemap and robots.txt
- GitHub Actions browser smoke tests before deployment

## Local development
Run a static server from the repository root, for example: `python3 -m http.server 4173`.

## Deployment
GitHub Actions runs browser/SEO smoke tests, builds the Pages artifact and deploys to GitHub Pages.

## File-size unit policy
- Main single-image Resizer uses decimal units: **1 KB = 1000 bytes** (UI, engine and tests).
- Legacy Batch Resizer and Image to PDF retain their existing binary conversion: **1 KB = 1024 bytes**. This is an explicit compatibility exception; their protected source files are intentionally unchanged.

## Important limitations
Presets are conveniences, not official requirements. Always follow the exact recruitment circular and portal instructions. KB targets are best-effort and cannot be guaranteed; PNG is lossless. This tool does not certify passport-photo or recruitment compliance. Image processing occurs in the user's browser and selected images are not uploaded to this site's image-processing server.

## AdSense readiness
The site includes original utility pages, guides, About, Contact, Privacy and Terms pages. AdSense code is not installed and approval is not guaranteed. Review policies and the complete live site before applying.
