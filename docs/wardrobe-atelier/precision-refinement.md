# Wardrobe precision refinement

This pass retains the atelier architecture, character resolver, artwork, outfit definitions, World and approved desktop. Desktop workspace rows now reserve intrinsic header/footer space and give the main grid the remaining height. The preview and three card rows derive their sizes from that grid; mobile retains normal scrolling.

Changes include a wider 16% desktop sidebar, removed duplicate desktop section toggle, height-based character scale, visible beanbag/cat, illuminated arch, larger smooth-sampled thumbnails, corrected full-width thumbnail tracks, icon/value-pill inspector rows, single More actions menu, accessible Loop switch and larger footer buttons. The generic inspector sentence was removed. No source artwork or animation was modified.

Measured at normal zoom/DPR 1, starting at scroll position zero:

| Viewport | Content client/scroll height | Mirror | Footer bottom | Dock top |
| --- | --- | --- | --- | --- |
| 1920x1080 | 860 / 860 | 440x536 | 947 | 978 |
| 1648x928 | 708 / 708 | 440x384 | 795 | 826 |
| 1440x900 | 680 / 680 | 440x356 | 767 | 798 |
| 1366x768 | 548 / 548 | 421x262 | 643 | 666 |

Lint and type checking passed. Six relevant regression tests passed across appearance, desktop-engine and atelier suites. The interaction test was rerun successfully after adding More-menu selection coverage. The new desktop layout test checks no vertical/document horizontal overflow, six visible card bounds, full sprite bounds inside the mirror, complete inspector attributes and footer/dock separation at all four desktop sizes. Existing favorites, search, view, history, named presets, apply/cancel/reset, persistence, expanded preview and non-looping playback assertions remain covered. The earlier unrelated Playground/MQTT timeouts were not retested or counted as passing. No production build was requested for this refinement pass.

Fresh local captures are in artifacts/wardrobe-atelier/: original-1920.png, original-1648.png, original-1440.png, original-1366.png, original-390.png, cozy-1648.png, creative-1648.png and vibe-night.png. Additional saved/wearing/list/walking/tablet captures and layout-measurements.json are retained locally. The screenshot script now asserts desktop vertical fit and saves measured bounds. Artifacts are excluded from the commit.

Visual differences: the preview retains the existing furnished studio plate rather than a bespoke reference illustration. Its height shrinks on shorter desktop viewports to preserve the complete controls and cards; it intentionally does not force a 490px mirror into the 548px-high laptop workspace. On mobile the application still scrolls normally. The result is ready for visual review; it is not represented as pixel-perfect or user-approved. No deployment or main merge.
