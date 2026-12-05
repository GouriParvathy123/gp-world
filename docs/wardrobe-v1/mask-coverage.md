# Garment mask coverage handoff

Status: **incomplete; colours remain disabled**. The visitor-approved pilot established the colour treatment; it did not approve the accuracy of every mask boundary. No mask has yet passed full protected-region and animation review.

Run `node scripts/wardrobe-coverage.mjs` to regenerate `private/assets/character-wardrobe/coverage/inventory.generated.json`, including source master checksums, exact frame rectangles, candidate paths and review criteria. This is a generated starting inventory: preserve a separately named reviewed manifest before rerunning it.

| Source master | Cell indices | Status |
| --- | --- | --- |
| `seated.png` | 0 | Pilot candidate; refine and review |
| `blink.png`, `seated-wave.png` | 0 each | Missing |
| `poses.png` | 0, 5 | Standing 0 is a pilot candidate; wave 5 missing |
| `stand.png` | 0–5 | Missing; reversed for sit |
| `walk.png` | 0–5 | Cells 0 and 2 pilot candidates; other four unreviewed candidate sheet |
| `walk-front.png` | 0–5 | Unreviewed candidate sheet |
| `walk-back.png` | 0–5 | Missing |
| `reading.png`, `typing.png` | 0–5 each | Missing |
| `painting.png`, `electronics.png`, `camera.png` | 0–5 each | Missing |

Total: 59 unique cells; four pilot candidates, ten further unreviewed candidates, 45 missing. Candidate sheets may be misregistered or contain colour spill; their existence is not approval. Side-walk left is a mirror, front/back idle reuse their walk cell 0, and sitting reverses `stand.png`, so those do not add unique cells.

Additional work: `node scripts/wardrobe-seated-candidates.mjs` propagates the seated candidate to `seated:0`, `blink:0`, and `seated-wave:0` and produces masks and overlays in `private/assets/character-wardrobe/coverage/seated-candidates/`. The generated inventory predates these candidates: effective counts are four pilot candidates, twelve other unreviewed candidates, and 43 missing; zero production-reviewed cells. Visual review found that the greeting pose differs around the raised arm and neck: the propagated mask spills onto protected areas and omits some garment, so it needs manual correction. The blink overlay appears close at thumbnail scale, but fine edges have not been approved. The script clips to opaque source pixels, which does not protect hair, skin or props. It does not produce production masks.

Next executable step: run `node scripts/wardrobe-seated-candidates.mjs`, inspect `seated-wave-overlay.png` at native scale, manually correct its neckline and raised sleeve against the corresponding master, and validate both garment boundaries and protected pixels before recording a cell as reviewed. Then refine seated and blink; continue with standing and transition frames. Do not interpret this propagation as approval.

The existing `scripts/wardrobe-colour-pilot.mjs` creates colour and overlay comparisons without changing originals. It thresholds generated masks and checks only pixels outside its own mask; this cannot establish that the mask excludes skin, hair, props or shoes. Its hard threshold also leaves standing sweater seams. Refine masks with manual frame-level editing and soft edges, then inspect registered overlays and animated sequences on light/dark backgrounds. Preserve both original alpha and source texture.

Do not enable an appearance until all 59 cells pass registration, sweater, trousers, protected regions and temporal-consistency checks, with matching masks for DOM portraits and the desktop companion. Integration, colour persistence, day/night and complete regression testing remain outstanding. Pilot candidate files and screenshots remain under ignored `private/assets/character-wardrobe/`; they are not in Git or GitHub and must be backed up separately.
