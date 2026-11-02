# Home Gym Twin

Personal, local browser layout of your REP home gym in [bclinkinbeard/gym-equipment](https://github.com/bclinkinbeard/gym-equipment), forked from Wes Bos’s [gym-equipment](https://github.com/wesbos/gym-equipment). The existing TypeScript equipment library, React scene editor, three.js renderer and Manifold geometry worker are retained.

```sh
npm ci
npm run dev
# Open http://127.0.0.1:5173
```

Node 22.12+ (port verified with Node 26.11.1). The server binds to loopback. No deployment, analytics, login, email or public submission. Dependencies need a network connection for installation; the running editor serves its assets locally, including fonts/WASM. Vendor links navigate externally only when clicked. Browser storage is per browser/profile/origin; it is not encrypted storage or a multi-user account system.

## Use

The app opens to your PR-5000 / Ares 2.0, AB-5200 2.0, two QuickDraws, Colorado bar, 14 plates and supported rack accessories. The scene is the workspace: only **Home gym**, the active setup, and the camera view are visible by default. Select a model to reveal its controls. The setup dropdown switches layouts and opens setup management; **Home gym → My gym & inventory** opens room settings, purchases, and editor tools. Purchase facts are verified against REP order/shipment SKUs and remain separate from editable scene settings.

- Change length, width and ceiling under **My gym**; **Editor & backups → Room** opens finishes and individual wall distances. The room starts at your approximate 21′6″ × 18′6″ (6553.2 × 5638.8 mm); ceiling height remains provisionally 2700 mm.
- Select equipment in the scene, inventory, or **Home gym → Adjust bench / Adjust cables**. Bench controls show every engine-supported backrest and seat angle. Ares controls offer Low/Mid/High and every supported trolley station; the model moves both trolleys together. **More adjustments** reveals position, rotation, and **All equipment settings**. Other equipment opens its existing inspector. Close the panel to return to the uncluttered scene. Drag floor equipment to move; R rotates. The app is intended for desktop mouse/keyboard use.
- Orbit by dragging empty space, right-drag to pan, and scroll to zoom. The camera dropdown contains zoom controls, **Fit equipment in view**, and 3D/Front/Side/Top views. Keyboard 1–4 selects views.
- **Home gym** contains Search, Undo, Redo, and keyboard help. Existing shortcuts remain available with the menus closed. Menus dismiss on outside click, Escape, or tabbing away. On narrow windows, equipment controls appear at the bottom.
- Edits autosave locally and reopen automatically. The **My gym → Editor & backups → ⋯ → Configurations** menu saves named normal-room versions. **Save JSON / Load JSON** backs up or transfers the normal room, every exercise setup and the active editing session. Older scene/session files and the starter still import while in Default. **Export → GLB** exports scene geometry; room finishes are upstream scenery and not all are included in geometry exports.
- The rack remains an upstream graph of components; its editor moves individual posts/attachments rather than rotating the whole Ares assembly as one rigid object. Floor equipment supports movement and rotation.
- **My gym → Editor & backups → Rack settings** opens rack dimensions, structure, and system controls. **Upstream parts editor** expands the retained parts catalog, categories, rack presets and example layouts. Bench angles, mounting holes, safeties, cable trolley positions, finishes and equipment placement remain editable wherever the underlying model supports them.
- **My gym → Additional owned equipment → Add to layout** places the S24 bike, Equinox 2 sauna, 2022 Commercial 2450 or Everlast bag with Spider Mount. Click the floor or **Place**, then drag and rotate normally. The bag defaults to the confirmed 43.3″ length × 14″ diameter and offers adjustable bottom height and ceiling-mount height; set the latter to your joist height. [Model sources and approximations](rack-generator/research/home-equipment.md).
- Purchased quantities remain in the inventory even if you deliberately edit/remove their scene representations. Identified accessories without exact geometry stay listed; existing cable model viewers are linked without inventing unpurchased storage furniture.

## Default and exercise setups

The saved workspace contains only **Default**, the everyday layout. Use the active-setup dropdown to switch between Default and any exercise setups you create. Choosing **Default** restores the everyday layout; no separate return button is needed.

To make another setup, open **My gym**, enter a name, and select **Save as new setup** before adjusting equipment. Changes then belong to that setup and autosave. Switching captures your edits and preserves Default. The saved repository layout opens across browsers; browser drafts are not imported automatically.

Inventory records ownership and provenance. Default stores the room, equipment structure and everyday layout. Each setup stores adjustments to existing equipment: bench angles, cable settings, attachment mounts, plate loads and temporary floor positions/rotations. Fields you change override the normal room; other values follow later normal-room edits. Return to Default to add/remove equipment, change rack structure, resize the room or change room finishes. A setup whose adjusted equipment was removed or replaced cannot open; recreate it for the current equipment.

Normal-room undo history is preserved across switches. Setup adjustments persist, but their undo history starts fresh when you leave and reenter; reloading the active setup preserves its current session history. The JSON backup format is `home-gym-workspace` version 1. Named normal-room configurations remain separate from setups. No workout scheduling, exercise library, sets/reps or guided exercise sequence is implemented.

This fork preserves upstream Git history. The home customizations were ported from read-only donor `gym-twin` commit `14bf171` onto upstream baseline `fa7f0ea541065203f19155d227f39a192f8cf178`. See [UPSTREAM.md](UPSTREAM.md) for the comparison and differences. CI verifies tests/builds only; automatic deployment was removed. Package `private: true` prevents npm publication; it does not set repository visibility.

## Configuration and evidence

- `src/home-gym/config.ts`: verified purchased inventory, SKUs, model notes, room defaults and starter placements. Fresh browser storage uses these defaults. Named configurations save the current scene; upstream rack presets remain available. Saved scenes still using the old 6000 × 4800 mm placeholder are upgraded to the supplied footprint with history retained; customized room sizes and equipment edits are preserved.
- [Purchase evidence](docs/purchase-evidence.md) and [model audit](docs/home-gym-model-audit.md): verified 50-lb QuickDraws, 260-lb Ares stacks, exact roller revision, stack counts and safety dimensions. Saved layouts receive the verified model corrections with an original browser-storage backup and reversible history; equipment positions and loads are retained.
- `home-gym.starter.json`: importable original scene if you want to restore the starter after editing.
- `src/home-gym/repository-storage.ts`: current layout persistence through the local server. `src/home-gym/storage.ts` retains the legacy browser-storage migration adapter.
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

### Saved gym layouts

Run `npm run dev` (or `npm run build` then `npm run preview`). The local server reads and atomically saves `data/home-gym.json`, shared across browsers. This file contains Default, exercise setups, equipment placements, room finishes, and undo history. Browser storage is no longer the source of truth. Static-only hosting does not support saving.

The owner's updated layout was migrated from Chrome with only Default retained. The exported undo history failed validation, so the migrated layout starts a fresh undo history; the original history remains in the backup. The complete pre-cleanup export is in `data/backups/before-default-cleanup.json`; use Load JSON to restore it. Repo files are not automatically committed to Git. An older tab cannot overwrite a newer save: export its edits and reload when a conflict appears.
