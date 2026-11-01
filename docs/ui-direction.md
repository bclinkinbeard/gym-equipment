# Home gym UI direction

Decision recorded: 2026-11-01 (America/New_York).

The owner selected **Setup shelf** from the Quiet bar, Setup shelf, and Floating console mockups.

The chosen direction uses one contextual bottom dock:

- Nothing selected: show the normal room and exercise setups as visible choices in the shelf.
- Equipment selected: replace the setup choices with that equipment’s controls, including quick choices for common settings and access to other supported values.
- Deselecting equipment returns the dock to the setup chooser. Keep the active setup identified while adjusting equipment.
- Keep inventory, room settings, backups, and advanced editing under **My gym**. Preserve the distinction between purchased inventory, the normal room, and exercise setups.

Reference mockup: `/Users/bclinkinbeard/.codex/visualizations/2026/11/01/01a19832-f31e-7550-b9c4-4bf5baa3d0f9/gym-dock-designs.html`, variant **Setup shelf**.

The mockup’s illustrative geometry and trial settings are not confirmed equipment facts or changes to the saved gym.

The app is intended for **desktop use**, with mouse and keyboard controls. Phone layouts are outside the intended scope.

Historical mockup stage: Setup shelf remained the selected direction before implementation. The owner subsequently requested five mockup variations using the newly installed design skills. The Rail, Cards, List, Focus, and Split studies explore the shelf's presentation and controls without changing the production app.

Five-variation prototype: `/Users/bclinkinbeard/.codex/visualizations/2026/11/01/01a19832-f31e-7550-b9c4-4bf5baa3d0f9/shelf-five/index.html`.

## Cards refinement

The owner selected **Cards** from the five variations and requested further refinement before implementation.

- Do not show a redundant “Return to normal” action when the Normal room card is available.
- Remove the crude setup diagrams. Use clear setup names, equipment summaries, and readable setting values.
- Refine the shelf's typography, spacing, selected state, and contextual equipment controls.
- Keep the normal-room card as the way to switch back to the everyday layout.

Approved refinement: `/Users/bclinkinbeard/.codex/visualizations/2026/11/01/01a19832-f31e-7550-b9c4-4bf5baa3d0f9/shelf-five/cards-refined.html`. This was the isolated desktop mockup used to approve the production UI.

The compact refinement removed instructional and repeated labels, reduces the shelf from 252 to 142 px, and prioritizes a much larger gym view. Zoom, orbit, pan, and fit controls must be available. The mockup now uses a locally exported GLB snapshot of the normal room with actual 3D navigation and bench/Ares selection. Parameter controls still edit isolated preview values; they do not rebuild the exported geometry.

Adjustable equipment must be discoverable before clicking. The mockup marks its two supported targets with anchored “Adjust bench” and “Adjust cables” buttons; hover and selection highlight the corresponding model. Markers follow the camera, support keyboard activation, and open the contextual dock.


## Implemented Cards shelf — 2026-11-01

The owner approved the refined Cards design for the actual app. The desktop builder now uses the compact contextual shelf, anchored adjustment markers, model hover/selection tint, camera zoom/Fit/view controls, and My gym management panel. Bench angles, seat angles, numeric placement, and Ares trolley height use the live parametric engine and existing undo/autosave commit path. Unsupported compact controls remain available in the full inspector, including safeties and attachment mounting holes.

The shelf switches the existing exercise workspace; it does not introduce another layout store. Normal room, exercise overrides, and purchased inventory retain their separate meanings. Both Ares trolleys move together because the model currently exposes a single trolley parameter. Values come from the engine's legal options rather than the mockup's illustrative presets. Historical mockups remain outside the app; no exported GLB snapshot is used by the live viewer.

The final equipment markers read **Bench** and **Cables**. They use 50% opacity at rest and full opacity on hover or keyboard focus.
