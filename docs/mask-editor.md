# Local garment mask editor

Run `npm run dev`, then open **http://127.0.0.1:3000/mask-editor**.
The page and API return 404 in production; saves require a same-origin loopback request.

The editor provides frame selection, native-coordinate add/erase brushes, zoom/pan,
bounded undo/redo, red sweater/green trouser overlays, opacity, recolouring preview,
positive/negative seed growth, copying from matching-size frames, saving and explicit review.
Seed growth is a local RGB flood selection, **not SAM or semantic AI segmentation**.
No ML packages or models were installed. Manual correction is required at overlaps.

Masks, source PNG masters and comparison images stay in ignored `private/` directories.
Saving clips mask alpha to artwork alpha, normalizes garment labels, checks dimensions
and source SHA-256, and backs up the preceding PNG. Editing clears the review checkbox.
Checking review and saving exports a checksum-bound production mask under
`private/assets/character-wardrobe/production/`. This does not enable incomplete outfits.

## Current milestone

4/59 reviewed: `seated-0`, `blink-0`, `seated-wave-0`, `poses-0` (standing idle).
Original artwork is unchanged. Curl exclusions use source-coordinate boundary traces;
hand/neck/ankle exclusions protect skin. Conservative edge guards retain original outlines.
Blink reuses seated registration and was separately inspected against its own source.

55 remain: six cells each of `walk`, `walk-front`, `walk-back`, `stand`, `reading`,
`typing`, `painting`, `camera`, `electronics`, plus `poses-5`.
Walking candidates were inspected and still recolour curls / miss collar areas;
they remain unreviewed. Continue with `walk-0` in the editor, rather than rerunning candidates.

`node scripts/mask-workbench-report.mjs` writes the exact per-cell resume manifest at
`private/assets/character-wardrobe/coverage/editor-manifest.json`.
`node scripts/validate-reviewed-masks.mjs` checks production checksums, dimensions,
alpha and mutually exclusive garment channels.
`node scripts/propagate-identical-masks.mjs` transfers review only when the entire source
frame checksum and dimensions are identical; it does not approve similar poses.

`scripts/correct-mask-editor-pilot.mjs` reconstructs the four corrections from pilot masks
and source-coordinate traces. It preserves reviewed/saved edits by default. Its output is
unreviewed until inspected. `--replace-drafts` explicitly replaces saved unreviewed drafts.

Evidence: `private/assets/character-wardrobe/editor-review/` contains
`reviewed-four-comparison.png`, enlarged boundary details, `editor.png`,
`reviewed-seated-preview.webp` and `production-validation.json`.
The animation preview covers seated/blink/greeting only. The wardrobe resolver stays
original-only until all required cells pass review; full walking/activity colour integration remains pending.
