# Model and layout notes

Inventory is reconciled to both REP order emails, shipment SKUs and manufacturer specifications. See [purchase evidence](docs/purchase-evidence.md) and the [model audit](docs/home-gym-model-audit.md).

- **Verified products:** six-post PR-5000, 80-inch uprights, 30/16-inch bays; standard Ares 2.0 with two 260-lb stacks; two 50-lb QuickDraws; adjustable-post/standard-pad AB-5200 2.0; 20 kg hard-chrome Colorado; 14 plates totaling 355 lb. Purchased rollers are `PRA-5712`, mapped to `rep-leg-roller`, series 0.
- **Identified products without matching scene models:** `PRA-5004` standard J-cups, `PRA-5005` lowered J-cups, six each `PRA-5412-12` and `PRA-5412-06` storage horns, sports handle and shoulder pad. Their absence from the scene does not remove their exercise capabilities from inventory.
- **Room:** the owner supplied approximately 21′6″ long × 18′6″ wide (6553.2 × 5638.8 mm). The 2700 mm ceiling, wall offsets, finishes and lack of openings are starter defaults.
- **Positions:** floor coordinates use X right and Z toward the initial camera, in millimetres. Starter mounting holes and positions are editable. Saved positions and loads are preserved during model correction.
- **Loads:** the fresh starter bar is unloaded. Purchase plate totals are independent of selected bar loads. QuickDraw capacity is 50 lb each; the selected 35-lb setting is an editable scene choice, not an exercise prescription.
- **Setup controls:** bench angles use REP's published discrete settings. The cable control moves both trolley pins together. Its height is the reconstructed locking-pin elevation, not cable outlet height; exact six-post physical station endpoints are not established by the reviewed documentation. Asymmetric trolley settings are not yet represented.
- **Geometry:** published dimensions, counts and settings are used where available. Rack 80/30/16-inch sizes are nominal component dimensions, not overall footprints. Fine hardware, cable offsets and some internal dimensions remain reconstructions.
- **Model coverage:** five purchased cable attachments have model viewers but are not mounted to unpurchased storage furniture. Lifting straps and the assembly socket are recorded without geometry.
- **Project scope:** NordicTrack 2450 remains outside this starter. Upstream license-text questions are recorded in [UPSTREAM.md](UPSTREAM.md).
