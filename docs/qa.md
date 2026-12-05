# Local verification — 29 November 2026

The application is local-only in `C:\Users\prgou\Portfolio`. The development server is bound to `127.0.0.1:3000`; `http://localhost:3000` returned HTTP 200. Production was separately built and exercised on loopback port 3001. No public deployment, tunnel, repository push, registration or purchase occurred.

## Executed checks

| Check | Actual result |
| --- | --- |
| `npm.cmd run lint` | Passed with no errors or warnings on final source |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run build` | Passed; 16 generated static entries including content, metadata and 404 routes |
| Full Playwright suite against local production | **11 passed in 2.7 minutes** |
| axe WCAG 2 A/AA and WCAG 2.1 A/AA | **18 scans, zero reported violations**: nine main pages × two themes |
| Homepage widths | 1920, 1440, 1280, 1024, 768, 390 and 360 pixels, both themes; no horizontal overflow |
| Other pages | Main pages and BLE case study checked at 360 and 768 pixels; no horizontal overflow |
| Runtime/console errors | None in production route sweep or animated 3D interaction test |
| Local input protection | `/private/content-source-report.md` returns 404; source documents absent from public assets |
| Indexing | Local robots blocks all crawling; local metadata uses noindex/nofollow |

The suite exercised all 12 content routes and internal links; titles; 404; theme persistence through navigation/reload; preservation of the same canvas during theme changes; studio navigation and browser back/forward; forced WebGL fallback; actual message delivery and pause/resume/rate/reset; signal geometry/control changes; gallery filtering, modal Escape and focus restoration; email clipboard; mobile focus trap and Escape; reduced motion; screenshots; and accessibility scans.

A real pointer hover over the rendered laptop produced its Engineering label. Clicking its 3D geometry triggered the camera transition and navigated to Projects with motion enabled. This was tested independently of the HTML studio navigation controls.

Following the full suite, one CSS adjustment enlarged the mobile gallery expansion overlay to cover its entire artwork. It was checked at 390px: both artwork and hit area measured 346 × 355px. The production build, gallery flow and mobile/tablet pages were then checked again. The modal carries an explicit accessible name.

## Visual review and screenshots

46 actual browser screenshots are retained in `docs/screenshots/` (approximately 21 MB total):

- `home-dark-1440.png` and `home-light-1440.png`: desktop, full page.
- `home-dark-390.png`, `home-light-390.png`, and the corresponding 360px captures: mobile, full page.
- Other homepage widths use `home-{theme}-{width}.png`.
- About, Experience, Skills, Projects, Lab, Creative, Learning, Contact and all three case studies have light/dark desktop captures.
- `mobile-*.png` records mobile content pages; `mobile-creative-dialog.png` shows the open gallery dialog.

Rendered images were inspected directly: desktop homepage in both themes, mobile homepages, the lab, gallery modal, and the main content-page compositions. A review sheet was used to inspect About, Experience, Projects, Creative, Learning and Contact together. No reference image had been supplied, so visual comparison used the written art direction.

Refinements included fitting the studio camera to width and height, correcting reduced-motion hydration, rounding SVG waveform coordinates consistently between server and browser, increasing light-theme contrast, aligning accessible names with controls, enlarging touch targets, fixing mobile spacing/footer overlap, preserving full artwork click areas and using a compact footer on Contact. Earlier screenshots were moved into ignored private QA history rather than offered as final proof.

## Measured browser observations

From `node scripts/measure.mjs` against the local production build, fresh Chrome contexts, reduced motion, no simulated CPU or network throttling:

| Viewport | First contentful paint | Largest contentful paint | Cumulative layout shift | Canvas element visible | Transferred resources |
| --- | --- | --- | --- | --- | --- |
| 1440px | 1,644 ms | 1,644 ms | 0.0083 | 1,663 ms | 625,085 bytes |
| 390px | 452 ms | 452 ms | 0.0161 | 1,152 ms | 615,674 bytes |

Zero external request origins were observed in these runs. Raw observations are in `docs/performance-results.json`. Canvas visibility is a DOM timing observation, not proof of GPU frame completion. These are single-machine local measurements, not Lighthouse scores, field Core Web Vitals, FPS benchmarks or evidence of performance on low-end phones. No Lighthouse score is claimed.

## Limits and content review

- Browser coverage is installed desktop Google Chrome with emulated viewport sizes. Firefox, Safari, physical mobile devices and screen readers were not tested.
- Automated accessibility scans and keyboard checks do not establish complete WCAG conformance. Case-study pages have route/visual checks but are not included in the 18-page/theme axe count.
- The browser connector host was unavailable. Playwright used the existing Chrome installation; no browser download was necessary.
- Studio geometry is original and procedural. Orbit movement is intentionally constrained to pointer response and focus transitions; there is no unrestricted free camera.
- No actual portrait, reference concept image, artwork, photography, dance video or application screenshots were supplied. Gallery studies and project diagrams are explicitly decorative/conceptual.
- Project case studies stay within the résumé’s feature descriptions. Unsupported implementation details, numerical outcomes and repository links are omitted.
- The journal has no invented articles; an authoring format is prepared, with rendering/routes deferred until original articles exist. Public résumé download stays disabled pending a sanitised approved file.
- Professional social URLs are transcribed from the résumé; remote profile ownership/availability was not authenticated.

The original résumé was processed locally. npm registry downloads and official framework documentation lookup were used in development. No résumé file or private report was uploaded to a third-party service. No external APIs, database, AI service, analytics, account or paid subscription is required at runtime.
