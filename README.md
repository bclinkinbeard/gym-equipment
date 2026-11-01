# Home Gym Twin

Personal, local browser layout of your REP home gym in [bclinkinbeard/gym-equipment](https://github.com/bclinkinbeard/gym-equipment), forked from Wes Bos’s [gym-equipment](https://github.com/wesbos/gym-equipment). The existing TypeScript equipment library, React scene editor, three.js renderer and Manifold geometry worker are retained.

```sh
npm ci
npm run dev
# Open http://127.0.0.1:5173
```

Node 22.12+ (port verified with Node 26.11.1). The server binds to loopback. No deployment, analytics, login, email or public submission. Dependencies need a network connection for installation; the running editor serves its assets locally, including fonts/WASM. Vendor links navigate externally only when clicked. Browser storage is per browser/profile/origin; it is not encrypted storage or a multi-user account system.

## Use

The app opens to your PR-5000 / Ares 2.0, AB-5200 2.0, two QuickDraws, Colorado bar, 14 plates and supported rack accessories. Both sidebars start hidden and the dimensions overlay is removed. Select equipment to open its inspector; deselect to close it. The layout selector’s **⋯** opens setup management and the scrollable inventory panel, which separates fixed purchase facts from editable scene contents, model defaults and unresolved accessories.

- Change length, width and ceiling in **My home gym**; **Room** opens finishes and individual wall distances. The room starts at your approximate 21′6″ × 18′6″ (6553.2 × 5638.8 mm); ceiling height remains provisionally 2700 mm.
- Select equipment in the scene or inventory. Drag floor equipment to move; R rotates. The inspector also provides X/Z and rotation fields. On touch, long-press to pick up; the bottom sheet contains inventory, inspector and room controls.
- Orbit by dragging empty space; zoom with scroll/pinch. **Top** gives a planning view; **3D** returns to orbit. Keyboard 1–4 selects views.
- Edits autosave locally and reopen automatically. The toolbar’s **⋯ → Configurations** menu saves named normal-room versions. **Save JSON / Load JSON** backs up or transfers the normal room, every exercise setup and the active editing session. Older scene/session files and the starter still import while in Normal room. **Export → GLB** exports scene geometry; room finishes are upstream scenery and not all are included in geometry exports.
- The rack remains an upstream graph of components; its editor moves individual posts/attachments rather than rotating the whole Ares assembly as one rigid object. Floor equipment supports movement and rotation.
- **Upstream parts editor** expands the retained parts catalog, categories, rack presets and example layouts. Bench angles, mounting holes, safeties, cable trolley positions, finishes and equipment placement remain editable wherever the underlying model supports them.
- Purchased quantities remain in the inventory even if you deliberately edit/remove their scene representations. Unsupported exact accessory variants stay listed; existing cable model viewers are linked without inventing unpurchased storage furniture.

## Normal room and exercise setups

Use the compact **Current layout** selector to switch between **Normal room**, **Incline dumbbell press** (45° backrest, 8° seat), and **High cable position** (1487.4 mm cable trolley, flat bench). The **↩** button returns to Normal room. These are editable visualization examples, not verified exercise instructions; handles and working positions are unspecified.

To make another setup, open the layout selector’s **⋯**, enter a name, and select **Save as new setup** before adjusting equipment. Changes then belong to that setup and autosave. Switching captures your edits and preserves the normal room. Existing browser drafts become the initial normal room without resetting your work.

Inventory records ownership and provenance. Normal room stores the room, equipment structure and everyday layout. Each setup stores adjustments to existing equipment: bench angles, cable settings, attachment mounts, plate loads and temporary floor positions/rotations. Fields you change override the normal room; other values follow later normal-room edits. Return to Normal room to add/remove equipment, change rack structure, resize the room or change room finishes. A setup whose adjusted equipment was removed or replaced cannot open; recreate it for the current equipment.

Normal-room undo history is preserved across switches. Setup adjustments persist, but their undo history starts fresh when you leave and reenter; reloading the active setup preserves its current session history. The JSON backup format is `home-gym-workspace` version 1. Named normal-room configurations remain separate from setups. No workout scheduling, exercise library, sets/reps or guided exercise sequence is implemented.

This fork preserves upstream Git history. The home customizations were ported from read-only donor `gym-twin` commit `14bf171` onto upstream baseline `fa7f0ea541065203f19155d227f39a192f8cf178`. See [UPSTREAM.md](UPSTREAM.md) for the comparison and differences. CI verifies tests/builds only; automatic deployment was removed. Package `private: true` prevents npm publication; it does not set repository visibility.

## Configuration and evidence

- `src/home-gym/config.ts`: centralized purchased inventory, uncertainty notes, room defaults and starter placements. Fresh browser storage uses these defaults. Named configurations save the current scene; upstream rack presets remain available. Saved scenes still using the old 6000 × 4800 mm placeholder are upgraded to the supplied footprint with history retained; customized room sizes and equipment edits are preserved.
- `home-gym.starter.json`: importable original scene if you want to restore the starter after editing.
- `src/home-gym/storage.ts`: private app storage key `home-gym-configurations-v1`.
- [ASSUMPTIONS.md](ASSUMPTIONS.md): measurements and decisions still needed.
- [UPSTREAM.md](UPSTREAM.md): upstream history, donor provenance, port differences and current license inspection.
- [VERIFICATION.md](VERIFICATION.md): checks and browser results from this port.

```sh
npm run typecheck
npm test
npm run build
npm run preview  # local production build on http://127.0.0.1:4173
```

Models and clearances are approximate, not engineering or safety certification. Nominal rack component sizes are not overall footprint dimensions. No license notice has been invented: upstream declares MIT but lacks a project LICENSE file at the pinned commit. Resolve that before redistribution.
