# Wardrobe atelier reconstruction

## Implementation

Wardrobe now uses a dedicated five-section sidebar, contextual search and grid/list toolbar, furnished portrait mirror, six-look collection, outfit inspector and stable action footer. Wardrobe opens maximized by default and its window bounds reserve space above the existing GouriOS dock. The compact red/yellow/green controls still operate the existing window manager. Other applications and the desktop composition are unchanged.

The mirror reuses studio-day.webp, studio-night.webp, the sleeping-cat cell of objects.webp and the selected appearance resolver. No source artwork, outfit pack, animation manifest or authoritative appearance schema was changed. The body and sprite remain separate layers. Standing/activity previews use different staging from seated poses.

Preview tools include an enlarged modal, local day/night lighting, studio/plain background selection, previous/next looks, real pagination, supported action pills, additional manifest actions, pause/resume and a loop toggle. With looping off the final frame is held. Reduced motion produces a still frame. Unavailable actions are disabled; Original Gouri's resolver does not offer the extra pack-specific beanbag coding loop, so that control remains disabled for Original Gouri.

Favorites, actual applied-look history and mirror preferences persist under the validated, versioned gp-atelier-v1 local schema. Applied appearances and existing named presets continue to use AppearanceProvider. Saved Looks contains favorites and a separate expandable area for legacy named presets. The selected draft and applied appearance remain independent. The inspector uses actual garment metadata and two informational garment-colour swatches rather than offering unsupported recolouring.

On smaller windows the inspector stacks below the preview/collection. Mobile has collapsible navigation and inspector, a two-column collection and persistent actions with dock clearance. Normal scrolling is used when all content cannot fit.

## Components

- components/game/apps/wardrobe.tsx: reconstructed UI and bounded local preference state.
- styles/wardrobe-atelier.css: Wardrobe-only materials, responsive layout and window chrome.
- components/game/os-window.tsx: Wardrobe-only dock clearance.
- components/game/gouri-os.tsx: Wardrobe-only initial maximized opening.
- tests/wardrobe-atelier.spec.ts: independent draft/apply state, favorites, search, history, view, modal, playback and dock-clearance checks.
- tests/appearance.spec.ts: existing named-preset test follows the new Saved Looks navigation.
- tests/outfit-live.spec.ts: uses the already approved desktop Return to World action instead of the removed Close GouriOS control.
- scripts/wardrobe-atelier-check.mjs: reproducible screenshot capture and document-overflow checks.

## Validation

Lint, type checks and production build passed. Eleven distinct relevant regression checks passed across appearance, desktop-engine, outfit-packs, atelier, window interaction and live World appearance tests. The atelier check also passed separately with motion enabled to exercise one-shot frame holding. Initial test failures exposed a storage hydration race in the new test and an obsolete desktop button selector in the existing live test; both tests were corrected and rerun successfully.

Captures are local under artifacts/wardrobe-atelier/ at 1648x928, 1920x1080, 1440x900, 1366x768, 768x1024 and 390x844. They include Original, Cozy Study, Vibe Coding at night, Saved Looks, Currently Wearing, list view and walking. The primary 1648 capture was inspected and refined to expose all six cards and the footer. No document horizontal overflow was detected by the capture script.

Previously reported Playground and MQTT timeouts are unrelated outstanding issues. They were not rerun or counted as passing here.

## Reference differences

This uses the approved existing wide furnished studio cropped for the mirror, not a newly illustrated portrait room plate. Props and lighting therefore differ from the concept. It uses real supported outfit identities rather than fictional reference outfits. Georgia is used as a broader installed editorial serif; Manrope remains the UI font. Decorative botanical artwork was not generated. At wide sizes the mirror is about 390px wide, with responsive height, to accommodate the existing OS menu and dock while keeping all six looks and the action footer visible. Narrower screens use scrolling instead of shrinking the text.

Review locally at http://127.0.0.1:3000/gourios?app=Wardrobe. No deployment or main-branch merge was performed. Browser artifacts are intentionally excluded from the implementation commit.

Final mobile scroll check: collapsible navigation and inspector were exercised at 390x844. The action footer ended at y=759 and the dock began at y=770, leaving 11px clearance. Local mobile collection and expanded-inspector captures are included.
