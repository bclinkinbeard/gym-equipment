# Mapping the home gym to an exercise catalog

Design proposal, 2026-11-01. Build a reviewed catalog of exercise variants, describe each variant with equipment requirements, and match those requirements to the capabilities of the owned equipment. The result should explain which items make an exercise possible and which facts or adjustments are still needed.

The missing layer is a set of exercise setup recipes. Product names, muscle tags, and the 3D scene cannot establish those recipes on their own. Start with a small vocabulary and ordinary TypeScript/JSON; a graph database or biomechanical simulation is unnecessary for the first catalog.

## What the current project supplies

[The purchase inventory](../src/home-gym/config.ts) records a six-post PR-5000 with Ares 2.0, an AB-5200 2.0 with adjustable post, two QuickDraw dumbbells, a 20 kg Colorado bar, 14 plates totaling 355 lb, rack accessories, and several cable attachments. The two order and shipment records now establish the exact SKUs, including two 50-lb QuickDraws, standard 260-lb Ares stacks, and PRA-5712 rollers. See [purchase evidence](purchase-evidence.md).

The owner also confirmed an S24 Studio Bike (`NTEX24125`), Commercial 2450 treadmill, Everlast 70-lb heavy bag (black with red lettering), and Sun Home Equinox two-person infrared sauna (`EQUINOX2`). These are recorded in inventory with placeable scene reconstructions; the treadmill is the owner-confirmed 2022 NTL17122K1F; the bag body is owner-confirmed at 43.3 inches long × 14 inches diameter. Future catalog coverage can include cycling, treadmill and bag-work variants; the bag is ceiling-joist mounted with a Firstlaw Fitness Spider Mount, while exercise-specific requirements remain to be established. The sauna is recovery equipment, not an exercise station. See [additional equipment evidence](purchase-evidence.md#additional-owner-confirmed-equipment).

[Model and layout notes](../ASSUMPTIONS.md) separate verified product facts from editable positions, selected loads and reconstructed dimensions. The QuickDraw 50-lb capacity is verified; its selected 35-lb weight is a scene choice. The fresh starter bar is unloaded, while all 355 lb of plates remain in inventory.

[ExerciseSetup](../src/home-gym/exercise-setups.ts) currently stores a name, note, and changes to a room arrangement. It now checks explicit equipment dependencies for the seeded examples, but has no reviewed exercise identity, general capability matcher or load prescription. The existing incline-press example is a visualization preset, not a reviewed catalog entry.

## The mapping

```mermaid
flowchart LR
  I[Owned items and evidence] --> C[Equipment capabilities]
  P[Manufacturer specifications] --> C
  E[Reviewed exercise variants] --> R[Setup recipes and requirements]
  C --> M[Requirement matcher]
  R --> M
  M --> F[Feasibility with reasons]
  F --> S[Setup using specific gym items]
  S --> V[Optional 3D preview]
```

A capability is a supported use under defined conditions. A requirement describes what a particular exercise needs. Matching connects them through actual items, quantities, and compatible settings.

| Equipment | Useful capabilities | Conditions the matcher must preserve |
| --- | --- | --- |
| QuickDraw pair | Two independently held gravity loads | Two distinct dumbbells; actual available weights per dumbbell; appropriate grip for the selected variant |
| AB-5200 2.0 | Flat, inclined, and optional declined body support | Purchased adjustable-post option; discrete supported angles; body support and combined user/external-load limits |
| Ares 2.0 | Adjustable cable outlets plus dedicated pulldown/row routes | Outlet position, travel, attachment, stack allocation, connection mode, and available resistance |
| PR-5000 and accessories | Bar support, bar catches, pull-up support | Correct compatible attachments installed; mounting and clearance appropriate to the recipe |
| Colorado bar and plates | Two-handed, plate-loaded gravity resistance | Available plate combinations, sleeve fit, collars for recipes requiring them, and equipment limits |
| Rope, curl bar, straight bar, cuff | Specific interfaces between a person and cable resistance | Physical presence, connector compatibility, quantity, and intended use |

REP lists discrete backrest and seat angles for the [AB-5200 2.0](https://repfitness.com/products/ab-5200-2-0), including decline positions with the adjustable post. The [QuickDraw upgrade table](https://repfitness.com/products/quickdraw-adjustable-dumbbell-add-on-weight-lb), combined with the four purchased add-ons, establishes 50 lb per dumbbell. The current symmetric renderer models balanced 5-lb steps; physical 2.5-lb micro adjustments belong in capability data even though the renderer does not support them. REP describes the [Ares 2.0](https://repfitness.com/products/ares-2-0-builder) as a dual-stack system with a 2:1 pulley ratio and distinct trolley and pulldown/row arrangements. Store resistance and travel by route rather than treating every outlet as an additional independent machine.

Keep a product capability separate from the current pose. A bench resting flat still supports incline exercises after adjustment. An attachment without a 3D model can still satisfy a requirement.

The current [Ares product page](https://repfitness.com/products/ares-2-0-builder) distinguishes included attachments by rack series; [REP's training article](https://repfitness.com/blogs/training/12-week-functional-trainer-program-ares-2-0) describes a different bundle. Keep included handles/connectors as expected but unconfirmed until checked against this purchase. A current product page cannot establish the contents of an earlier shipment.

## Minimum data model

Use the definitions in [the glossary](../GLOSSARY.md).

| Record | Essential fields |
| --- | --- |
| Equipment model | Stable ID, manufacturer/version/options, capabilities, constraints, specification sources |
| Equipment item | Stable owned-item ID, model reference, quantity or individual identity, actual options, presence/installation evidence, optional scene-item reference |
| Capability | Resistance or support kind, allowed configurations, quantitative limits with units, attachment interface, underlying shared resources, evidence |
| Exercise variant | Stable ID, name and aliases, family, movement patterns, primary/secondary muscles, laterality, body position, grip, instruction sources, review status |
| Setup recipe | Required roles and quantities, allowed alternatives, compatible connections, configuration constraints, setup/clearance checks |
| Match result | Variant and recipe IDs, assigned item IDs, unmet requirements, unknown facts, needed adjustments, load status, evidence/version references |
| Initial user profile | Optional standing height, stored in millimetres and entered/displayed in the user's preferred units; the only initial personal input |

Record evidence per fact: value, units, source, source date/version, verification method, and status (`known`, `unknown`, or `conflicted`). For example, the order establishes two dumbbell bases and four add-ons; REP's conversion table establishes the resulting 50-lb capacity per dumbbell. Store manufacturer specifications, owner confirmations, and model-derived estimates as different evidence types. Do not collapse them into a single confidence percentage.

Separate an exercise's family from its variants. Dumbbell, barbell, and cable chest presses need different recipes. Rope and straight-bar pushdowns can be separate variants within one family. Routine substitutions can connect related variants later without pretending their mechanics or load numbers are interchangeable.

Use `allOf` for requirements that must coexist and `anyOf` for explicitly reviewed alternative recipes. Every match must assign actual resources: a two-dumbbell requirement cannot use the same dumbbell twice. Cable outlets drawing on the same stack cannot be counted as independent resistance sources. Sequential exercises may reuse equipment; simultaneous stations must respect allocation conflicts.

Describe the capability independently of the product category: free-weight resistance, cable resistance, body support, bar support/catch, or a bodyweight anchor. A requirement can additionally constrain the implement to a dumbbell or the support surface to a bench. This prevents an overgeneralized “provides resistance” match from substituting a kettlebell into a dumbbell-specific variant.

## A worked example

[ACE's incline chest press](https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/) specifies two dumbbells, an incline bench, and supported feet. Its illustrated version uses a 45–60 degree incline. The following is an illustrative recipe for that version, not a universal angle definition for every incline press:

```json
{
  "id": "incline-dumbbell-chest-press",
  "family": "chest-press",
  "reviewStatus": "draft",
  "source": "https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/",
  "recipes": [{
    "id": "bench-with-feet-on-floor",
    "allOf": [
      {
        "role": "handLoads",
        "capability": "free-weight-resistance",
        "implement": "dumbbell",
        "quantity": 2,
        "distinctItems": true
      },
      {
        "role": "bodySupport",
        "capability": "body-support",
        "surface": "bench",
        "quantity": 1,
        "backrestDegrees": { "min": 45, "max": 60 }
      }
    ],
    "setupChecks": [
      "bench-stable-and-adjustment-engaged",
      "feet-supported-on-floor",
      "working-clearance",
      "entry-exit-and-assistance-needs-reviewed"
    ]
  }]
}
```

The proposed matcher binds the hand loads to the two QuickDraws and the support to the AB-5200. Its supported angles in this recipe are 45, 52.5, and 60 degrees. A saved setup may choose 45 degrees. The existing scene's 8-degree seat setting is a preset choice, not a requirement established by this exercise source. A version requiring a foot riser would need a separate reviewed recipe and an available riser.

This produces a precise result: the owned bench and two 50-lb QuickDraws supply the required equipment. The setup chooses a supported angle and the requested load is checked against available weight settings. Exercise discovery does not require repeated confirmation of items already established by the purchase records.

## Matching and uncertainty

Evaluate a recipe as a constrained assignment of available resources. All requirements must hold together, including valid combinations of settings. Each requirement returns true, false, or unknown. An exercise is supported when at least one complete recipe is true; unsupported when every recipe has a known failure; otherwise it needs confirmation.

Keep four results distinct:

1. **Equipment feasibility:** Can these items provide the required movement setup?
2. **Setup readiness:** Are the particular arrangement, installation, fit, and working space confirmed?
3. **Load support:** Can this setup supply a requested resistance, with the stated units and load convention?
4. **Personal suitability, deferred:** Is this variant appropriate for the person and training objective? The initial catalog does not evaluate this; its only personal input is height for setup guidance.

“Not recorded” is unknown, not proof of absence. An unrecorded dip attachment should show “Requires a dip station; none recorded.” A confirmed absence can make that recipe unsupported. Missing overhead clearance affects recipes that need it; it should not block a seated curl.

Normalize units but retain their meaning: kilograms versus pounds, per hand versus combined, stack selection versus nominal handle resistance, external load versus total supported mass. For Ares, record the actual routing and connected stacks before calculating a nominal output; pulley labels are not measured force. For the barbell, calculate achievable balanced loads from actual plate counts, not just their total mass.

The result should be explainable: “Needs one rope attachment and an outlet at approximately eye height; rope is recorded; installation and user-relative outlet height need confirmation.” [NASM's face-pull setup](https://www.nasm.org/resource-center/exercise-library/face-pull) supplies that attachment/height relationship. A fixed trolley-pin height is not a universal eye-height setting. The corrected high-cable preset uses the highest available modeled station and is not a face-pull prescription.

## First catalog candidates

These are proposed mappings to review, not a certified exercise list. Their requirements are abbreviated here; full recipes also need the relevant installation, connection, clearance, and use checks.

| Variant | Main equipment recipe | What the current record leaves open |
| --- | --- | --- |
| Incline dumbbell chest press | Two dumbbells + incline bench | Chosen loads, body support, setup |
| Flat dumbbell chest press | Two dumbbells + flat bench | Actual loads and setup |
| Standing dumbbell curl | One or two dumbbells, according to variant | Actual loads and execution variant |
| Dumbbell Romanian deadlift | Two dumbbells + standing workspace | Actual loads and usable space |
| Barbell bench press | Bar + loadable plates + flat bench + compatible rack supports/catches + collars required by the selected recipe | Mounting positions, collars, rack/bench fit |
| Barbell back squat | Bar + loadable plates + compatible rack supports/catches + collars required by the selected recipe | Installed supports/catches, collars, working clearance |
| Rope triceps pushdown | Cable outlet + rope | Connection, installation, relative outlet height, load |
| Rope face pull | Cable outlet + rope | Eye-relative height, travel, load |
| Cable curl with curl bar | Low cable outlet + curl-bar attachment | Connection, travel, load |
| Two-arm cable fly | Two independently resisted cable paths + two appropriate handles | Included handle inventory, working geometry, load |
| Seated lat pulldown | Ares pulldown route + appropriate bar/connectors + seat + suitable thigh restraint | Bundle connections, roller mounting, body fit |
| Pull-up | Installed pull-up bar + usable hanging/overhead space | Installation and clearance; personal capacity remains separate |

Instruction references for this review include [ACE's incline press](https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/), [NASM's barbell bench press](https://www.nasm.org/resource-center/exercise-library/barbell-bench-press), [NASM's exercise index](https://www.nasm.org/workout-exercise-guidance), and [REP's Ares exercise examples](https://repfitness.com/blogs/training/12-week-functional-trainer-program-ares-2-0). The index and manufacturer examples identify candidates; they do not validate every proposed recipe above. Link to instruction pages and write original structured requirements rather than copying their text or media.

Do not infer a Smith machine from having a rack, a landmine pivot from a landmine-compatible handle, resistance bands from band pegs, or a leg-curl machine from rollers and a cuff. A cable leg curl may be a distinct supported variant once its own setup is documented. Storage horns add no exercise capability by default.

## Building a trustworthy catalog

1. **Normalize the owned inventory.** Accessory IDs, individual quantities, SKUs and capacities are now reconciled. Extend those records into capabilities, including items with no geometry. Complete exercise-specific connection details, load settings and collar requirements as each recipe needs them. Record room constraints only as needed by candidate recipes.
2. **Define a small capability vocabulary.** Start with free-weight resistance, cable resistance, body support, bar support/catch, and bodyweight anchors. Add implement, attachment, and space constraints to the recipes. Add capabilities when a reviewed exercise requires them.
3. **Curate a pilot of roughly 20–30 variants.** Cover pushes, pulls, knee-dominant work, hinges, core, and common accessory movements using this inventory. Track sources, aliases, exact variants, and required roles. The number is a proposed review scope, not a verified available-exercise count.
4. **Implement deterministic matching.** Use pure TypeScript over versioned local data. Let AI draft candidate records and identify gaps; promote only reviewed requirements into the catalog used by routine generation.
5. **Review actual setups.** Show the matched item list and unresolved checks. Record owner confirmations of presence and layout; keep qualified review of exercise technique or unusual adaptations distinct from owner setup confirmation. Fix omissions before expanding coverage.
6. **Connect reviewed matches to the room editor.** Add optional exercise/recipe references to saved setups through a versioned migration. Retain freeform layouts. Keep matching separate from rendering: the existing Ares scene uses one trolley setting for both sides, so asymmetric real configurations need text representation until the renderer supports them.

Commercial and open exercise sources can reduce naming, instruction, and media work. They cannot establish which accessories are actually in this gym. [The source comparison](exercise-data-sources.md) evaluates their schemas and reuse terms. Keep original source IDs and versions in import records and local reviewed requirements in a separate layer, so upstream updates cannot silently overwrite local decisions.

Useful matcher acceptance cases: one dumbbell does not satisfy a two-dumbbell press; a flat-only bench fails an incline recipe; an adjustable bench currently flat still matches after an adjustment; a cuff never substitutes for a hand grip; one stack cannot count as two independent sources; a missing handle produces a reason; an unknown load stays unknown; unmodeled but confirmed equipment can match; a known unsupported target weight fails only that prescription; conflicting configurations of one bench cannot satisfy simultaneous roles.

## Height for initial setup guidance

Standing height is the only initial user-level measurement. It informs suggested vertical settings; exercise discovery remains usable without it. Keep any manually adjusted equipment settings in the exercise setup, rather than requesting additional body measurements or building a broader personal profile.

Exercise recipes should describe vertical targets relative to a body landmark or the equipment: for example, the standing face-pull recipe targets approximately eye height, while a low-cable recipe may specify an equipment position independent of height. Record posture explicitly; a standing estimate must not be reused for a seated or kneeling setup.

For an initial cable-height suggestion:

1. Read the recipe's target landmark and posture. Use a sourced height-based estimation method where one is supported; retain the method/version and label the result **estimated**. No body-proportion coefficients have been selected or validated yet.
2. Translate the estimated cable-outlet height into a valid trolley locking position using the equipment's actual outlet-to-mount offset and available stations. The existing [station helpers](../rack-generator/cable-stations.ts) can enumerate modeled positions; physical hole numbering and outlet offsets still need verification.
3. Suggest a nearby permitted position only when it satisfies the recipe's allowed range. If the target is out of reach or the estimate lacks support, show the body-relative instruction and leave the numeric recommendation unresolved instead of silently clamping it.
4. Let the user adjust and save the setting for that exercise, equipment, and posture. A confirmed setup setting takes precedence over an estimate; changes to the relevant equipment or recipe require rechecking it.

The initial output can therefore say “Suggested cable position, estimated from your height; adjust to eye level” and later remember the chosen position. Numeric advice remains a starting point, not a confirmed fit. Bench angles come from the exercise recipe. Bar catches, J-cups, and thigh restraints require their own fit checks before their settings count as confirmed; the first height-based recommendations should focus on cable trolley positions.

Height must not imply body mass, strength, mobility, health restrictions, or preferred exercises. The initial catalog makes no suitability claims based on those traits.

## Personal suitability and routine generation later

Add descriptive demand fields while cataloging: movement pattern, muscles, unilateral/bilateral execution, support, grip, overhead position, balance demands, floor transfers, and skill requirements. Keep sourced facts separate from editorial ratings; avoid unsupported precision such as universal joint-angle thresholds or automatic muscle-volume percentages.

Broader personal information and exercise-suitability recommendations are outside the initial scope. They can be designed as a separate milestone if requested. Height-based setup guidance belongs to physical fit, not to selecting exercises on the person's behalf.

A routine generator can then choose among reviewed, feasible variants, validate available loads, and account for progression, recovery, and equipment changes. This catalog supplies the reliable exercise pool. Sets, repetitions, progression, and recovery still need their own programming model.
