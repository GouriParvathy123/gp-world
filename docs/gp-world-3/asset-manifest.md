# Asset provenance and replacement

The user identified `C:\Users\prgou\Downloads\Gouri’s Cozy Portfolio World.png` as the exact authoritative reference despite the brief's `(2)` filename. Its contents were visually inspected, and its source file remains unchanged. No personal artwork/photography collection or layered character master was supplied. The original is a flattened illustration, not an animation-ready layered document.

## Active art

| Asset | Origin | Use |
| --- | --- | --- |
| `public/assets/character/seated.webp` | Built-in image tool, reference-guided extraction/recreation | Locked seated identity anchor and portraits |
| `blink.webp` | Built-in tool edit of seated anchor | Closed-eye blink frame |
| `seated-wave.webp` | Built-in tool edit of seated anchor | Seated greeting keyframe |
| `walk.webp` | Built-in tool, same anchor | Six-frame transparent walking atlas |
| `poses.webp` | Built-in tool, same anchor | Standing/wave reference poses |
| `reading.webp`, `typing.webp`, `painting.webp`, `electronics.webp`, `camera.webp`, `dance.webp` | Built-in tool, locked anchor | Six drawn action frames per alpha atlas |
| `walk-front.webp`, `walk-back.webp`, `stand.webp` | Built-in tool, locked anchor | Directional walk and reversible posture sequences |
| `public/assets/world/studio-day.webp` / `studio-night.webp` | Built-in tool, original reference composition | Composite visual reference/fallback plates |
| `objects.webp` | Built-in tool, original reference | Independent cat, mug/table, foreground plant and lamp/books sprites |
| `studio-door.webp` | Built-in tool, reference-guided architecture | Intro door/frame with separate runtime hinge/masks |
| Architecture/furniture layers | Built-in tool, same registered room plate | Independent alpha furniture over separately reconstructed walls/window/floor; see installed manifest for source filenames |
| Pixel cat / UI icons | Original code-native cat + Lucide icons | Interface only; never a replacement character |
| Scene monitor/particles/steam | Original synthetic procedural effects | Engineering/environment animation over illustrated sprites |
| Gallery decorative studies/project diagrams | Original website graphics | Clearly labelled concepts, not Gouri's actual artworks/photos/screenshots |
| Ambient sound and effects | Original local Web Audio synthesis | Optional muted-by-default original sound; no streamed track |

All generated asset requests used the built-in `image_gen` tool, not a paid API integration, separate CLI or subscription. The reference artwork was the only user-provided image sent; no résumé/private document was a generation input. The user's request and reply authorized reference-guided recreation for this local project. No assertion of independently verified copyright ownership in the supplied reference is made. Generated originals remain in the tool's local output directory; lossless master copies are preserved under private/assets/gp-world-3/masters, and the final optimized assets consumed by the application are in public/assets. `asset-prompts.json` records the prompts, and `asset-files.json` records dimensions/checksums for installed files.

Manrope, IBM Plex Mono and Pixelify Sans are locally bundled Fontsource fonts, with their actual license files in `public/licenses/`. Legacy Instrument Serif is retained with its license but is no longer the main typography. PixiJS is MIT-licensed; its copied license is `public/licenses/pixi-mit.txt`. Lucide is an existing bundled dependency. No purchased/third-party downloaded character or commercial model is used.

## Retired / temporary assets

The procedural V2 avatar, GLB exporter and 3D room source are preserved by `private/checkpoints/portfolio-v2-before-gp-world-3.zip`; the active studio imports none of them. V2 screenshots under `docs/gp-world-2` are historical, not evidence for V3. Files ending `-draft.png` in the V3 screenshots folder are intermediate captures and should be read as drafts; final numbered/theme captures are current browser evidence.

## Missing production materials

Native left-facing, headphone/head-turn gestures and fully separated character layers remain incomplete; the exact specifications are in `character-specification.md`. Actual personal painting/photography/dance media, course credential links and project source repositories were not supplied. Do not substitute generated environmental paintings for personal portfolio work. Do not invent repositories, metrics or personal memories.

## Replacement workflow

1. Keep original/private inputs outside `public/`. Export only approved public-ready art.
2. Preserve face, curls, clothing, proportions, source perspective and scale. Prefer lossless master PNGs and optimized alpha WebPs.
3. Update `content/illustrated-world.ts` layer paths, physical dimensions, frame rectangles, anchors, durations and collision geometry together. Do not change the résumé content model to manage art state.
4. Use `/asset-lab` in development to inspect real transparency and frame bounds. Tests reject missing alpha and out-of-bounds atlas rectangles.
5. Inspect actual day/night, reverse-scroll and mobile captures against the original. Mark `artStatus` approved only after visual approval, not merely because files exist.
