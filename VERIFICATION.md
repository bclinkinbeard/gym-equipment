# Port verification

Executed for this fork on **2026-11-01 (America/New_York)** with Node **26.11.1**, npm, and Chromium via Playwright CLI. The donor’s 2026-10-31 results were used only as a historical checklist; none are claimed as results of this port.

## Source and history checks

- Initial target and donor working trees were clean; neither repository contained tracked AGENTS.md or CLAUDE.md instructions. Followed the user-supplied instructions.
- `origin` is `git@github.com:bclinkinbeard/gym-equipment.git`. Added the previously absent `upstream` remote at `https://github.com/wesbos/gym-equipment.git`.
- Target HEAD, donor-recorded baseline and live upstream HEAD all matched `fa7f0ea541065203f19155d227f39a192f8cf178`.
- Compared donor tracked blobs against that baseline. Ported the identified changes; did not infer deletions from omissions or copy the entire source tree.
- `rack-generator/`, `src/scenes/` and `src/exports/` are unchanged from upstream. Original README and font license are preserved. Current project-license findings are in `UPSTREAM.md`.
- Donor remained read-only and its working tree remained clean. No push, deployment or visibility change was made.

## Automated checks

- `npm ci --no-audit --no-fund`: completed. npm reported unapproved dependency install scripts; typecheck, build, geometry tests and browser runtime were checked independently.
- `npm run build`: passed, including `npm run typecheck`. Warnings remain for Manifold’s browser-externalized `node:module` import and bundle chunks over 500 kB.
- Focused `src/home-gym/config.test.ts`: **13 passed, 0 failed**.
- Full `npm test`: **1,438 passed, 0 failed, 0 skipped** in **443.55 seconds** (about 7 minutes 24 seconds), including the upstream geometry, renderer, editor, history and export suites.
- Whitespace diff check passed with the existing space-indented source style retained.

The home tests cover the exact 14-plate / 355-lb inventory, six-post dimensions, Ares compatibility, purchased variants and unresolved capacities, save/import history round-trip, draft precedence, invalid-import rejection, approximate room dimensions, saved and draft placeholder migrations, customized-room preservation, checked-in starter import and upstream-storage namespace isolation.

The tsx runner requires a local IPC socket, so tests ran outside the restricted sandbox after the initial sandbox launch failed before executing any tests. The preview server and browser also used the required local execution permissions.

## Browser checks against the production build

Served with `npm run preview -- --port 4175 --strictPort`, bound to `127.0.0.1`. Used isolated desktop and iPhone 13 device-emulation browser sessions, not the user’s normal profile.

- Fresh storage opened the home starter with **25 resolved parts** and **“All connections aligned.”** Visually inspected the rack/Ares, bench, QuickDraw pair and loaded bar in 3D and top views.
- Changed bench X/Z to **425 / 1725 mm**, rotation to **30°**, backrest to **45°**, and seat to **20°**. Changed room length to **6700 mm**. Reload restored the edits; the downloaded JSON independently contained those values and five history events.
- Saved the named configuration **“Port verification”** and verified the persisted named entry and cleared recovery draft.
- Downloaded `home-gym.json`, imported the checked-in `home-gym.starter.json` and verified the **6553.2 mm** starter room length, then imported the edited backup and verified its **6700 mm** room length and restored bench configuration.
- Edited Ares cable trolley height through its retained numeric control and verified persistence. Edited the paired flip-down safeties from displayed hole **16** to **18**, verifying zero-based hole **17** in saved scene data.
- Removed the bench through the editor: its scene button disappeared, its purchase entry remained, and Undo restored the scene item.
- On **390 × 844** touch emulation, opened the inventory sheet, edited room length to **6800 mm**, tapped Apply, switched to Top, and reloaded to verify draft recovery. Confirmed coarse-pointer mode and no horizontal document overflow.
- Browser console reported **0 errors and 0 warnings** in both sessions. Mobile runtime resource inspection found no non-local HTTP(S) requests.

Local screenshots and the downloaded backup are in ignored `output/playwright/`; CLI snapshots are in ignored `.playwright-cli/`. Check logs are `/tmp/home-gym-port-focused.log`, `/tmp/home-gym-port-tests.log`, and `/tmp/home-gym-port-build.log`.

## Remaining limitations

- Chromium mobile emulation is not a physical phone or Safari check. Physical touch dragging and device-specific performance remain unverified. Numeric placement and touch panel controls were exercised here; upstream gesture behavior is retained.
- Whole-rack rigid rotation with Ares is still unsupported. Individual posts/attachments and floor-equipment placement remain editable.
- This port’s browser export check covers JSON. GLB and 3MF exporters are unchanged; no new browser geometry-export claim is made. Room scenery and floor equipment have upstream export-specific exclusions.
- No real equipment measurements, installation, capacity or safe clearance were verified. Ceiling height, placements and installed states remain provisional. Ares capacity, QuickDraw final capacity/add-ons, J-cup/roller variants, exact storage horns, and installation details remain unresolved as documented in `ASSUMPTIONS.md`.
- Unsupported exact accessories remain inventory-only. Five modeled cable accessories remain linked but unplaced because no storage panel/location is specified.
- Purchase inventory is fixed source data, not an editable inventory database. Browser storage is per origin/profile and is not encrypted or an account backup.
- At the foundation milestone, no workout planning or exercise-specific setup model was implemented. The follow-up below adds setups.

## Exercise setups and compact viewer follow-up — 2026-11-01

Normal room now remains separate from exercise setups and purchase inventory. Existing drafts migrate into Normal room; setups store validated equipment adjustments and follow unchanged fields from the latest normal room. The two starter examples are Incline dumbbell press and High cable position. JSON backups include the workspace plus the active session. Side panels start hidden, equipment selection opens the inspector, deselection closes it, the inventory drawer scrolls, and the dimensions overlay is removed.

Current checks:

- Full `npm test`: **1,448 passed, 0 failed, 0 skipped**, in **424.03 seconds**. After that run started, added one storage edge-case regression and changed the workspace-presence check; the final focused run passed **66 tests**, including all home-gym, builder-store, history and mobile-shell tests. The full suite was not repeated for that final one-line storage fix.
- Final `npm run build`, including typecheck: passed. Existing Manifold externalization and large-chunk warnings remain.
- New coverage checks exact normal-room/history restoration, independent setup adjustments, reload recovery, normal-room changes flowing through unmodified fields, structural-edit rejection, retained attachment/cable controls, creating setups, workspace JSON round-trip, atomic storage failure, draft migration, missing equipment, invalid imports, named-scene loading, and retention when all named configurations and the recovery draft are absent.
- Browser checks used the production preview on `127.0.0.1:4175` via CUA. At **1440 × 900**, verified both side panels closed, the dimensions overlay absent, the setup drawer toggling, and its content scrolling (754 px viewport / 2466 px content). Selecting the bench opened its inspector; deselection closed it.
- At the browser’s native **679 × 774** view, selected Incline dumbbell press and inspected **45° backrest / 8° seat**. Switched to High cable position, reloaded, and inspected the **1487.4 mm** cable trolley control. Returning to Normal room restored the user’s prior **30° backrest / 0° seat**. Desktop viewport override was reset after testing.
- Downloaded the workspace JSON, independently inspected its two setups and normal bench value, switched to the incline example, then imported that backup. The selector returned to Normal room with both examples retained. Browser console showed no errors or warnings.
- Reviewed the changed React components using the React best-practices checklist. No dependencies were added. Whitespace checked using `git -c core.whitespace=-indent-with-non-tab diff --check` to retain the repository’s existing space indentation.

Logs: `/tmp/home-gym-setups-full-tests.log`, `/tmp/home-gym-setups-regression.log`, `/tmp/home-gym-setups-build.log`. Desktop screenshot: ignored `output/playwright/home-gym-compact-desktop.png`.

Limitations: examples are provisional visual configurations, not verified exercise instructions. Handle selection, working positions, safe clearances and installation remain unspecified/unverified. Setups adjust existing equipment; room/structure changes and adding/removing equipment require Normal room. Incompatible setups must be recreated after removing/replacing their adjusted equipment. Setup adjustments persist across switches, but setup undo history restarts on reentry; normal-room history remains intact. There is no setup rename/delete UI or workout planner yet. Physical touch devices and Safari were not tested in this follow-up. Earlier foundation limitations still apply unless explicitly superseded here.

## Live Cards dock — 2026-11-01

Implemented the approved desktop Cards shelf in the actual builder. No snapshot model or separate preview-state store is used. Bench/seat angle and Ares trolley controls commit to the existing parametric document, history, and exercise workspace. Numeric bench placement stays available in the dock; the full inspector retains other equipment controls. My gym holds management and backups. The desktop interface also remains available in a narrow desktop browser pane; the legacy phone sheet is no longer mounted by this page.

Checks for this implementation:

- Full suite: **1,453 passed, 0 failed, 0 skipped**, **425.52 seconds**. Ran the package's test glob with `node --import tsx --test rack-generator/*.test.ts src/**/*.test.ts`; this avoids the tsx CLI's sandbox-blocked IPC socket. Log: `/tmp/home-dock-tests.log`.
- Final `npm run build`, including typecheck: passed. Existing Manifold externalization and large-chunk warnings remain. Log: `/tmp/home-dock-build.log`.
- New regressions cover dock edits across setup switches and reloads, exact normal-room preservation, legal engine settings, imported instance IDs, dynamic card summaries, and restoration of original materials on deselection/export (including combined pickup and highlight states).
- Browser verification used CUA against an isolated local dev origin (`127.0.0.1:4176`) and a final smoke check of the production preview (`127.0.0.1:4175`). Inspected at 1280 × 720, 1024 × 768, 1440 × 900, and the native 679 × 774 desktop pane. Temporary viewport overrides were reset.
- In the isolated incline example, changed the bench from 45°/8° to **60°/20°** and X from 0 to **300 mm**. Geometry updated visibly. In the cable example, selected **Low (268.2 mm)** then **High (1690.6 mm)**; trolleys visibly moved to their new stations. Switching to Normal room restored **0°/0°**, X **0 mm**, and the original **979.4 mm** trolley setting.
- Reload restored the active incline example and its **60°/20° / X 300 mm** edits. Downloaded JSON independently showed separate normal and setup values. Importing that backup from Normal room restored the incline example and both edited setups.
- Verified markers/deselection, More settings, Position, My gym, zoom, Fit, and Top/3D switching. The final production build also verified My gym → Editor & backups → Rack settings opens the unselected, rack-wide inspector. The retained safeties inspector exposed mounting upright/face, matching pairs and hole controls. Changed hole **16 → 18 → 16**, with collision warnings appearing for the overlapping position. Fixed an outliner/camera-controls overlap found during this check.
- The existing production-preview workspace reopened with its prior **30° backrest / 0° seat** Normal room and its two setups. Only selection and panel visibility were changed there; the parameter-edit tests used the isolated origin.
- Browser console checks reported no errors or warnings. Impeccable's detector returned no findings for the new dock/markers/styles and builder page. Applied the React best-practices checklist: local store subscriptions, no state updates per animation frame, cleaned-up frame listeners, explicit labels, and preserved native controls. Whitespace diff check passed.

Limitations: Ares currently exposes one shared trolley-height parameter, so both sides move together. The quick dock covers bench angles/placement and Ares height; other parameters use the existing full inspector. Card summaries show parameter differences from Normal room, not a complete exercise prescription. Example settings and model heights remain provisional visual values. No independent installation or clearance validation, workout planning, phone-specific UI, or Safari/device verification was added. Existing workspace/storage limitations above still apply. Highlight-safe export is covered by a material-clone regression, not a new browser GLB-export test.


## Purchase reconciliation and model corrections — 2026-11-01

- Re-read both REP order confirmations and fulfillment records through the Gmail connector; reconciled exact SKUs, quantities and capacities against primary REP specifications. Saved sanitized product evidence in `docs/purchase-evidence.md` and the geometry audit in `docs/home-gym-model-audit.md`.
- Corrected the two owned rollers from PRA-5713 geometry to PRA-5712 (`rep-leg-roller`, series 0); Ares 2.0 to 24 standard / 29 upgraded regular plates per stack and one incremental plate per side; REP flip-down safety tubing to 3 × 3 inches, including its collision envelope and bar support center.
- Recorded 50-lb QuickDraw capacity, two standard 260-lb Ares stacks, exact accessory SKUs, lifting straps and rack socket. Fresh starter bar is unloaded; existing saved bar loads are preserved.
- The incline example requires its bench and both distinct dumbbells. The high-cable example uses the highest modeled locking-pin station and no longer overrides the bench. Both trolley pins are explicitly labeled as moving together.
- `node --import tsx --test src/home-gym/*.test.ts rack-generator/systems.test.ts rack-generator/rack-jcups-safeties.test.ts`: **80 passed**. Added an unrelated-layout guard afterward and reran all five model-correction tests: **5 passed**, bringing unique covered tests to **81**. Coverage includes emitted geometry, save/reload, unchanged equipment dependencies, copied setups, backup failure, idempotence, active-draft migration and reversible history.
- Final `npm run build` passes, including TypeScript. Vite reports its existing Manifold `node:module` externalization and large-chunk warnings. Standard trailing-whitespace/conflict checks pass; the machine's global Git `indent-with-non-tab` setting also flags the repository's existing space-indented source style.
- Actual in-app browser workspace at `http://127.0.0.1:4175/` migrated successfully. Its `My home gym` save and Normal room now reference both correct roller instances. Original collection retained under `home-gym-configurations-v1:before-model-audit-2026-11-01` (29,042 characters before migration). Original roller mounting holes and **30° backrest / 0° seat** normal setting remained intact. Switched to **High cable position, 1690.6 mm**, returned to Normal room, reloaded, and verified the 30° setting in the visible bench controls.
- Separate Playwright browser on the existing development origin verified the incline setup, required equipment, updated inventory text, corrected roller IDs and zero console errors. Screenshot: `output/playwright/verified-home-gym-inventory.png`. The in-app production workspace was left in Normal room with its bench controls visible.
- No physical measurements or height-based fit calibration were performed. Exact J-cup/horn models remain absent from the registry; their purchased identities are established and do not depend on 3D coverage.

## Additional owned equipment models — November 1, 2026

- Added catalog/placement geometry for S24 NTEX24125, Equinox 2, owner-confirmed 2022 Commercial 2450 NTL17122K1F, and the black/red Everlast 70-lb bag with a Firstlaw Spider Mount reconstruction.
- `npm run build` passed (existing large-chunk and Manifold externalization warnings).
- 51 targeted tests passed: new model validity/envelopes/parameter extremes, floor/hang/wall/rack registry contracts, placement proposals, attribution/vendor catalog and home-gym configuration.
- Browser: rendered each model; inspected sauna front and bag revision; placed all four through inventory buttons in an isolated browser context, rotated the bag 15°, reloaded and confirmed exact persistence of all four records and parameters. Source photos for the bike, sauna, 2022 treadmill and Spider Mount were inspected. No changes to the user's saved layout were made by these isolated checks.
- Bounds retain the bag's bottom-to-floor gap and ceiling-mount height. Small details, bag measurements, suspension drop and treadmill folded pose remain approximations; see `rack-generator/research/home-equipment.md`.
