# Wardrobe final premium polish

This pass changes presentation only. The approved height-constrained workspace, state, animation resolver, outfit definitions, World and desktop are retained.

## Finishing

The mirror fills 92% of its preview column without gaining height. The room crop is independent of the uniformly scaled live character. Bronze/champagne frame layers, a restrained reflection and upper-right utility controls improve depth. Cards use warm layered surfaces, olive selection materials, a top-right selected check and a separate favorite control. Inspector value pills now fit their content and align to the right. Sidebar, inspector botanical accents, search, type hierarchy and the primary footer action were refined using local CSS.

## Thumbnail investigation and correction

All six sources are 1254x1254 seated WebP sprites, not low-resolution animation cells. The visible alpha bounds vary from 852-998px wide and 1068-1115px high. The UI used direct browser background downsampling, with no canvas or Pixi sampler involved. These full-size sources with varying padding were being repeatedly reduced into small card regions.

scripts/build-wardrobe-thumbnails.mjs uses the existing installed Sharp library to trim transparent padding on derivatives and downsample with Lanczos3. It writes transparent lossless WebP thumbnails at 160px and 320px heights for native 1x/2x image rendering. The six approved sources remain read only; their hashes and trim geometry are recorded in thumbnail-sources.json and were verified after generation. No artwork was regenerated, recoloured or overwritten. Derivatives live under public/assets/ui/wardrobe-thumbnails/; the animation renderer continues to use the original resolver assets.

## Validation

Lint and type checking passed. Six relevant tests passed in appearance, desktop-engine and wardrobe-atelier suites, including draft/apply separation, favorites, history, search, saved presets, persistence, view switching, animation controls, More selection, final-frame holding and desktop bounds. The image capture helper waits for preview and thumbnail decoding before photographing a selected outfit.

Fresh captures at DPR 1/normal zoom are under artifacts/wardrobe-atelier/. Original, Cozy Study, Creative Afternoon and night captures were visually inspected, along with 1920x1080, 1648x928, 1440x900, 1366x768 and 390x844 layouts. Desktop captures start at scroll position zero. Additional tablet captures remain available. The measured content client/scroll heights are 860/860, 708/708, 680/680 and 548/548 respectively: no desktop vertical overflow. No document horizontal overflow was detected. Footer clearance above the dock is 23-31px. At 1648x928 the mirror is about 470x384px; at 1920x1080 it is about 553x536px. Its height is unchanged by this finishing pass.

Remaining reference differences: the mirror retains the approved existing furnished studio plate rather than a dedicated portrait room illustration; it becomes shorter on laptops to preserve full controls and all six cards. Mobile uses normal scrolling. This pass is ready for visual review and is not represented as pixel-perfect or user-approved.

The earlier unrelated Playground/MQTT timeouts were not retested or counted as passing. No production build was requested for this visual-only finishing pass. No deployment or main-branch merge.
