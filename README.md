# Home Gym Twin

Personal, local browser layout of your REP home gym in [bclinkinbeard/gym-equipment](https://github.com/bclinkinbeard/gym-equipment), forked from Wes Bos’s [gym-equipment](https://github.com/wesbos/gym-equipment). The existing TypeScript equipment library, React scene editor, three.js renderer and Manifold geometry worker are retained.

```sh
npm ci
npm run dev
# Open http://127.0.0.1:5173
```

Node 22.12+ (port verified with Node 26.11.1). The server binds to loopback. No deployment, analytics, login, email or public submission. Dependencies need a network connection for installation; the running editor serves its assets locally, including fonts/WASM. Vendor links navigate externally only when clicked. Browser storage is per browser/profile/origin; it is not encrypted storage or a multi-user account system.

## Use

The app opens to your PR-5000 / Ares 2.0, AB-5200 2.0, two QuickDraws, Colorado bar, 14 plates and supported rack accessories. The inventory panel separates fixed purchase facts from editable scene contents, model defaults and unresolved accessories.

- Change length, width and ceiling in **My home gym**; **Room** opens finishes and individual wall distances. The room starts at your approximate 21′6″ × 18′6″ (6553.2 × 5638.8 mm); ceiling height remains provisionally 2700 mm.
- Select equipment in the scene or inventory. Drag floor equipment to move; R rotates. The inspector also provides X/Z and rotation fields. On touch, long-press to pick up; the bottom sheet contains inventory, inspector and room controls.
- Orbit by dragging empty space; zoom with scroll/pinch. **Top** gives a planning view; **3D** returns to orbit. Keyboard 1–4 selects views.
- Edits autosave as a local recovery draft and reopen automatically. The **⋯ → Configurations** menu saves named versions. **Save JSON / Load JSON** backs up or transfers validated scenes and history. **Export → GLB** exports scene geometry; room finishes are upstream scenery and not all are included in geometry exports.
- The rack remains an upstream graph of components; its editor moves individual posts/attachments rather than rotating the whole Ares assembly as one rigid object. Floor equipment supports movement and rotation.
- **Upstream parts editor** expands the retained parts catalog, categories, rack presets and example layouts. Bench angles, mounting holes, safeties, cable trolley positions, finishes and equipment placement remain editable wherever the underlying model supports them.
- Purchased quantities remain in the inventory even if you deliberately edit/remove their scene representations. Unsupported exact accessory variants stay listed; existing cable model viewers are linked without inventing unpurchased storage furniture.

## Foundation and future direction

The intended direction is a workout-focused app that shows how to configure the actual equipment for an exercise. This milestone establishes the equipment and room foundation only; workout planning is not implemented.

Keep three concepts separate: purchased inventory (ownership and provenance), the normal room layout (editable scene and saved configurations), and future exercise-specific setups (configuration instructions referencing equipment). Changing a scene or importing an upstream example does not change the purchase inventory. No exercise-setup schema is introduced yet.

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
