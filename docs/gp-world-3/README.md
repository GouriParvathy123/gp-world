# GP_WORLD 3.0 - Matcha & Mocha

A little world. A thousand curiosities. An illustrated engineering portfolio for Gouri Parvathy, developed **only on localhost**.

The active World uses reference-guided painted artwork and transparent character sprites in PixiJS. It does not load the retired procedural Three.js studio or avatar. The original supplied girl is the identity reference. Generated artwork preserves her design closely, but is not a pixel-identical copy; see the [character specification](docs/gp-world-3/character-specification.md) for actual differences and missing animation artwork.

## Run locally

In PowerShell, from `C:\Users\prgou\Portfolio`:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open **http://localhost:3000**. Services bind to `127.0.0.1` only. Use `npm.cmd` if PowerShell blocks `npm.ps1`. Do not run `npm ci` while a server is using `node_modules`.

The local launcher checks the port. If this portfolio already responds on port 3000 it reuses that instance, preventing the earlier `EADDRINUSE` failure. It never kills an unrelated process. If another service owns the port:

```powershell
npm.cmd run dev -- --port 3002
```

**Stop:** press **Ctrl+C in the terminal that started the server**. Re-running `npm run dev` against an existing instance does not transfer ownership of that instance. Close its original terminal or stop it there.

For a local production preview:

```powershell
npm.cmd run build
npm.cmd start -- --port 3001
```

Open `http://localhost:3001`; stop it with Ctrl+C in that terminal. Development and production use separate `.next-dev` and `.next` caches.

## Explore

- **World:** scroll naturally through nine chapters. Scroll upwards to reverse the camera and character path; chapter dots jump directly. Professional text is HTML outside the rendering canvas. The room map provides a keyboard-accessible alternative to visual objects.
- **Free Roam:** WASD/arrow keys or touch arrows; click/tap the floor to find a path around furniture. Approach an object and press E. Escape returns to Story Mode and restores its scroll position. Typing in inputs and using dialogs does not move the character.
- **GouriOS:** click the computer or the GouriOS button. Eleven working apps include résumé, career, skills, terminal, gallery, music and settings. Windows open, close, focus, minimise and restore; title bars drag on desktop. Phone windows use a full-screen layout.
- **My Work:** direct professional overview, chronological experience, three project dossiers, skills, education, courses and achievements. No gameplay is required.
- **Playground:** six synthetic local experiments: BLE/GATT, MQTT, signals, virtual device telemetry, circuit puzzle, and educational keyword retrieval. No broker, hardware, employer systems or paid API is contacted.
- **Connect:** verified résumé email, LinkedIn and GitHub; clipboard and honest mailto actions. No message-sending backend is implied.

Eight room discoveries and visitor rewards persist only in browser local storage. Inventory can reset them. Visitor rewards are distinct from verified personal achievements. Audio starts muted; enable it explicitly. The ambience is original Web Audio synthesis, not a downloaded track.

## Technology and architecture

Next.js App Router, React, strict TypeScript, PixiJS v8, structured CSS, Motion for interface windows, locally bundled fonts, Playwright and axe. Three.js remains installed for preserved optional engineering demonstrations and archived V2 sources; it is not the main studio renderer.

| Module | Responsibility |
| --- | --- |
| `content/portfolio.ts` | Authoritative typed résumé facts shared by all views |
| `content/illustrated-world.ts` | Layers, atlas rectangles, anchors, clips, camera cues, floor and collision map |
| `lib/illustrated-engine.ts` | Reversible camera, path sampling, collisions, pathfinding and frame selection |
| `components/world/illustrated-scene.tsx` | Pixi asset loading, sprite scene, parallax, lighting, input and rendering cleanup |
| `components/world/world-experience.tsx` | Story chapters, HUD, accessible objects and mode switching |
| `components/world/use-story-scroll.ts` | Natural scrolling and entry-specific back/forward restoration |
| `components/game/` | GouriOS, shared state, inventory, safe terminal, skill tree, settings and audio |
| `components/playground/` | Independent synthetic engineering simulations |
| `lib/audio-engine.ts` | Original local synthesized ambience and effects |

The renderer pauses while hidden/offscreen. Reduced motion provides a stable studio and disables ambient motion. Automatic/balanced/high/low settings control resolution/effect cost. No frame rate is promised; measured results belong in the verification report.

## Artwork and theme configuration

The private content extraction report is `private/content-source-report.md`. Lossless generated masters are preserved in `private/assets/gp-world-3/masters`.

Read the [asset manifest](docs/gp-world-3/asset-manifest.md), [character specification](docs/gp-world-3/character-specification.md), [design documentation](docs/gp-world-3/design-specification.md), [storyboard](docs/gp-world-3/storyboard.md) and [verification report](docs/gp-world-3/verification-report.md).

Drop-in assets live under `public/assets/`. Update their source paths, exact atlas rectangles, per-frame durations and foot anchors in `content/illustrated-world.ts`. Sprite frames must have genuine alpha; a painted checkerboard is not transparency. Keep all character poses derived from the locked reference. `http://localhost:3000/asset-lab` is a development-only inspection page; production returns 404. `/character-lab` redirects there instead of displaying the retired 3D model.

Palette tokens are at the top of `app/globals.css`; day overrides use `data-theme=light`. The theme script sets the saved/system theme before rendering. Fonts: Pixelify Sans for game accents, Manrope for readable content and IBM Plex Mono for technical information.

Original private résumé, extraction reports and source artwork stay outside `public/`. The only résumé served is `public/gouri-parvathy-resume.pdf`, a locally prepared sanitized two-page document. Original private phone/customer details are excluded. No private résumé was sent to an image-generation or hosting service. Decorative scene paintings and gallery studies are not presented as Gouri's actual artwork or photographs.

## Recovery and checks

V1 checkpoint: `private/checkpoints/portfolio-v1-before-gp-world-2.zip`.

V2 checkpoint: `private/checkpoints/portfolio-v2-before-gp-world-3.zip`, with SHA-256 and file count recorded beside it. Extract into a **new empty local directory**, then run `npm.cmd ci`. Do not extract over this working copy. Original reference files remain unchanged.

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd test
```

Tests require an already-running loopback server. Set `$env:TEST_BASE_URL='http://127.0.0.1:3001'` to test production. Playwright uses the installed Chrome channel; no browser download is required. `node scripts/measure.mjs` measures an already-running production server on 3001 (or `MEASURE_URL`).

Troubleshooting: if WebGL/sprite rendering is unavailable, use `/?studio-fallback`; every story chapter and professional route remains readable. If local storage is blocked, the site still works without persistent preferences. If dependencies are missing, stop the server, run `npm.cmd ci`, then restart. Do not expose localhost through a tunnel. There is no public deployment or remote push in this task.
