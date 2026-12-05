# GP_WORLD 3.0 verification

Verified locally on 30 November 2026 (Asia/Calcutta). No public deployment, domain setup, remote push or tunnel was performed. The reference image was used with the built-in image tool; the résumé stayed local.

## Build and checks

| Check | Observed result |
| --- | --- |
| Strict TypeScript | Passed standalone checks and the final Next production build |
| ESLint | Passed with no errors or warnings |
| Production build | Passed; all 23 generated entries completed |
| Full production suite | Initial 26 tests passed in 4.6 minutes; final 27-test rerun includes the touch-swipe regression |
| Final visual/accessibility recheck | Three targeted checks passed after layout refinement |
| Automated accessibility | 46 states, zero reported violations |
| Screenshot capture | 54 actual browser captures at the documented viewports |
| Public résumé | Two pages, 52,573 bytes; text extraction confirms the private phone number is excluded |

Historical final 27-test run: interrupted by the inactive host/user interruption; 21 passed and 6 failed or timed out over an abnormal 10.2-hour wall time. It is not a clean final pass. Current GP_WORLD 3.1 verification is recorded separately in ../gp-world-3.1/verification.md.

Commands: `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build`, and `npm.cmd test` with `TEST_BASE_URL=http://127.0.0.1:3001`. Playwright uses installed headless Chrome. Development stays on loopback port 3000; production verification uses a separate temporary loopback preview.

## Verified behaviour

- Exactly four primary tabs and working professional, résumé and three project routes.
- Actual illustrated Pixi renderer; no active procedural Three.js studio/avatar.
- Natural document scrolling, chapter jumps, rapid/reverse scrolling, deterministic camera/path sampling and restored World position on browser Back. History snapshots also support forward restoration.
- Genuine transparent sprite atlases, valid frame rectangles, 18 clip states and 65 unique active image-frame regions. Directional walking, stand/sit, page turns, typing, electronics, painting, camera and stylized dance use illustrated frames.
- Floor boundaries, expanded-footprint collisions, prevention of tunnelling, and paths around obstacles. Free Roam keys/touch controls, nearby interaction and return to the saved story position work.
- Touch swiping is tested with Chrome touch events; a swipe scrolls without opening a profile dialog. Object activation uses a completed click/tap.
- Eight actual discoveries persist, unlock World Explorer at 8/8, deduplicate, and reset to a genuinely empty 0/8 bar.
- All eleven GouriOS apps open. Terminal history survives minimise/restore; commands are a safe whitelist; unknown JavaScript remains text. Scrollable app bodies are keyboard-focusable.
- Camera/art room objects select relevant Gallery content and restore keyboard focus to the room-map trigger.
- All six synthetic engineering experiments: BLE scan/connect/read/write/reset; MQTT wildcards/queues/drops/connection controls; signal controls changing real geometry; device state/telemetry/interruption/recovery; circuit validation/reward/reset; local educational keyword retrieval.
- Actual distinct day/night architectural and furniture paintings, saved theme, reduced-motion scene, readable fallback, and retained content without WebGL.
- Audio starts silent with no AudioContext. Explicit play creates real synthesis; mute/pause/volume work; reload does not autoplay.
- Clipboard copies the real résumé email. Contact uses mailto and supplied professional links; no message backend is simulated.

The accessibility checks use axe WCAG 2 A/AA and 2.1 A/AA tags over both themes, six routes, all experiment views, every GouriOS app and inventory. Keyboard/dialog/navigation checks supplement the scans. This is not a claim of complete WCAG certification or a screen-reader audit. Data: [accessibility.json](accessibility.json).

## Visual review and reference comparison

The authoritative file was visually inspected: `C:\Users\prgou\Downloads\Gouri’s Cozy Portfolio World.png`. The user confirmed it despite the brief's `(2)` filename. Actual rendered screenshots were inspected after integration; an overlapping skill-tree panel and an early capture taken before its chapter settled were corrected and recaptured.

| Aspect | Observed comparison |
| --- | --- |
| Face | Large glossy brown eyes, rounded warm face, rosy cheeks and gentle expression are retained; generated action frames have small differences |
| Hair | Long voluminous dark curls, half-up bun, warm highlights and golden flower are retained; exact curl shapes vary |
| Outfit | Cream knit sweater, olive trousers, cream sneakers, beige cat headphones and pixel-cat laptop are retained |
| Room | Lab/library left, workstation/trophies centre, garden window/easel/dance accessories right and beanbag/cat foreground closely follow the reference |
| Lighting | Separate golden day and moonlit/amber night paintings change the actual environment |
| Interface | Four tabs, restrained pixel typography, warm game panels and real discovery progress; fictional reference XP was not copied |
| Animation | Drawn frames and 2.5D parallax replace the rejected low-detail procedural models; limited-frame production differences remain |

The result is a working illustrated reconstruction, not a pixel-identical reproduction or a fully authored animation production. `artStatus` remains `vertical-slice`, not `approved`, to make that distinction explicit.

## Screenshot index

The [screenshots folder](screenshots) contains 54 current captures. Intermediate drafts are preserved privately outside this folder.

| Requested view | Files |
| --- | --- |
| Opening door | `light-chapter-00.png`, `dark-chapter-00.png` |
| Studio and original seated character | `light-chapter-01.png`, `dark-chapter-01.png` |
| Education / career / workbench | `*-chapter-02.png`, `*-chapter-03.png`, `*-chapter-04.png` |
| Skill tree / creativity / achievements / closing | `*-chapter-05.png` through `*-chapter-08.png` |
| Free Roam / virtual computer | `*-free-roam.png`, `*-gouri-os.png` |
| Professional sections | `*-my-work.png`, `*-playground.png`, `*-connect.png` |
| Six experiments | `*-experiment-*.png` |
| Responsive World | Both themes at 1920x1080, 1440x900, 1366x768, 768x1024 and 390x844 |
| Phone pages and OS | `mobile-my-work.png`, `mobile-playground.png`, `mobile-connect.png`, `mobile-gouri-os.png` |

Full-page phone captures preserve the browser's fixed navigation at the viewport position; they are not manually assembled illustrations.

## Measured performance

One local observation per viewport, fresh browser contexts in one installed headless Chrome process, production server, reduced motion, no CPU/network throttling. Desktop was measured before the phone context; these are not independently cold physical-device benchmarks. Full data: [performance.json](performance.json).

| Viewport width | FCP / DOM LCP | First Pixi update | All world frames ready | CLS |
| --- | ---: | ---: | ---: | ---: |
| 1440 | 1.568 s | 2.757 s | 3.290 s | 0.00143 |
| 390 | 0.584 s | 1.648 s | 2.160 s | 0.00142 |

Canvas imagery is not represented by the browser's DOM LCP candidate; the separate renderer timestamps matter. Window resource timing omits some worker fetches and must not be presented as total network weight. The complete 22-file optimized artwork set occupies 8,133,740 bytes, including fallback/reference plates. Startup loads the current environment and seated identity first, then warms action atlases and the other atmosphere. No external page-request origins were observed; all runtime asset paths are local. No frame rate, mobile-device score or leak-free memory claim is made.

## Remaining limitations and missing materials

1. Exact frame-to-frame facial identity, curl placement and head registration are not guaranteed by reference-guided generation. Limited-frame poses can show small registration/scale changes. Left-facing movement is mirrored. Dedicated headphone/head-tilt/looking-around artwork and separated character layers remain missing; exact replacement specifications are in [character-specification.md](character-specification.md).
2. Architecture still groups windows/outdoors/curtains/vines; much furniture shares an alpha sheet. Independently animated drawers, clouds, curtains, shelf books and every trophy/object transformation are not complete. Depth sorting is implemented for the character and independent foreground props; it is not a full per-furniture scene segmentation.
3. Actual personal paintings, photos and dance media were not supplied. Gallery studies and environmental paintings are labelled decorative. The stylized character dance is not real footage or independently reviewed classical technique.
4. BLE/MQTT are educational browser simulations, not complete production protocol stacks. AI Corner is keyword retrieval, not an LLM or a verified completed professional AI project.
5. Project repositories, course credential URLs/dates and detailed evaluation evidence remain absent; none were invented. Current employment/contact facts reflect the supplied résumé and need review before any future public release.
6. Browser QA used Chrome and viewport/touch emulation. Physical phones, Safari/Firefox, assistive-technology reading and long-duration GPU/memory profiling were not tested.

## Recovery and provenance

V1 and V2 recoverable source checkpoints remain in `private/checkpoints/`. The V2 checkpoint has 141 files and a recorded SHA-256. The original private résumé/reference inputs are unchanged. Lossless copies of 22 generated masters are preserved in `private/assets/gp-world-3/masters`; optimized runtime assets are in `public/assets/`. See [asset-manifest.md](asset-manifest.md), [asset-files.json](asset-files.json) and the complete 23-prompt [generation record](asset-prompts.json). The canonical private extraction report is `private/content-source-report.md` and is never imported or served.
