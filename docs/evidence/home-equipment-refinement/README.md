# Home equipment refinement evidence

Captured November 1, 2026 from the isolated branch's real Parts viewer in Chrome Canary through agent-browser. Each model was loaded to a completed solids/triangle status before capture. Front and side use the viewer presets; perspective uses its default view. Operator views orbit to the bike riding side and treadmill running side to expose the console faces. The folded treadmill uses the existing `Folded · estimated` control.

- `s24-{front,side,perspective,operator}.png`: S24 NTEX24125, fixed illustrative riding fit.
- `2450-{front,side,perspective,operator,folded}.png`: 2022 Commercial 2450 NTL17122K1F; folded dimensions remain estimates.
- `bag-{front,side,perspective}.png`: owner-confirmed 14 × 43.3-inch body, 600 mm floor gap and estimated 2700 mm ceiling height.

Final targeted validation: `node --import tsx --test rack-generator/home-equipment.test.ts` passed 10 tests, including supported settings, envelopes, placement, budgets, 22 × 60-inch belt, folding behavior, recessed tray floors, fan below display, connected bike handlebars, unobstructed glass/vents and independently adjustable bag suspension. `npm run build` passed typecheck and production build, with the existing bundle-size warning.

The broad repository suite was started on the implementation before the last bottle-cage, mast and fan positioning corrections; those final changes were covered by the targeted rerun and build. This distinction is intentional: the earlier broad run is not final-revision coverage. Source links and reconstruction limits are in `rack-generator/research/home-equipment.md`.

The broad run finished with **1465/1466 passing** (455 seconds). Its sole failure was the prebuilt-thumbnail inventory check: all four home-equipment entries were already absent from main's manifest at `0d448f9`, including the unchanged Equinox. The repair rendered those four defaults through `scripts/thumbnails.html` using the existing runtime worker and thumbnail backend in an isolated Canary tab. Lossless WebP content hashes and manifest keys follow the existing generator format; no other thumbnails were replaced. After repair, `node --import tsx --test src/thumbnails/prebuilt.test.ts src/thumbnails/queue.test.ts` passed **9/9**, and `npm run build` passed again. The full suite was not repeated after this targeted repair.
