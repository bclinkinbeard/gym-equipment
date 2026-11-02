# Equipment capabilities for exercise matching

Implementation contract reviewed 2026-11-01 against the current source, [purchase evidence](purchase-evidence.md), [model audit](home-gym-model-audit.md), and primary REP documentation. This document defines the equipment side of matching. Exercise instructions establish the recipes separately. It does not certify physical installation or personal suitability.

## Boundaries and evidence

The capability inventory derives from purchased items and manufacturer specifications. `RackDoc` describes an editable scene. A scene item is an optional representation of an owned item; it is not the ownership record. Removing a mesh, changing a pose or loading an older scene cannot remove a purchased capability. A model with no exact mesh can satisfy a recipe.

Keep these results separate:

| Result | Inputs | Meaning |
| --- | --- | --- |
| Equipment feasibility | Owned items, capabilities, recipe requirements | A complete compatible equipment assignment exists, does not exist, or needs a specific unrecorded fact. |
| Setup readiness | That assignment, saved scene, explicit setup confirmations | Required placement, mounting, adjustment, connection and working space are ready, need adjustment, or remain unchecked. |
| Load support | Assignment plus an optional explicit requested load and convention | The requested nominal load is available, unavailable, or not yet established. An omitted request is `not-requested`. |
| Height guidance | Optional standing height and recipe setup checks | Guidance about fit and relative positions. Height never changes equipment feasibility. |

Evidence must identify its method and scope. Use `purchase-record`, `manufacturer-specification`, `manufacturer-bundle-inference`, `owner-confirmation`, and `model-estimate` as distinct methods. A source-backed inference is still identified as an inference. Record source IDs/URLs, retrieval date, page/section, applicable SKU/version and the particular claim. Do not mark all facts about an item verified just because its purchase is verified.

The code's `INVENTORY` in [`config.ts`](../src/home-gym/config.ts) is the current ownership source. Normalize it in one adapter rather than maintaining a competing inventory copy. Existing `ExerciseSetup.requiredEquipment` checks scene dependencies when applying a saved arrangement; it is not an equipment feasibility matcher. Existing storage and setup migration behavior remains independent of the new capability layer.

## Owned item identity and quantities

The IDs below are proposed canonical capability IDs. Once persisted or referenced by recipes, retain them through scene edits. Suffixes distinguish physical units, not positions in a room. A quantity row may be stored compactly, but the matcher must allocate distinct unit IDs when a recipe needs multiple pieces.

| Capability item IDs | Quantity | Evidence and use |
| --- | ---: | --- |
| `rack-1` | 1 | Purchased PR-5000, six 80-inch uprights, 30-inch main bay and 16-inch rear bay; compatible mounting structure. |
| `ares-1` | 1 | Purchased standard Ares 2.0 `PRA-FT-DUAL-5002-S`, 80/30/six-post cable package. Its two stacks are shared resources inside this item. |
| `bench-1` | 1 | Purchased AB-5200 2.0 with adjustable rear post and standard pads. |
| `quickdraw-1`, `quickdraw-2` | 2 | Two purchased bases plus four purchased add-on kits produce two 50-lb dumbbells. Each complete dumbbell supplies one hand load. |
| `colorado-1` | 1 | Purchased 20 kg Colorado bar, `BB-5020-HC`. |
| `plate-45-1` through `plate-45-6` | 6 | Purchased individual 45-lb Old School Iron plates. |
| `plate-25-1..2`, `plate-10-1..2`, `plate-5-1..2`, `plate-2_5-1..2` | 2 each | Purchased plates; 14 plates and 355 lb across all denominations. |
| `standard-jcup-1`, `standard-jcup-2` | 2 | Purchased `PRA-5004`; one matching support pair, exact mesh absent. |
| `lowered-jcup-1`, `lowered-jcup-2` | 2 | Purchased `PRA-5005`; an alternative matching support pair, exact mesh absent. |
| `flip-safety-1`, `flip-safety-2` | 2 | Purchased `PRA-5112-30`; one compatible 30-inch-bay catch pair. |
| `leg-roller-1`, `leg-roller-2` | 2 | Purchased `PRA-5712` PR-5000 rollers. Preserve this version; do not substitute `PRA-5713`. |
| `pull-up-bar-1` | 1 | Purchased 1.25-inch PR-5000 pull-up bar. |
| `straight-bar-1`, `curl-bar-1`, `pressdown-bar-1`, `ankle-cuff-1`, `rope-1`, `sports-handle-1` | 1 each | Purchased cable attachments `FTA-5042`, `FTA-5010`, `FTA-5080`, `FTA-5050`, `FTA-5030`, `FTA-5020`, respectively. |
| `shoulder-pad-1` | 1 | Purchased bar pad `BBA-3000`; optional padding, not a bar support or restraint. |
| `lifting-strap-1`, `lifting-strap-2` | 2 | Purchased loop straps; grip aids, not cable handles or load-bearing anchors. |
| `horn-12-1..6`, `horn-6-1..6` | 6 each | Purchased rack storage horns. No exercise capability by default; exact meshes absent. |
| `logo-crossmember-1`, `rack-socket-1` | 1 each | Structure/nameplate and assembly tool. No independent exercise capability. |

These item counts come from the [order/SKU reconciliation](purchase-evidence.md), not from the number of scene instances. Starter bindings include `bench-1 → floor-bench`, `quickdraw-1 → floor-quickdraw-left`, `quickdraw-2 → floor-quickdraw-right`, and `colorado-1 → floor-colorado`. Persist any later explicit bindings; do not identify arbitrary user-added objects as purchased equipment solely because they use the same model. A paired safety mesh can represent both owned safety pieces.

## Ares factory bundle: supported common minimum

The September purchase identifies the Ares 2.0 package. Two official assembly manuals document different accessory revisions:

| Factory part | 45-0248-V10, printed p. 3 | 45-0248-K, printed p. 3 | Capability inventory minimum |
| --- | ---: | ---: | ---: |
| `25-1538` D-handle | 4 | 2 | 2 |
| `25-1851` lat bar | 1 | 1 | 1 |
| `25-003147` two-cable adapter | 1 | 2 | 1 |
| `25-2181` retaining dowel | 4 | 4 | 4 |
| `10-0793` carabiner | 7 | 8 | 7 |
| Atlas/Kleva close-grip attachment | Not listed | 1 | Do not add |

The tables were checked visually, including the V10 carabiner count of **7**. Sources: [official V10 manual](https://repcustomerfiles.blob.core.windows.net/publicfiles/Ares-2.0-Assembly-Instructions%20%281%29-compressed.pdf), [official Rev K manual](https://newrepcustomerfiles.blob.core.windows.net/publicfiles/Product/Assembly%20Instructions/Ares%202.0%20Assembly%20Instructions%20%28Rev%20K%29.pdf). Both are Ares 2.0 manuals covering the PR-5000 assembly; Rev K explicitly lists the purchased `PRA-FT-DUAL-5002-S` on its cover.

Create `ares-d-handle-1..2`, `ares-lat-bar-1`, `ares-adapter-1`, `ares-dowel-1..4`, and `ares-carabiner-1..7`. Mark their presence as supported by `manufacturer-bundle-inference`, with `quantityKind: minimum` and both manuals plus the purchase as evidence. This is the lower bound common to the documented package revisions, not a claim that the order separately enumerated these parts or that the actual bundle contains exactly these counts. It supplies the pilot recipes without repeated owner confirmation. Additional handles, adapters or an Atlas remain unrecorded.

Current REP listings also differ: the [six-post page](https://repfitness.com/products/ares-2-0-cable-attachment-6-post-series) lists four handles, while the [builder page](https://repfitness.com/products/ares-2-0-builder) lists two plus Atlas for the 5000 series. Those pages do not override the minimum or establish which extra items arrived. This evidence narrows the earlier bundle uncertainty recorded in [the design proposal](exercise-catalog-design.md).

## Capabilities and constraints

### Bench

`bench-1` supplies one body-support surface. The verified back-pad values are `[-8, -6, -4, 0, 20, 30, 37.5, 45, 52.5, 60, 67.5, 75, 85]` degrees; the negative values require the purchased adjustable post. Seat values are `[0, 8, 20, 30]`. Use discrete-set intersection: a recipe allowing 45–60 degrees has candidates 45, 52.5 and 60, not 50. Flat support uses a 0-degree back pad. A saved flat pose does not prevent an incline match. [REP AB-5200 2.0 specifications](https://repfitness.com/products/ab-5200-2-0)

Preserve each recipe's posture/configuration conditions separately from these available settings. REP's table is not a complete approval matrix for every possible back-pad/seat/post combination. Do not invent intermediate incline settings by lowering the rear post. The published bench rating is 1,000 lb; treat it as a total-support limit for validation, not 1,000 lb of external load in addition to the person. The catalog's height-only profile cannot verify combined person/load demand; leave that setup/load check explicit without requesting body mass as an initial input. The AB-5200 2.0 has no compatible bench-mounted leg-roller receiver; the owned rollers attach to the rack. [REP bench FAQ](https://repfitness.com/products/ab-5200-2-0)

### Dumbbells

Each QuickDraw supplies `free-weight-resistance`, implement `dumbbell`, with nominal per-item capacity **50 lb**. Balanced settings are `[5,10,15,20,25,30,35,40,45,50]` lb. The two items can have independent selections; the scene's initial 35 lb does not constrain capability. A two-dumbbell recipe allocates both units; one dumbbell cannot satisfy two simultaneous hand roles.

REP permits a single 2.5-lb micro plate with a small imbalance. Retain that physical capability even though the symmetric renderer only supports balanced selections. Do not turn that statement into an unreviewed continuous `5..50 step 2.5` grid: configuration matters. A known configuration with equal outer plate pairs and one micro plate gives 7.5, 17.5, 27.5, 37.5 or 47.5 lb; claims about other half-steps need their own allowed configuration. Describe unresolved micro-load combinations as load-specific unknowns, not unavailable dumbbell exercises. [REP QuickDraw FAQ](https://repfitness.com/products/quickdraw-adjustable-dumbbell-lb), [add-on manual](https://repcustomerfiles.blob.core.windows.net/publicfiles/45-0179-A-WEB.pdf)

### Bar, plates and rack support

`colorado-1` supplies a two-handed Olympic bar: nominal 20 kg, 50 mm sleeves and 16.1-inch loadable sleeve length. REP publishes a 1,500-lb **static rating**; retain that qualifier rather than converting it into a universal dynamic lifting limit. Old School Iron plates have 52 mm holes and are compatible with Olympic bars. Keep plate denominations in their purchased pound units and convert for arithmetic; 20 kg is about 44.1 lb, not 45 lb. [REP Colorado specifications](https://repfitness.com/products/colorado-bar-20kg), [REP Old School Iron specifications](https://repfitness.com/products/old-school-iron-plate-pairs)

Balanced loading uses at most three 45-lb pairs and one pair each of 25, 10, 5 and 2.5 lb. Enumerating those counts produces **64 distinct plate-only totals**, from 0 to 355 lb. The missing multiples of 5 lb within that interval are **40, 45, 130, 135, 220, 225, 310 and 315**. Add the 20 kg bar to the selected total. Maximum inventory mass is `20 kg + 355 lb`, about 399.1 lb. This is inventory arithmetic; final sleeve/collar clearance and applicable equipment limits remain separate checks. Allocate actual plates, and do not allow a plate to be on the bar and satisfy another simultaneous load role.

A racked bar requires one matching J-cup pair: either both standard or both lowered cups. The lowered pair places the bar one inch lower at the same rack holes; do not mix one standard and one lowered cup. Both product pages publish 1,000-lb rackable/static capacity. The compatible 30-inch flip-down safety pair supplies catches with 28.7 inches of usable length and a published 1,000-lb **per-pair** capacity. Never double a pair rating because two pieces are allocated. [Standard J-cups](https://repfitness.com/products/standard-j-cups-2-0), [lowered J-cups](https://repfitness.com/products/lowered-j-cups-2-0), [flip-down safeties](https://repfitness.com/products/flip-down-safeties)

Those exact owned J-cup pairs lack meshes and still satisfy equipment requirements. Mounting locations, catch heights, equal support heights and rack/bench clearance belong to setup readiness. An exercise requiring catches outside the rack is not satisfied automatically by the in-rack flip-down pair. Collars are **not recorded**; a recipe that explicitly requires a collar pair returns a targeted unknown, not a claim of confirmed absence. The Ares guide-rod set-screw collars are internal machine hardware and cannot satisfy barbell collars.

### Ares paths and shared resistance

Use two exclusive resistance resources, `ares-1:stack-left` and `ares-1:stack-right`. Left/right follows the manual's convention: standing in front of and facing the equipment. Adjustable trolleys, high pulldown terminals and low-row terminals are access paths to those resources; six cable terminals do not create six independent stacks.

| Path or connection mode | Resources reserved during simultaneous use | Additional connection roles |
| --- | --- | --- |
| Left adjustable trolley | Left stack | One appropriate handle/attachment and one carabiner |
| Right adjustable trolley | Right stack | One appropriate handle/attachment and one carabiner |
| Left or right pulldown/row terminal used independently | Corresponding stack | Attachment, compatible terminal connection and retained termination hardware |
| Two independent trolleys | Both stacks, once each | Two distinct handles and two distinct carabiners |
| Two independent low-row handles | Both stacks, once each | Two handles, two carabiners and two retaining dowels |
| Combined lat pulldown | Both stacks, once each | One adapter, two retaining dowels, one carabiner and the lat bar |
| Combined low-row terminal | Both stacks, once each | One adapter, two retaining dowels, two terminal carabiners plus one attachment carabiner, and a reviewed attachment |

The upper/lower routing diagrams establish each side's shared mechanism. V10 printed p. 99 (PDF p. 100), step 50, shows independent two-handle rowing; Rev K printed pp. 103–105 show combined lat, combined row and trolley connections. The adapter may be reused between sequential exercises but cannot be allocated twice simultaneously. The Atlas pictured in Rev K is not required to model the adapter itself and is not added to owned inventory. [V10 manual](https://repcustomerfiles.blob.core.windows.net/publicfiles/Ares-2.0-Assembly-Instructions%20%281%29-compressed.pdf), [Rev K manual](https://newrepcustomerfiles.blob.core.windows.net/publicfiles/Product/Assembly%20Instructions/Ares%202.0%20Assembly%20Instructions%20%28Rev%20K%29.pdf)

Conservative allocation forbids two simultaneous demands on the same side's stack, even if they use different terminals. Opposite trolleys can be independent. A bilateral lat/row already using both stacks excludes an additional independent trolley exercise. Exercise discovery matches one recipe at a time; a future simultaneous-station planner must carry the same reservations across recipes.

Each purchased stack is 260 lb physically, with 2:1 routing giving 130 lb nominal cable resistance. Its integrated 5-lb add-on contributes 2.5 lb nominally: maximum 132.5 lb per side or 265 lb for both combined. **The stack stickers already label nominal cable resistance:** Rev K printed p. 95 shows 10, 15, 20, etc. Do not divide a displayed sticker value by two again. A standard side provides `10 + 5n` nominal lb for `n=0..24`, with optional `+2.5`; both sides of a combined connection retain their individual selections. This derives the setting grid from the label diagram, regular-plate count and published ratio, not from an assumed headplate mass. [Rev K manual](https://newrepcustomerfiles.blob.core.windows.net/publicfiles/Product/Assembly%20Instructions/Ares%202.0%20Assembly%20Instructions%20%28Rev%20K%29.pdf), [REP Ares specifications](https://repfitness.com/products/ares-2-0-cable-attachment-6-post-series)

REP gives 71.3 inches of cable travel for the 80-inch version and a 450-lb cable/trolley rating. Store travel with its product context; do not reinterpret it as mounting height or promise that all of it remains after an attachment and starting position are chosen. Cable ratings are not selectable resistance. Nominal output is not measured hand force: attachment mass, friction, geometry and movement are outside this calculation. [REP Ares specifications](https://repfitness.com/products/ares-2-0-cable-attachment-6-post-series)

Hardware supports independently adjusted trolleys. The current scene has a single shared `trolley` parameter, so it cannot preview different left/right heights. That limitation changes preview/readiness support, not equipment feasibility. The modeled parameter denotes locking-pin elevation; its estimated endpoint offset cannot establish eye, shoulder or ankle height. The highest modeled 80-inch station, 1690.6 mm, is not a verified physical endpoint limit. See [model audit](home-gym-model-audit.md).

### Attachment interfaces and supports

| Item/type | Interface and supported role | Matching restriction |
| --- | --- | --- |
| Rope | Single cable connection, two rope ends for the reviewed grip | One rope is one attachment, not two independently resisted handles. |
| Straight bar / curl bar / pressdown bar | One central cable connection, distinct grip geometry | Match the named implement or an explicitly reviewed alternative. Cable curl bar is not an Olympic plate-loaded EZ bar. |
| D-handle | One cable connection and one hand | Two-arm fly/independent row needs two distinct handles. |
| Ankle cuff | Steel D-rings; one ankle interface | One owned cuff supports a unilateral or sequential recipe, not two simultaneous cuffs. |
| Sports handle | Cable connection with a long padded handle | Do not substitute automatically for a D-handle or rope. |
| Lat bar and adapter | Adapter joins two retained Ares cable terminations to one central attachment | Preserve both stack reservations and connector counts. |
| PR-5000 roller | One-inch rack mounting interface with retaining pin | The lat-pulldown thigh-restraint recipe uses both purchased rollers, one per side. |
| Pull-up bar | Rack-mounted bodyweight anchor | Hanging/overhead clearance, mounting and applicable limits remain readiness/load checks. |

The purchased cable attachments explicitly ship without carabiners; use the Ares bundle pool rather than inventing a new clip for every attachment. Sources: [straight bar](https://repfitness.com/products/25-straight-bar-cable-attachment), [curl bar](https://repfitness.com/products/multi-grip-curl-bar), [pressdown bar](https://repfitness.com/products/tricep-pressdown-bar), [rope](https://repfitness.com/products/tricep-rope), [ankle cuff](https://repfitness.com/products/ankle-cuff), [sports handle](https://repfitness.com/products/sports-handle).

REP specifies two 5000-series rollers for Ares pulldowns and a 600-lb roller rating. Record the product rating without inventing a doubled system restraint rating. The physical roller/bench/thigh fit still needs setup review. An existing roller is not a leg-curl machine, and an ankle cuff does not establish a particular leg-curl recipe on its own. [REP purchased roller specifications and FAQ](https://repfitness.com/products/leg-roller-attachment?variant=41067581079710)

## Minimal implementation interface

The final types can follow the catalog architecture, but preserve these boundaries:

```ts
type EvidenceMethod =
  | 'purchase-record' | 'manufacturer-specification'
  | 'manufacturer-bundle-inference' | 'owner-confirmation' | 'model-estimate';

interface OwnedUnit {
  id: string;
  inventoryId: string;
  modelId: string;
  presence: 'present' | 'absent' | 'unknown';
  quantityKind: 'exact' | 'minimum';
  evidenceIds: string[];
  capabilities: Capability[];
  // No room position, pose, browser state or user height here.
}

interface Capability {
  kind: string;
  implement?: string;
  resourceIds: string[];
  // Typed settings, interfaces and unit-bearing limits by capability kind.
  evidenceIds: string[];
}

interface RoleAssignment {
  roleId: string;
  itemIds: string[];
  resourceIds: string[];
  settings: Record<string, number | string | boolean>;
  evidenceIds: string[];
}

// Pure inventory match: optional height and scene do not belong in this input.
matchEquipment(recipe, inventory): EquipmentMatch;
evaluateLoad(match, requestedLoad): LoadResult;
evaluateReadiness(match, sceneBindings, setupConfirmations): ReadinessResult;
heightGuidance(recipe, heightMm?): SetupGuidance[];
```

Requirements need role IDs, simultaneous quantity, implement/interface constraints and discrete compatible settings. An assignment claims physical units plus underlying exclusive resources; one item's two capabilities do not grant two copies of it. Shared structure such as `rack-1` can support multiple roles, while a dumbbell, clip, plate, adapter or stack remains exclusive during one simultaneous demand. Distinguish structural compatibility from exclusive allocation rather than reserving the whole rack whenever a J-cup is used.

Keep `allOf` together. An `anyOf` chooses a complete reviewed recipe, not a mixture of satisfied fragments from incompatible alternatives. Preserve known false and unknown separately: an explicitly absent item or incompatible interface is false; an unrecorded collar pair is unknown; a model without geometry is neither. Produce stable reason codes plus item/requirement/evidence references for UI explanations.

## Required edge cases

1. Deleting the bench mesh or either dumbbell mesh does not remove ownership. Equipment feasibility remains supported; preview/readiness explains the missing scene binding.
2. A bench at 0 degrees supports a 45-degree recipe after adjustment. A requested 50-degree setting is not legal; 45–60 permits 45, 52.5 and 60.
3. A recipe requesting two dumbbells cannot allocate one unit twice. Changing selected scene weight to 60 does not expand purchased capacity beyond 50 lb.
4. Both owned J-cup pairs remain matchable without geometry. Use one complete matching pair, with the single safety pair when required.
5. Two trolley roles use opposite stack resources. A trolley and a pulldown terminal on the same side cannot masquerade as independent resistance.
6. Two-handle fly and independent two-handle row can use the manufacturer-derived minimum bundle. Neither requires a speculative Atlas.
7. A rope role consumes one rope and one connector, even when both hands hold its ends. A two-cuff recipe cannot use the single cuff twice.
8. Barbell arithmetic uses plate counts and the 20 kg bar. `20 kg + 40 lb plates` is not achievable as a balanced load from this inventory despite being below the maximum.
9. Cable requests state `stack-mass`, `nominal-per-side`, or `nominal-combined`; a numeric value with no convention is incomplete. A 50-lb stack sticker means 50 lb nominal output, not 25.
10. Missing height leaves height guidance optional. Adding or changing height cannot change equipment-feasibility status or owned quantities.
11. Provisional ceiling height affects only relevant setup clearance. It cannot block a standing curl's equipment match or imply overhead pull-up clearance is physically confirmed.
12. Unknown collars produce a specific missing-information reason only for recipes that require them. Storage horns, straps and internal Ares collars cannot satisfy that role.

## Remaining gaps, scoped to affected claims

- Exact Ares bundle revision and any accessories beyond the common minimum remain unknown. The minimum needed for the pilot is supported.
- Barbell collars are not recorded. An applicable recipe can remain visible with that single unresolved requirement.
- Exact physical trolley endpoint heights, available travel from a chosen starting position, room obstacles, ceiling, current mounting and clearances are setup facts. Scene estimates do not verify them.
- Complete QuickDraw micro-load configuration choices, exact plate stack length with a chosen collar, and equipment limits not specified in the cited source stay load-specific unknowns. They do not require withholding ordinary equipment discovery.
- Bench/body fit and total person-plus-load demand cannot be proven by optional standing height. Personal suitability and workout prescription remain outside the first matcher.

No runtime source or saved user data was changed by this audit.
