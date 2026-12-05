# Locked protagonist and sprite pipeline

Authority: the seated girl in `C:\Users\prgou\Downloads\Gouri’s Cozy Portfolio World.png`, visually inspected and explicitly confirmed by the user. The original file is unchanged. Generation used that image and the resulting seated identity anchor; the résumé was never an image-tool input.

Preserve the large glossy warm brown eyes, soft rounded chibi face, small nose, gentle smile, rosy cheeks and warm complexion. Preserve extremely voluminous dark brown highlighted curls, half-up bun, face-framing curls, golden flower, beige cat-emblem over-ear headphones, oversized cream knit sweater, loose olive trousers, cream sneakers and original laptop/pixel-cat sticker. Preserve the original head-to-body proportions and softly shaded detailed illustration. No vector/CSS/low-poly substitute is used as the active character.

## Installed artwork

- `seated.webp`: original seated laptop pose, 1254 x 1254 transparent source; foot anchor (0.5, 0.93).
- `blink.webp`: aligned closed-eye seated replacement; same source size/anchor. Swaps briefly with the open-eyed image for a real two-expression blink.
- `walk.webp`, `walk-front.webp`, `walk-back.webp`: six chronological 512 x 512 frames per 3 x 2 alpha atlas, 110 ms each. Actual side/front/back alternating-leg sequences; left movement mirrors the side cycle.
- `poses.webp`: six 512 x 512 cells in a 3 x 2 alpha atlas: standing, reading, seated typing, painting, camera and standing wave. Foot anchor (0.5, 0.95).
- `seated-wave.webp`: an aligned 1254 x 1254 seated greeting frame, paired with the original seated image.
- `reading.webp`, `typing.webp`, `painting.webp`, `electronics.webp`, `camera.webp`, `dance.webp`: six drawn action frames each in 1536 x 1024 transparent atlases. Dance is a fictional stylized character gesture, not actual dance footage or a formal instruction sequence.
- `stand.webp`: six stand-up frames. Reversed metadata supplies sitting down; per-frame heights and foot anchors compensate for posture changes. These remain approximate transitions rather than an exact layered reconstruction.

`content/illustrated-world.ts` defines paths, frame rectangles, anchors and timings separately from application logic. `CharacterAnimationController` refuses unavailable actions instead of silently substituting a pose. Story walk frames use deterministic scroll time; Free Roam uses elapsed animation time. The same seated identity anchor supplies dialogue/profile/Connect portraits. Local `/asset-lab` shows the source artwork on checkerboards for inspection.

## Actual differences and unfinished artwork

Reference-guided generation is visually close, not a pixel-identical extraction or a guarantee of exact facial matching in every pose. Some curls, knit folds, shoe details, highlights and facial proportions vary between generated frames. There can be small changes in registration/scale between action sheets despite foot-anchor adjustments. The room is a close reconstruction with minor environmental differences. Front/back movement now uses its own frames; left-facing movement is still mirrored. A dedicated headphone-adjustment sequence, expressive head turn/tilt sequence, native left-facing master and separated hair/eye/arm layers remain unavailable. Stand/sit and action sequences are six-frame generated approximations, not a fully authored animation production. The stylized dance has not been independently reviewed for classical technique. No claim of visual identity perfection is made.

## Exact replacement artwork request

All frames: RGBA PNG/WebP, genuine alpha, no floor or baked shadow, 512 x 512 cells (or an explicitly documented larger multiple), feet centered at (256,480), fixed camera/light/scale, full body and curls within 32 px padding. Keep face/hair/accessories/clothes exactly consistent with the original reference. Supply lossless master frames and animation metadata; review against the original before integrating.

| Missing sequence | Perspective/expression | Frames | Total duration |
| --- | --- | ---: | ---: |
| Native left walk master | True left view, replacing mirroring | 8 | 880 ms |
| Refined stand from beanbag | Exact head registration; replace six-frame approximation | 12 | 1200 ms |
| Refined sit onto beanbag | Reverse compatible; exact head registration | 12 | 1200 ms |
| Turn/look/head tilt | Front, side, back, 3/4; curious | 8 | 900 ms |
| Adjust headphones | Seated original framing | 6 | 700 ms |
| Book opening/closing | Additional to installed page-turn sequence | 8 | 1000 ms |
| Refined classical dance | Reviewed Bharatanatyam hand/foot positions | 12 | 1800 ms |
| Celebrate / return to idle | Gentle smile, small arm gesture | 8 | 900 ms |

Facial expression masters should include neutral, smile, closed-eye blink, curious and delighted; layered sources should separate eyes, mouth, head, forearms and several curl clusters without changing the silhouette. Do not manufacture these by deforming the whole static seated sprite. Keep missing clips explicitly unavailable until real artwork is installed. Replace the file and metadata together; run the unit, browser and visual checks before marking art status approved.
