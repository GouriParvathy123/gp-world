# GP_WORLD 3.0 design and architecture

The authoritative visual file is `C:\Users\prgou\Downloads\Gouri’s Cozy Portfolio World.png`. The user confirmed this exact path when the brief's `(2)` filename was not present. It was visually inspected. Its existing girl, warm wooden room and illustrated finish supersede the old procedural 3D approach.

## Design tokens

Cream `#F5ECD9`, matcha `#A8B895`, forest `#637B61`, mocha `#C6A58B`, dusty rose `#D9B6B5`, charcoal `#343D35`. Supporting espresso, walnut, muted brass and warm amber appear in the illustrated plates and dark game panels. `app/globals.css` centralizes background, surface, text, muted text, border, button, HUD and technical chart variables. Light mode uses warm paper surfaces; dark mode uses espresso. All text-heavy content uses Manrope; Pixelify Sans is selective, IBM Plex Mono labels actual technical content.

Exactly four primary tabs: World, My Work, Playground, Connect. Settings, audio, day/night, résumé, inventory and exploration progress remain compact controls. Player hearts are decorative game symbols, not professional scores; no fictional professional proficiency percentages or XP are shown.

## Illustrated composition and depth

The source layout stays recognizable: lab and library left, workstation/trophies middle, window/easel/photographs/dance accessories right, seated girl/beanbag/rug in the central foreground. Generated scenery artwork is environmental decoration, not the user's actual paintings or photography. The environmental sleeping cat is fictional.

The current composition separates architectural scenery from an actual transparent furniture layer, with distinct day/night versions of both. The character, cat, mug/table, book/lamp and foreground plant are separate sprites. Props share an alpha atlas but have independent transforms, parallax and depth; they are sorted alongside the character by foot/depth coordinates. The monitor is a synthetic animated overlay. The illustrated door frame and hinged panel use separate runtime regions/masks. Walls, windows, outdoors, curtains and ceiling vines still share an architectural painting, and much furniture remains grouped in one alpha sheet. Every drawer, trophy and curtain is not independently articulated.

PixiJS is used for custom cinematic sprite rendering; Phaser is not installed. The renderer uses a fixed 1920 by 1080 artwork coordinate system. Texture frames use real source pixels. Camera movement and zoom are derived from document scroll, with no scroll hijacking. Layer parallax rates are metadata. Mobile uses its own closer framing rather than a tiny desktop overview. Reduced motion uses a stable frame.

## Animation ownership

Scroll owns camera position/zoom, door hinge/reveal, furniture settling, story paths and action-frame scrubbing. Ambient time owns breathing, blinking, greeting, gentle foreground leaf/cat motion, steam, dust and monitor activity. Input owns Free Roam directional walking and temporary dance/camera gestures. Shared state owns real deduplicated discoveries and notifications. Reverse scroll never re-awards achievements and input cannot fight the story camera. Side/front/back walking, reading, typing, painting, electronics, camera, stand/sit and dance use drawn frame sequences. Camera coordinates are clamped to artwork boundaries for each viewport. Character performance remains a limited-frame illustrated approximation, not a full layered animation rig.

## Input and state

`GameProvider` is the single mode/progress/discovery/settings owner. Floor polygons, expanded character footprint samples and stepped collision movement prevent tunnelling. Grid pathfinding routes floor taps around furniture. Object visual targets are separate from floor approach points. Modal/input focus blocks movement. Room map buttons expose all interactions without canvas targeting. GouriOS remains a native dialog with keyboard focus, restored focus on close and functional apps.

Saved browser preferences include theme, motion, quality, volume and discoveries. Audio playback is never restored automatically. An entry-specific history snapshot restores the World position on browser back/forward. Day/night crossfades actual distinct room paintings. The initial theme, architecture, foreground and seated girl load first; extra action atlases and the other atmosphere warm in the background. Free Roam becomes available after its real frames load. There are no external textures, CDN fonts, broker connections or remote AI calls during a visit.

See `asset-prompts.json` for the actual built-in image-tool prompts, and the verification report for observed browser results and remaining gaps.
