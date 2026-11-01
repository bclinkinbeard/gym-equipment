# Assumptions checklist

The owner's supplied inventory is the purchase specification source. It does not establish delivery, current installation, placement or safe use. The editable scene is a planning aid.

- [x] Use the owner’s approximate **21′6″ length × 18′6″ width** (**6553.2 × 5638.8 mm**); accepted for this milestone.
- [ ] Measure ceiling height; **2700 mm** remains provisional. Wall offsets relative to the rack remain assumed. Rectangular room; no door/window/obstacle geometry has been inferred. Finishes are also assumed.
- [ ] Record actual equipment positions and orientations. Floor coordinates use X right, Z toward the initial camera; units are millimetres. Rack geometry starts at the origin. The upstream editor edits rack components; it does not provide rigid whole-rack rotation with Ares attached.
- [ ] Confirm mounting holes and installed state for flip-down safeties, pull-up bar, logo crossmember and two rollers. Rollers use the existing REP 2.0 model provisionally; purchased roller version is not specified.
- [ ] Confirm Ares stack weight/upgrade. The scene uses the upstream **standard, non-upgraded** stack setting provisionally. The 80-inch / 30-inch / six-post package is confirmed from the supplied purchase inventory.
- [ ] Confirm QuickDraw final capacity and add-on installation. **50 lb per dumbbell**, **35 lb selected** are provisional visualization settings, independently editable for each dumbbell. Four 10-lb add-ons are recorded separately; they do not establish final capacity. No PÉPIN models are used.
- [ ] Confirm bar and plate storage. All **14 Old School Iron plates, 355 lb total**, are provisionally represented on the Colorado bar, symmetrically (177.5 lb per sleeve). This is a display arrangement, not a loading recommendation. The purchase inventory stays fixed in `src/home-gym/config.ts`; scene edits can deliberately change current plate loads.
- [ ] Resolve standard/lowered J-cup naming against actual parts or photos; order/shipment naming differs. Both pairs are recorded without selecting a potentially wrong variant.
- [ ] Exact REP 12-inch × 6 and 6-inch × 6 storage horns are inventory-only: no matching REP-specific upstream model. Generic/other-brand pins are not substituted.
- [ ] Five cable accessories have upstream models (25-inch straight bar, multi-grip curl bar, tricep pressdown bar, ankle cuff, rope). Their inventory links open the existing model viewer. They are not placed: upstream hang items require a slotted storage panel, and no panel was purchased/specified.
- [ ] Sports handle and barbell shoulder pad have no exact matching model and are inventory-only.
- [ ] Review modeled dimensions against actual items. 80/30/16 are nominal rack component sizes, **not overall footprint**. Upstream rack tube thickness, hardware, finishes, cable routes and secondary dimensions contain estimates.
- [ ] Add doors, windows, obstructions and clearance requirements after measurements/photos. Collision warnings and visual clearance are approximate, not engineering or safety certification.
- [ ] Keep non-REP equipment out of the starter. NordicTrack 2450 is deferred until model-specific dimensions are known.
- [ ] Resolve the missing project license text/notice before any future redistribution; see `UPSTREAM.md`.
