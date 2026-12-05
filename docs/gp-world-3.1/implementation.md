# GP_WORLD 3.1 — The Living Studio

Implemented locally on 30 November 2026. Preview: http://localhost:3000. No deployment, tunnel, domain change, external upload or new image generation was performed for this refinement.

## Preserved and removed

The approved illustrated girl, room, wooden cat door, sleeping cat, cat lamp, beanbag, ghungroo, furnishings, day/night paintings and palette remain. All 21 retained WebP assets have exactly the same SHA-256 hashes as v3.0. The shared `poses.webp` atlas remains in use. The authoritative résumé facts in `content/portfolio.ts` remain unchanged.

Only the disliked `public/assets/character/dance.webp` was retired. Its clip, animation type, chapter button and Terminal trigger were removed. The original file is recoverable in `private/checkpoints/v31-retired/dance.webp` and the full pre-change checkpoint. Bharatanatyam, leadership, dance memories, ankle-bell discovery and creative interests remain. There was no separate active dance SVG in the audited source.

The pre-change checkpoint was created before implementation: `private/checkpoints/portfolio-v3-before-living-studio-v31.zip`, 229 files, 84,856,587 bytes, SHA-256 `2753b0a18d5e9a9ebdadc49f47e74ce013fc32d9ee9b6a89fe980e5407c5847e`. See `preservation-audit.json` for every image checksum.

## Interface and chapters

- Exactly four primary tabs remain: World, My Work, Playground and Connect. Résumé remains a utility. Navigation has a shorter header and a shared set of original grid-based UI glyphs. Normal HUD status/version text was removed; version information lives in Settings/Credits.
- The same three bundled fonts remain: Pixelify Sans for game chrome, Manrope for reading and IBM Plex Mono for metadata/technical text. Body, dialogue, tags, buttons and professional content have larger sizes. An optional larger reading preference is saved locally.
- The player card, hearts, chapter marker, Story/Free Roam selector, progress bar, eight discovery icons, inventory, map, GouriOS shortcut and chapter navigation all remain. Icons have found/undiscovered labels, tooltips and selection states. Constrained screens can expand the discovery details.
- Smaller dialogue panels use an opaque warm background. Library/workbench panels move to the opposite side of their character poses. The career timeline expands on demand. The ending adds Open GouriOS alongside Connect, Replay and Explore. Full professional information is always accessible directly.
- The large floating skill tree was replaced with a compact branch panel opening the full evidence-backed Skills app. The creative chapter keeps painting and camera assets and opens the honest creative journal.
- My Work, case studies, Playground and Connect share the new reading sizes and control spacing. Six simulations still use synthetic demonstration data and their actual controls; no employer or production services are used. Contact remains working mailto, clipboard and verified profile links.

## Studio and interaction

The original door is now surrounded by a masked reuse of the existing illustrated architecture, with its vines, texture and light. The camera approaches; the source knob region turns subtly; the original door panel hinges, spills light and fades into the room. This is reversible and bypassed for reduced motion. No new entrance artwork was generated.

The existing directional multi-frame walks, stand/sit, reading, typing, electronics, painting, camera, blink and wave assets remain. Character scaling preserves aspect ratio. A small contact shadow follows the character. Mobile framing follows the character through the story, with floor/camera bounds retained.

Story progress now measures the actual stage height, including the phone navigation allowance. A resize observer waits for real layout bounds to settle before restoring the same normalised story point. Late chapter jumps, phone/desktop/tablet resizing and resizing during Free Roam have a dedicated regression test. Phone chapter controls sit below dialogue, and standing poses are framed below the upper HUD.

Independent ambient overlays include existing cat breathing/foreground sway, steam, dust, monitor waveform, board LEDs, gentle window light, lamp glow, an occasional small outdoor bird and discovery sparks. Free Roam shows the actual selected path. Clicking the sleeping cat reveals the visitor secret; clicking the lamp toggles its added glow and opens Music. A keyboard-accessible cat greeting and music shortcut are also in the room map.

All scene effects use the existing Pixi ticker, not separate animation loops. The renderer stops when hidden, offscreen or behind a modal. Reduced motion stops ambient movement and uses a stable overview; low quality omits extra particles. Existing texture caching, progressive loading, image resolution and teardown remain.

## GouriOS

All eleven apps remain: Profile, Career, Projects, Skills, Knowledge, Achievements, Gallery, Resume, Terminal, Music and Settings. Help and Credits are additional utilities.

- Room-based wallpaper uses the existing day/night architecture. App icons, window chrome, menu borders, taskbar and scrollbars share the studio palette.
- Windows open, close, focus, minimise, restore, drag, maximise and restore size. Title-bar double click also maximises/restores. Bounds are clamped when the desktop resizes. Phone windows use the available desktop area below a scrollable app strip.
- Start opens real app shortcuts plus Help, Credits and Return to World. Desktop context actions provide the same utilities. The tray has local time, optional audio, theme, accessibility and inventory controls. It makes no network or system-health claims.
- Opening Start moves keyboard focus to its first app shortcut; Escape returns focus to Start. The menu's expanded state and control relationship are labelled.
- Escape dismisses an open menu before closing GouriOS. Alt+F4 closes the focused app. Focus returns to the world trigger when GouriOS closes. Minimise preserves Terminal entries and command history.
- Terminal adds `about`, `education`, `contact`, `secrets` and Up/Down history. It remains a text-command whitelist; it cannot run shell commands, JavaScript or read files/environment variables.
- Music plays the original local pentatonic synthesiser. Play/pause, mute, volume, sound effects, a playing indicator and elapsed playback time are real. Time comes from the audio engine and survives closing/reopening the app. The track is a generative loop, so no invented finite duration or seek control is shown. Nothing autoplays.
- Settings includes theme/system preference, motion, quality, readable interface size, guide, inventory and audio access. Reset opens a native modal confirmation with Keep my progress as its initial focus. Both Inventory and Settings use this same confirmation. Preferences survive a progress reset.
- Gallery includes artwork, photography, dance memories and creative-project categories. No personal media was supplied, so each has an honest empty state. Existing abstract/typographic studies remain explicitly website illustrations.
- The harmless Little bin hides a small cat message and a visitor secret. Visitor discoveries remain separate from real professional achievements.

## Boundaries and remaining limits

No personal photos, artwork or dance videos were invented. No replacement dance animation, soundtrack download, rain system, new character poses, facial redesign or new room painting was introduced. Curtain/foliage fabric deformation is not implemented; the approved static paintings remain intact. Character poses still have the stylistic and registration differences present in the approved v3 sprite artwork; the new contact shadows and framing do not claim to repair drawings or provide pixel-identical motion.

Automated browser/accessibility tests are evidence of the tested states, not a guarantee for every GPU, assistive technology or physical device. Performance measurements are local observations, not a frame-rate promise or mobile hardware benchmark. The fallback keeps HTML chapters and professional routes accessible without WebGL.

## Restore safely

1. Stop the local server in its owning terminal.
2. Verify the checkpoint SHA-256 with `Get-FileHash -Algorithm SHA256 -LiteralPath .\private\checkpoints\portfolio-v3-before-living-studio-v31.zip`.
3. Extract the zip into a **new empty folder** for review. Do not overwrite this working refinement blindly.
4. The archive contains the v3 application source, configs, lockfile and public artwork. Run `npm.cmd ci` and `npm.cmd run dev -- --port 3002` in that recovered folder if an independent copy is wanted. Private résumé sources and lossless image masters remain separately in the existing private directory.

The final validation results and measured values are recorded in `verification.md`; screenshots are in `screenshots/`.
