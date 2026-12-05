# GP_WORLD — One World, One Story

A local illustrated engineering portfolio for Gouri Parvathy P. R. Two experiences share the same factual content, artwork, audio and discoveries: **World** tells the story; **GouriOS** provides the detailed portfolio and interactive applications.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). The launcher binds to `127.0.0.1`, reuses an existing GP_WORLD server on that port and never kills another process. If another service occupies it, use `npm.cmd run dev -- --port 3002`. Development uses `.next-dev`; production uses `.next`.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run start -- --port 3001
```

Tests use installed Chrome with one worker. Set `TEST_BASE_URL` to test the local production server. Stop the production server in its terminal before rebuilding `.next`. No public deployment, tunnel, domain configuration or remote push is part of this project update.

## Explore

- **World:** ten chapters, 00–09, with reversible scroll choreography, chapter navigation, compact project and skill previews, a small BLE demonstration and the closing invitation. The approved character has a smaller uniform world scale. Phones and portrait tablets have a scene above the dialogue. The room map provides buttons for all eight object interactions.
- **Free Roam:** WASD, arrow keys, touch arrows or floor pathfinding. E opens a nearby object. Escape returns to the paused story position. Inputs and dialogs do not move the character.
- **GouriOS:** 13 core apps: Profile, Career, Projects, Skills, Knowledge, Achievements, Playground, Gallery, Terminal, Music, Connect, Resume and Settings. Help, Credits and Notifications are utilities. Multiple windows drag, resize, minimise, restore, maximise, snap, focus and close. Smaller screens show one active app with a scrollable launcher.
- **Start:** search app names and keywords, pinned apps, all apps and recent apps. Desktop icons support dragging, keyboard reordering and context menus. Window grips support arrow keys; Alt+Shift+arrows snap/maximise/restore; Alt+F4 closes the active app.
- **Playground:** BLE/GATT, MQTT, signal generation, virtual device telemetry, a circuit puzzle and local keyword retrieval. These are synthetic educational models, without hardware, employer systems, external brokers or paid APIs. Opened experiments preserve their state; inactive clocks and queued MQTT delivery pause.
- **Personalisation:** four wallpapers, World-following theme, static atmosphere, intensity, accents, icon sizes/layout, six optional widgets, a local note and an optional companion using approved artwork. Only the clock widget is initially enabled. Core apps and wallpapers are always available; discovery rewards only add optional cosmetics.
- **Audio:** three original browser-generated loops, no autoplay, shared player/volume/mute and a real analyser. Audio deliberately continues between the World and desktop after the visitor starts it.

`/gourios?app=Projects&item=smart-crop-selection` opens an exact dossier. `item` also selects a Playground experiment, Career start date, skill branch or Gallery category. Former My Work, Playground, Connect, project and section URLs lead to their corresponding apps. `/resume` remains a direct readable professional route.

## Source map

| Source | Responsibility |
| --- | --- |
| `content/portfolio.ts` | Unchanged authoritative résumé facts |
| `content/world.ts`, `content/illustrated-world.ts` | Ten story chapters; approved layers, atlas metadata, anchors, camera and collision map |
| `lib/illustrated-engine.ts` | Deterministic path sampling, collisions and sprite-frame selection |
| `components/world/` | Pixi renderer, World controls and scroll/history/resize restoration |
| `content/os.ts`, `lib/os-window-manager.ts` | App registry, deep links, wallpaper catalogue and bounded window records |
| `components/game/gouri-os.tsx`, `os-window.tsx` | Desktop, Start, tray, context menus and shared managed windows |
| `components/game/apps/`, `app-content.tsx` | Detailed app surfaces and contextual links |
| `components/game/desktop-state.tsx`, `game-state.tsx` | Validated versioned preferences; shared audio, visitor and accessibility state |
| `components/playground/` | Six independent experiments and visibility/activity controls |
| `lib/audio-engine.ts` | Original soundscapes, procedural rain and analyser |
| `styles/gp-world-4.css` | Final responsive World and GouriOS presentation |

Next.js, React, strict TypeScript, PixiJS, native dialogs, local fonts, Playwright and axe remain the foundation. No new framework or dependency was introduced for v4. Existing Three.js dependencies and old sources are retained for compatibility; the main World remains 2D.

## Artwork, facts and privacy

All 21 approved public WebP assets remain byte-identical. Their total compressed size is 7,770,612 bytes. The unwanted dance atlas remains absent from `public/`; Bharatanatyam stays in verified written content. The original supplied image, résumé originals, extraction reports, artwork masters and checkpoints remain private and ignored by Git. No reference or résumé was uploaded during v4 work.

Only the sanitised two-page `public/gouri-parvathy-resume.pdf` is served. Email/LinkedIn/GitHub come from the approved content; Connect uses clipboard and mailto and does not claim to send messages. Gallery honestly distinguishes decorative website studies from personal artwork/photos that have not been supplied. No extra BITS qualification, project metrics, repositories or employer screenshots are inferred.

The wallpapers reuse the approved studio architecture. Rain, stars, dust and circuit packets are original procedural overlays; they are not newly commissioned environment illustrations. Character transitions remain the existing illustrated frames, with their limitations documented in the report.

## Review and recovery

See [v4 implementation and verification](docs/gp-world-4/implementation-report.md), [preservation audit](docs/gp-world-4/preservation-audit.json), [browser checks](docs/gp-world-4/test-results.json), [accessibility checks](docs/gp-world-4/accessibility.json) and [screenshot index](docs/gp-world-4/screenshot-index.md).

The pre-v4 checkpoint is `private/checkpoints/portfolio-v31-before-gp-world-4.zip` (408 files). SHA-256:

```text
cdce9d4b1791494dec82d903b9038f856f46bd48642820918c51c1f06412316a
```

For rollback, verify that hash and extract into a separate empty folder, then install dependencies there. Do not overlay the archive onto this checkout: new v4 files would otherwise remain. Historical v3/v3.1 documentation and screenshots are preserved. Obsolete browser test sources were saved as text under `private/qa-history/v31`; the active suite tests the two-destination, ten-chapter implementation.
