# Upstream provenance and licensing

This repository is Ben Clinkinbeard’s personal home-gym fork of [Wes Bos’s gym-equipment](https://github.com/wesbos/gym-equipment), originally branded BOS STRENGTH. Its upstream Git history is preserved.

- Fork/origin: `git@github.com:bclinkinbeard/gym-equipment.git`.
- Upstream: `https://github.com/wesbos/gym-equipment.git`.
- Port base: `fa7f0ea541065203f19155d227f39a192f8cf178`.
- Donor: read-only local `/Users/bclinkinbeard/Code/gym-twin`, commit `14bf171` (`feat: add private home gym digital twin`). The donor is a single root commit, not a shared-history branch.
- On 2026-11-01 (America/New_York), the clone’s HEAD and upstream’s live HEAD both matched the donor’s recorded baseline. No newer upstream code required reconciliation.
- Both working trees were clean before the port. Changes were made on `codex/home-gym-foundation`; no push, deployment or visibility change was performed.

## Port method and scope

Compared every donor tracked path and blob with the baseline tree, then inspected the changed files. Ported only the identified additions and modifications; retained the upstream tree, engine, renderer, assets, tests and history. The unchanged upstream README is in `docs/UPSTREAM-README.md`.

The donor adds purchase inventory, a PR-5000/Ares starter, provisional room inputs, an inventory panel, isolated configuration storage, automatic draft recovery, placeholder-room migration with history, numeric floor positions, local branding, a favicon and JSON starter. It removes remote Google Fonts requests and the deployment script; dependencies and engine assets are unchanged.

The donor omitted `.github/workflows/deploy.yml`. This fork retains that file as a **verification-only** workflow, removing the deployment steps and credentials. Upstream Wrangler configuration remains as historical configuration; local preview uses Vite on loopback.

Differences from the donor:

- Purchase inventory is visibly separate from the editable room layout. Removed equipment remains purchased; added models do not become purchases.
- Full catalog quick picks, categories and explicit example-layout opening remain available in the expandable upstream editor. Startup still opens the home layout or recovered draft.
- Room resizing preserves both X and Z wall-offset proportions, including asymmetric measured offsets.
- Numeric floor controls read current coordinates and group gestures for undo.
- Extra checks cover namespace isolation, starter-file import and migration of recovery drafts.
- This fork has its own verification report; the donor’s results are historical only.

## Evidence and conceptual boundaries

The initial owner-supplied inventory from donor commit `14bf171` was reconciled on 2026-11-01 against REP order and shipment emails and primary manufacturer specifications. [Purchase evidence](docs/purchase-evidence.md) identifies exact SKUs and capacities; [the model audit](docs/home-gym-model-audit.md) records geometry corrections. `src/home-gym/config.ts` now records two 50-lb QuickDraws, standard 260-lb Ares stacks, the correct PRA-5712 rollers, and the previously omitted straps/socket. `ASSUMPTIONS.md` distinguishes product facts from editable layout settings and reconstructed geometry.

Purchased inventory describes ownership. `RackDoc` and its saved configurations describe the editable normal room layout and equipment settings. A subsequent change adds exercise setups as validated equipment adjustments layered onto that normal room, with separate local persistence and JSON backup. Two editable examples and a compact switcher are included. This is additional work beyond the donor; no workout planner is implemented. Side panels are now hidden until needed, the inventory panel scrolls, and the dimensions overlay is removed.

## Current license inspection

Rechecked the current upstream tree on 2026-11-01 after verifying its live HEAD. `package.json` declares `"license": "MIT"` and credits Wes Bos, but no tracked project-level LICENSE or COPYING file is present. `rack-generator/logos/fonts/LICENSE` separately licenses the bundled fonts and is preserved unchanged. No missing project license text or copyright notice has been invented.

Before future redistribution, resolve the project license text/copyright notice and applicable asset terms. This describes the inspected source; it makes no claim about this fork’s GitHub visibility or any prior distribution. This port did not push, publish or deploy anything.

Model-specific vendor/reconstruction credits remain in registries and exports. Models are independent reconstructions, not manufacturer CAD or certified fit; REP and other trademarks belong to their owners. See the retained [upstream README](docs/UPSTREAM-README.md) for the original project and engine capabilities.
