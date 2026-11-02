# Verified home gym inventory

Reconciled on 2026-11-01 from connected Gmail order and fulfillment records. This note retains product evidence and excludes addresses, payment details, tracking links and order-access tokens.

## Purchase records

| Record | Date | Source |
| --- | --- | --- |
| REP order 1931002 | 2025-09-11 | [Order email](https://mail.google.com/mail/u/0/#all/1993a497c3f4587c) |
| Order 1931002 fulfillment, including SKUs | 2025-09-13 | [Shipment email](https://mail.google.com/mail/u/0/#all/19941f0c71ced817) |
| REP order 11005745 | 2025-12-30 | [Order email](https://mail.google.com/mail/u/0/#all/19b7022d4695fbe2) |
| Order 11005745 fulfillment, including SKUs | 2026-01-01 | [Shipment email](https://mail.google.com/mail/u/0/#all/19b789bf7a602076) |

## Equipment and capacities

| Equipment | Ordered components | Verified configuration |
| --- | --- | --- |
| PR-5000 | Three pairs `PR-5000-UP-80-MBLK`; two pairs each `PR-5002-CR-30-MBLK` and `PR-5002-CR-16-MBLK` | Six 80-inch uprights; 30-inch main bay, 16-inch rear bay; metallic black |
| Ares 2.0 | `PRA-FT-DUAL-5002-S`, `PRA-FT-DUALCABLE-02-6-8030-S`, `PRA-FT-DUAL-02-GR-80` | 5000-series, 80/30/six-post package; two standard **260-lb stacks**, **2:1** ratio |
| QuickDraw pair | `DB-6000` × 2, `DB-6000-010` × 4 | Two 30-lb bases plus two 10-lb add-ons per dumbbell = **50 lb each** |
| AB-5200 2.0 | `AB-5202-4`, `AB-5202-NPAD`, `AB-5202-2-MBLK`, `AB-5202-1-MBLK` | Adjustable rear post; standard CleanGrip pads; metallic-black rails and frame |
| Colorado bar | `BB-5020-HC` × 1 | 20 kg; hard-chrome shaft and sleeves |
| Old School Iron | Six single `WP-1100-45`, two single `WP-1100-25-1`, one pair each `WP-1100-10`, `WP-1100-05`, `WP-1100-02` | 14 plates; **355 lb** |

The Ares order contains the standard base and no upgrade kit. REP specifies 260-lb standard / 310-lb upgraded stacks, plus one integrated 5-lb incremental weight per side. Nominal cable resistance per standard stack is 130 lb at 2:1, plus 2.5 lb from the incremental weight. [REP Ares specifications](https://repfitness.com/products/ares-2-0-cable-attachment-6-post-series).

REP explicitly lists **four add-ons for a 30-to-50-lb QuickDraw pair upgrade**. Each kit contains two 5-lb plates for one dumbbell. The earlier `null` capacity was an uncompleted reconciliation, not missing order information. [REP conversion table](https://repfitness.com/products/quickdraw-adjustable-dumbbell-add-on-weight-lb), [upgrade manual](https://repcustomerfiles.blob.core.windows.net/publicfiles/45-0179-A-WEB.pdf).

## Rack accessories

Quantities count individual pieces, except for the tool kit.

| Product | SKU | Quantity | Registry mapping |
| --- | --- | ---: | --- |
| Standard J-cups, 5000 | `PRA-5004` | 2 | Exact geometry absent |
| Lowered J-cups, 5000 | `PRA-5005` | 2 | Exact geometry absent |
| Leg rollers, 5000 V2 | `PRA-5712` | 2 | `rep-leg-roller`, `series: 0` |
| 30-inch flip-down safeties, 5000 V2 | `PRA-5112-30` | 2 | `rep-flip-down-safeties`, `series: 1` |
| 1.25-inch black pull-up bar | `PR-5000-PU-125` | 1 | `rep-pull-up-bar`, `series: 1` |
| Logo crossmember | `PR-5000-LPC` | 1 | PR-5000 profile nameplate |
| 12-inch storage horns | `PRA-5412-12` | 6 | Exact geometry absent |
| 6-inch storage horns | `PRA-5412-06` | 6 | Exact geometry absent |
| Black lifting straps | `STRAP-LOOP-BLK` | 2 | Inventory only |
| 36 mm socket and drive adapter kit | `PRS-5000` | 1 | Assembly tool; inventory only |

The J-cup pairs appear as “2.0” in the order and “3.0” in fulfillment. Their matching SKUs identify the products. The shipment's `PRA-5712` “V2” roller is the older pin-retained model, not the newer marketed “Leg Roller 2.0” (`PRA-5713`). [Standard J-cups](https://repfitness.com/products/standard-j-cups-2-0), [lowered J-cups](https://repfitness.com/products/lowered-j-cups-2-0), [purchased roller](https://repfitness.com/products/leg-roller-attachment?variant=41067581079710).

## Second order

One each: `FTA-5042` 25-inch straight bar; `FTA-5010` multi-grip curl bar; `FTA-5080` tricep pressdown bar; `FTA-5050` ankle cuff; `FTA-5030` tricep rope; `FTA-5020` sports handle; `BBA-3000` shoulder pad. The first five have registry models linked from inventory. A missing 3D model does not remove an owned item's exercise capabilities.

The emails do not individually enumerate every factory-packed Ares handle/connector. A current bundle listing should not silently add later-revision accessories to the earlier purchase.

## Applied corrections and saved layouts

Runtime inventory now carries verified capacities, accessory SKUs and quantities, including the previously omitted lifting straps and socket. The fresh starter uses the purchased roller model and an unloaded bar. Existing bar loads and equipment positions are retained. Geometry corrections change Ares regular-plate counts to 24/29 per stack, incremental weights to one per stack, and safety tubing to 3 × 3 inches. See the [primary-source model audit](home-gym-model-audit.md).

Saved-layout migration updates the two original roller instances across normal room, named configurations, drafts and exercise setups. It appends reversible history and first stores the exact original collection under browser key `home-gym-configurations-v1:before-model-audit-2026-11-01`. User-added newer rollers remain separate. The untouched high-cable example uses the highest available modeled station without flattening the bench. Customized examples retain their settings. Incline-press examples require a bench and two distinct dumbbells.

Product facts and layout choices have different sources: orders identify purchased products; REP specifies their dimensions/settings; saved layouts record chosen positions/loads. Fine hardware and cable geometry remains a reconstruction. These distinctions do not prevent building the exercise catalog.


## Additional owner-confirmed equipment

On November 1, 2026, the owner confirmed these four items are in the gym. The bike and sauna identities are also documented in local product notes; the underlying emails were not rechecked for this addition.

| Item | Quantity | Recorded details | Evidence |
| --- | --- | --- | --- |
| NordicTrack S24 Studio Bike | 1 | Item code `NTEX24125` | Owner confirmation; [product note](/Users/bclinkinbeard/Documents/obsidian/Home-Projects/40-Products/nordictrack-s24-studio-bike.md), citing the October 14, 2025 order |
| Sun Home Equinox 2-Person Full-Spectrum Infrared Sauna | 1 | SKU `EQUINOX2`; note records Amplify alias and matte black finish | Owner confirmation; [product note](/Users/bclinkinbeard/Documents/obsidian/Home-Projects/40-Products/sun-home-equinox-2-person-full-spectrum-infrared-sauna.md), citing the September 24, 2025 order and support correspondence |
| NordicTrack Commercial 2450 treadmill | 1 | 2022 · `NTL17122K1F` (owner-confirmed) | Owner confirmation |
| Everlast 70 lb heavy bag | 1 | Black with red lettering; owner-confirmed 43.3-inch body length × 14-inch diameter; ceiling joists with Firstlaw Fitness Spider Mount ([owner link](https://www.amazon.com/dp/B01BJ7M83E)); bag SKU unspecified | Owner confirmation |

These items now have placeable catalog reconstructions, linked from the owned inventory. Published bike/sauna envelopes, the 2022 treadmill revision, and owner-confirmed bag body dimensions are documented in [model research](../rack-generator/research/home-equipment.md). Room placements remain user-selected. The sauna is recorded as recovery equipment, separate from exercise equipment.
