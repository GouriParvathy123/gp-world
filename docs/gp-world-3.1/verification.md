# GP_WORLD 3.1 — verification

Verified locally on 30 November 2026, Asia/Calcutta. Working preview: **http://localhost:3000**. No deployment, tunnel, remote push, domain change or external asset upload was performed.

## Results

| Check | Observed result |
| --- | --- |
| Production build | Passed; all 23 generated entries completed |
| Standalone TypeScript | Passed |
| ESLint | Passed with no errors or warnings |
| Full production regression run | 32 passed, no failures, skips or flaky results; 12.2 minutes |
| Affected UI regressions after mobile/scroll refinements | 18 passed, no failures, skips or flaky results; 3.8 minutes |
| Additional resize regression | Passed phone chapter jumps, real dialogue alignment, desktop/tablet/phone resizing and returning from resized Free Roam |
| Automated accessibility | 46 desktop/application states plus 20 additional phone states; zero reported WCAG 2/2.1 A/AA violations |
| Browser errors in additional phone review | None |
| Screenshots | 162 actual browser PNGs, including both themes and every phone chapter |
| Approved artwork preservation | All 21 retained library WebPs have unchanged SHA-256 hashes |
| Professional content preservation | `content/portfolio.ts` is byte-for-byte unchanged from the pre-change checkpoint |
| Public résumé | Two pages, 52,573 bytes; local extraction confirms the private phone number is excluded |
| Local dev launcher | Reused the existing portfolio on port 3000 without starting a conflicting second server |

The full run preceded the final phone framing and resize fixes. Those affected flows were then checked in the focused 18-test run and the additional 20-state phone review. The runs are reported separately; this is not a claim that a 50-test suite ran once.

Evidence: [full run](full-suite-32.json), [focused run](focused-regressions.json), [desktop accessibility](accessibility.json), [phone review and accessibility](detail-review.json), [artwork audit](preservation-audit.json), [content hashes](content-preservation.json).

The requested layout matrix was captured in both themes at **1920×1080, 1440×900, 1366×768, 1024×768, 768×1024 and 390×844**. It covers World, My Work, Playground, Connect, résumé, GouriOS and Start. Additional images cover nine story chapters, Free Roam, six experiments, and phone Gallery, Skills, Music, Settings, Help and Credits. Horizontal overflow checks passed throughout the matrix.

## What was exercised

- Four primary tabs, direct professional access, three project dossiers, contact clipboard/mailto links and the public PDF.
- Reversible scroll/camera paths, directional sprite frames, chapter buttons, collision/pathfinding, keyboard/touch movement, nearby interaction and browser Back restoration.
- All eight discoveries, persistence, unique rewards, a true empty reset, cancellation and confirmation of that reset.
- All eleven GouriOS apps; Start and keyboard focus; bounded dragging; minimise/restore; maximise/restore; mobile window bounds; Help/Credits; safe Terminal commands and Up/Down history.
- No audio before a gesture; actual synthesis, volume/mute, pause, and elapsed playback surviving a closed Music window. The illustrated lamp toggles its added glow and opens Music.
- BLE/GATT, MQTT, waveform controls, interrupted/recovered telemetry, circuit validation and local educational retrieval. Data stays synthetic.
- Actual day/night assets, persisted preferences, reduced motion and the readable WebGL fallback.

The responsive review found and fixed tablet Connect overflow, vertically stacked/clipped phone movement controls, label/name mismatches, dark taskbar contrast, standing poses behind the phone HUD and phone chapter drift caused by measuring the full viewport instead of the actual stage. Resizing now waits for settled layout bounds and preserves the same story point.

## Timing observation

One clean local production observation in installed headless Chrome, with fresh contexts, no CPU/network throttling and reduced motion. Both sizes used the same browser process, so cache and host load affect comparisons. These are observations, not a physical-phone benchmark or an FPS promise.

| Measurement | 1440×1000 | 390×844 |
| --- | ---: | ---: |
| First contentful / largest contentful paint | 2.476 s | 0.512 s |
| First Pixi update | 3.927 s | 1.966 s |
| All-sprite-ready canvas observed | 4.958 s | 2.618 s |
| Cumulative layout shift | 0.00068 | 0.01387 |
| Observed external page origins | 0 | 0 |

See [raw timing data](performance.json). Browser LCP does not measure the full canvas artwork. Window resource timing recorded approximately 0.75 MB, **excluding Pixi worker fetches**; it is not total page weight. The retained WebP library totals 7,770,612 bytes. Image quality was preserved. No controlled before/after speedup or measured frame rate is claimed.

The renderer uses one capped Pixi ticker, pauses while hidden/offscreen or covered by a modal, and respects reduced motion and rendering quality. It does not introduce a separate animation loop per ambient effect.

## Screens to review

- Desktop: [day studio](screenshots/light-chapter-01.png), [night studio](screenshots/dark-chapter-01.png), [entrance](screenshots/light-chapter-00.png), [GouriOS](screenshots/light-gouri-os.png).
- Phone: [reading](screenshots/light-mobile-chapter-02.png), [skills](screenshots/light-mobile-chapter-05.png), [creative corner](screenshots/light-mobile-chapter-06.png), [ending](screenshots/light-mobile-chapter-08.png), [Free Roam](screenshots/light-mobile-free-roam.png), [Start](screenshots/dark-mobile-start-menu.png).
- Compare the [approved v3 studio](../gp-world-3/screenshots/light-chapter-01.png) with the [refined studio](screenshots/light-chapter-01.png). The source artwork is unchanged.

## Limits and recovery

Personal photographs, artworks and dance media were not supplied; Gallery has honest empty states. No replacement dance animation or new character artwork was made. Static curtain fabric and existing sprite registration differences remain; no cloth deformation, rain system or pixel-identical motion is claimed. Automated accessibility checks do not replace manual testing with every screen reader, GPU or physical device.

Only the disliked public dance atlas was retired; Bharatanatyam content, achievements, ghungroo and creative memories remain. The retired atlas and complete v3 source are recoverable. See [implementation and safe restore instructions](implementation.md) for the checkpoint path, SHA-256 and extraction steps.
