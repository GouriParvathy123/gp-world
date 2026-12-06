# Profile.app canonical redesign

## Implemented

Profile now has a full-height application sidebar, furnished hero composition, editorial introduction, About Me with six readable tags, four functional Quick Highlights and structured Currently Exploring rows. A compact search locates Profile sections and existing application destinations; Ctrl/Cmd+K focuses it. All visible application links use the existing OSActions registry/navigation system.

The hero reads AppearanceProvider and the existing appearance resolver. It reflects the applied outfit, preloads the approved blink source and blinks only while active, visible and motion is permitted. It stops for reduced motion, hidden documents and inactive windows. Day/night room plates, the seated/blink artwork and the mug/table cell of the existing objects atlas are reused. No character, room, outfit or animation asset was changed or generated.

The Polaroid crops the illustrated landscape already present in studio-day.webp. It is visibly labeled as a decorative studio study, not presented as personal gallery artwork. The exact desk-leaning hero pose from the reference is not supplied; the approved seated beanbag composition is used instead. No personal painting or new hero asset was invented.

The introduction uses existing verified profile data. VIT ECE and the 2025 end year come from the education record. Quick Highlights derives three projects and two coding badges from the actual arrays, rather than claiming the reference's fictional counts. Exploring topics use the existing interests array with qualitative Exploring labels, without proficiency scores. Unicode entities/UTF-8 fix the previously corrupted greeting and resume/contact labels.

## Directly required shell adjustments

Profile opens maximized initially and reserves the same dock clearance as Wardrobe. Profile-only CSS gives its existing traffic-light controls the red/amber/green order. A route-entry launch guard consumes each game.osLaunch once: development Fast Refresh previously reran the entry effect and reopened Profile over a destination launched from its buttons/sidebar. This guard fixes that issue without replacing the window manager or routing system. Other application content and the approved desktop/Wardrobe designs were not redesigned.

## Files

- components/game/apps/profile.tsx: Profile composition, existing-app actions, search and appearance-aware hero.
- styles/profile-studio.css: Profile-only window chrome, editorial surfaces and responsive layout.
- components/game/app-content.tsx: replaces the old Profile branch with the lazy Profile component.
- components/game/gouri-os.tsx and components/game/os-window.tsx: initial Profile sizing, dock clearance and route-entry guard.
- app/layout.tsx: imports scoped Profile styling.
- tests/profile-studio.spec.ts: application actions, all sidebar destinations, search, appearance refresh, window restore, seven responsive sizes and blink/reduced-motion behavior.
- scripts/profile-studio-check.mjs: repeatable captures and measured layout output.

## Validation

Lint, type checks and production build passed. Twelve distinct relevant tests passed: four Profile checks, two existing appearance tests, two desktop-engine tests, two Wardrobe atelier tests, the live multi-window drag/resize/snap/minimize test and the live World outfit test. The latter retained the same World canvas, story progress and position across all released looks. The blink check captures its short-lived frame atomically and verifies that reduced motion restores the seated source.

During implementation, browser tests caught route-entry Fast Refresh refocusing, and Escape closing the OS rather than dismissing Profile search. Both were corrected and rerun successfully. The older Playground and MQTT timeouts were not retested or represented as passing.

Fresh browser captures at device pixel ratio 1 are under artifacts/profile-studio/: day-1920.png, day-1648.png, day-1440.png, day-1366.png, day-1024.png, day-768.png, day-390.png, night-1648.png, cozy-day-1648.png and cozy-night-1648.png. measurements.json stores actual section and dock bounds. Required day, night, laptop, mobile and alternate-applied-look captures were visually inspected.

Content client/scroll heights were 860/860 at 1920x1080, 708/708 at 1648x928, 680/680 at 1440x900, 548/548 at 1366x768 and 548/548 at 1024x768. Tablet and mobile stack the panels with natural scrolling. No document horizontal overflow was detected. Window content remains above the existing dock at every tested size.

## Reference differences and review

The existing seated artwork replaces the unavailable desk-leaning pose. The Polaroid is an explicitly decorative crop of the approved studio illustration. At short desktop heights the Polaroid is hidden and Exploring rows use a compact two-column arrangement; at tablet/mobile sizes sections stack and scroll naturally. Existing bundled Manrope and local Georgia provide the UI/editorial type roles. There are no known incomplete Profile controls or blocking issues from this pass; visual approval remains with the user.

Review at http://127.0.0.1:3000/gourios?app=Profile. Implementation is committed locally on develop. Screenshots remain untracked locally. No push, deployment or main-branch merge is part of this pass.
