# Illustrated outfit packs

## Vibe Coding

The user approved the displayed generated seated draft as the Vibe Coding identity anchor. It is preserved at `private/assets/wardrobe-references/vibe-coding-approved.png`.

Vibe Coding is installed in `public/assets/character/outfits/vibe-coding/`: 13 original-file equivalents plus `coding.webp`. The reviewed manifest maps all 17 original clip keys and 59 registered cells; the dedicated six-cell coding loop adds an eighteenth clip. Lossless transparent runtime WebPs total approximately 12 MB. PNG masters, references, intermediate versions and review evidence remain under ignored `private/assets/outfit-packs/vibe-coding/`.

All 14 files passed explicit visual review against the approved anchor and original poses. Review included walking in three directions, reversed sit/stand transitions, reading, typing, painting, electronics, photography, blink and greeting. The first typing generation placed its blink in the wrong cell; a targeted correction restored the blink to original cell 3. New loop artwork was registered within the original grid to remove horizontal placement shifts. Camera artwork required a 0.96 scale correction; original artwork was never transformed.

The existing appearance resolver, storage and presets now support complete curated packs. Incomplete packs remain unavailable. World switches textures atomically without changing position or camera and unloads the previous pack. Portraits and the desktop companion use the same applied appearance. Hydration waits for saved appearance before displaying a character. The coding loop runs on the existing beanbag while stationary and respects reduced motion.

The wardrobe keeps its cream/olive theme with a mirror preview, real outfit thumbnails, independent desktop catalogue scrolling, compact controls, Apply/Cancel/reset and the existing saved outfits. No main navigation tabs were added.

## Validation evidence

- `review/browser-playback.json`: all frames observed in all 18 clips using actual staged WebPs in Chrome. Per-file reports bind playback evidence to SHA-256 hashes.
- `review/browser-results.json`: actual installed wardrobe playback, Apply/Cancel/reset, persistence, desktop/mobile, both themes, Free Roam, portraits and companion; no browser JavaScript errors. A fresh World load requested only Vibe character textures.
- Screenshots: `wardrobe-vibe-desktop-day.png`, `wardrobe-vibe-desktop-night.png`, `wardrobe-vibe-mobile.png`, `world-vibe-night-coding.png`, `world-vibe-day-coding.png`, `gourios-vibe-companion.png` in the same private review directory.
- Animation previews: `*-unreviewed-preview.webp` are historical pre-release filenames containing the actual generated animated frames; current approval lives in `progress.json`. `private-animation-review.html` provides interactive playback without a public route.
- `private/assets/outfit-packs/original-preservation.json`: all 28 image entries match the previously packaged reference ZIP byte for byte (13 runtime files, 13 PNG masters, approved seated and full-scene references).
- Lint, strict type checking and production build passed. Focused appearance, release-gate and animation tests passed. Final expanded regression results are recorded in `docs/gp-world-4/test-results.json`.

The mask editor and original garment masks are preserved. Garment mask development remains paused. No deployment, push or main merge was performed.

## Remaining collection and resume point

Only Original Gouri and Vibe Coding are wearable. Cozy Study, Creative Afternoon, Midnight Debugging, Weekend Studio, Matcha Morning and Classic Mocha have no complete reviewed packs and remain disabled.

Process one outfit at a time. The next asset is **Cozy Study / seated.png**, using original seated artwork and full-scene identity reference. Review that anchor before generating its standing poses and walking sheets. Each remaining outfit needs all 13 files and 59 registered cells. Do not regenerate completed Vibe artwork.

Persistent asset state: `private/assets/outfit-packs/progress.json` and each outfit's `progress.json`. The public reviewed registry is `content/outfit-packs.generated.json`.

## Local workflow

1. `node scripts/prepare-outfit-pack.mjs <id>` prepares exact requests and preserves progress.
2. Generate actual artwork using the built-in image tool with original pose artwork plus the reviewed outfit anchor. Keep raw outputs private.
3. `node scripts/align-outfit-asset.mjs <id> <name> <png> --version=v1 [--steady]` registers new artwork only. Inspect the result; the script does not review artwork.
4. `node scripts/import-outfit-asset.mjs <id> <name> <prepared-png>` stages a lossless WebP privately. Existing reviewed files cannot be replaced.
5. `node scripts/preview-outfit-asset.mjs <id> <name>` creates actual frame contacts and animation previews.
6. After every required asset exists, `node scripts/audit-outfit-playback.mjs <id>` checks real browser playback. Inspect individual frames and correct any defects.
7. `node scripts/review-outfit-asset.mjs <id> <name> --identity --registration --transparency --playback --note="Actual review findings"` records explicit review. Seated anchors also require `--anchor-approved`; distinguish user approval from technical review accurately.
8. `node scripts/validate-outfit-pack.mjs <id> --release` refuses incomplete coverage and copies reviewed assets into public runtime paths only when complete.
9. Run app regression checks, lint, type checks, tests and build. Commit a validated milestone on develop.

`python scripts/verify-original-character.py` compares all original images against the Downloads reference ZIP. Private inputs, masters and evidence must remain private. The historical Vibe generation-input ZIP was created before anchor approval and is superseded by the current request/progress files; do not use its outdated missing-reference README as current status.
