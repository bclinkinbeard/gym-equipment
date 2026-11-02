# Exercise requirement review

Reviewed **2026-11-01** against live primary instruction pages. This ledger defines **44 exercise variants**: a 32-variant core and 12 reviewed variants across additional equipment families. Exercise requirements are independent of ownership. Separate binding notes compare those requirements with the verified gym. This is the evidence input to the catalog, not a workout or a technique certification. All setup prose below is original; no source media or instruction library was imported.

## Review boundary

Every entry has `reviewStatus: reviewed-requirements`, `reviewedAt: 2026-11-01`, and `accessedAt: 2026-11-01`. This means the named variant, quantities, support, attachment, posture, and stated configuration were checked against the linked source contents. Each entry inherits publication/version dates from the source registry below. `Not stated` is an unknown publication date, not the access date.

The [independent source and capability review](../.scratch/exercise-catalog/source-review.md) passed all 44 variants on 2026-11-01 and contains a per-variant evidence matrix. It also records the separate implementation-contract review; passing source review does not claim that a matcher has been implemented or executed.

**Source requirements** describe the exercise in the instruction source. **Local binding** assigns those requirements to purchased items or deliberately restricts the recipe. Manufacturer-supported equipment bindings and local restrictions are not attributed to ACE or NASM. Movement tags are local classifications of the described actions. Muscle tags are limited to muscles explicitly identified by the instruction source; broad source body regions stay body regions. Empty muscle fields are acceptable and must not be filled from sidebar links listing unrelated muscles.

When turning this evidence into data, store generic exercise identities, requirement roles and arrangement constraints in the catalog. Store local product IDs, availability, Ares connection recipes, selected configurations and match results in the separate inventory/binding layer. The binding prose here is an audit cross-reference, not an instruction to embed ownership in exercise records. The two previously Ares-prefixed draft IDs are now `seated-lat-pulldown-wide-overhand` and `seated-low-cable-row-two-handles`; no persisted/runtime catalog used the draft IDs.

The [purchase evidence](purchase-evidence.md), [model audit](home-gym-model-audit.md), and `INVENTORY` in [config.ts](../src/home-gym/config.ts) establish the owned products. Missing geometry never disqualifies an item. In this ledger:

- **DB × 2** means two distinct QuickDraws; **DB × 1** means either one, reused for the other side when the exercise is sequential.
- **Bench** means the purchased AB-5200 2.0, including its adjustable rear post. Backrest settings within 45–60° are 45°, 52.5°, and 60°. A present flat pose does not remove incline capability. No fixed seat angle is implied by an instruction that does not specify one.
- **One cable path** consumes one Ares stack, its selected outlet, and the compatible connector. Two independently loaded paths consume both stacks. Dedicated row/pulldown outlets and front trolleys share these stack resources; they are not additional independent machines.
- **Ares common bundle** is a manufacturer-derived ownership inference from the purchased generation and the common minimum in V10 and Rev K: two D-handles, one dual-output adapter, one lat bar, seven carabiners, and four retaining dowels. It does not assert the later Atlas attachment or extra handles/adapters. The [equipment capability review](exercise-equipment-capabilities.md) supplies the hardware proof and exact route connection counts.
- **Floor workspace** is an environmental requirement, not a purchased mat. No mat is mandatory in the selected floor-source versions. For stability-ball curls, S50 explicitly supplies a floor-supported version; S40's mat-supported description is retained as a source distinction. Actual clear usable floor, overhead space, cable travel, machine installation, and body support remain setup-readiness checks.
- **Barbell requirements and requested loading are separate.** The selected sources establish a barbell and the support specified below; they do not establish a blanket collar requirement. Added plates, their balanced allocation, starting geometry, sleeve clearance, and any applicable retention instructions belong to the requested load/setup review. Collars are **unrecorded**, not confirmed absent; do not invent ownership or a universal gate from the exercise name. J-cups and safeties are known owned, with mounting/fit still a readiness check. No maximum lift, starting weight, repetitions, sets, or personal capacity is prescribed.

General readiness checks apply only where relevant: equipment assembled/secured and adjustment engaged; intended grip and connector fully engaged; collision-free working space; entry, exit, and any source-discussed assistance arrangement reviewed; requested load checked independently. Height may support future setup guidance, but it does not establish foot contact, overhead reach, roller fit, cable outlet height, J-cup height, or catch height. No body-proportion estimate is introduced here.

## Presses and shoulder work

### `flat-dumbbell-chest-press` — Flat dumbbell chest press

- **Source requirements:** [S01] specifies two dumbbells, a flat bench, supine support, pronated hand grips, and supported feet; a foot platform is an alternative in the source.
- **Local binding:** DB × 2 + bench at 0°. This recipe uses feet on the floor; a riser would need a separately reviewed and inventoried recipe. Keep entry/exit and the source's spotter discussion in readiness.
- **Setup text:** Set the bench flat and arrange both dumbbells beside it; confirm supported feet and space to bring each weight into position.
- **Tags:** `horizontal-push`; bilateral; supine; regions chest/arms/shoulders; muscles pectorals, triceps, as discussed in S01.

### `incline-dumbbell-chest-press` — Incline dumbbell chest press, 45–60°

- **Source requirements:** [S02] specifies two dumbbells, an incline bench at 45–60°, supine body contact, pronated grips, and feet on floor or platform.
- **Local binding:** DB × 2 + bench at 45°, 52.5°, or 60°. Floor-foot-support recipe only. Seat position is an adjustable setup choice, not a source-derived 8° requirement. Retain entry/exit and assistance review.
- **Setup text:** Lock the backrest at a supported angle from 45° to 60°, place both dumbbells within reach, and confirm contact with the bench and floor.
- **Tags:** `inclined-push`; bilateral; supine-inclined; regions chest/shoulders; muscles pectorals, triceps.

### `seated-dumbbell-overhead-press` — Seated dumbbell overhead press with back support

- **Source requirements:** [S03] describes a dumbbell in each hand, a seated backrest, head/shoulder/buttock support, pronated grips, feet on floor, and overhead pressing space. It gives no numeric backrest angle.
- **Local binding:** DB × 2 + bench in an upright supported seated configuration. The bench's 85° setting is a possible local configuration, not an exercise-source mandate. Do not invent a 90° capability. Check overhead travel and source-discussed spotting/entry.
- **Setup text:** Position the bench for supported upright sitting, keep both feet supported, and clear the space above and beside the dumbbells.
- **Tags:** `vertical-push`; bilateral; seated; regions arms/shoulders; detailed target muscles not assigned by this source.

### `standing-dumbbell-lateral-raise` — Standing bilateral dumbbell lateral raise

- **Source requirements:** [S04] uses two dumbbells, initially neutral grips at the thighs, standing support, and lateral arm clearance to shoulder level.
- **Local binding:** DB × 2 + floor workspace. No bench, rack, or overhead cable is needed; the source's optional split stance does not change equipment requirements.
- **Setup text:** Stand with one dumbbell in each hand and clear an arm-length area on both sides.
- **Tags:** `shoulder-abduction`; bilateral; standing; region shoulders; detailed target muscles unassigned.

### `incline-dumbbell-reverse-fly` — Chest-supported incline dumbbell reverse fly, 45–60°

- **Source requirements:** [S05] specifies two dumbbells, a 45–60° inclined backrest, torso facing and supported by the pad, feet on floor, and initially neutral grips.
- **Local binding:** DB × 2 + bench at 45°, 52.5°, or 60°. This is not a standing bent-over fly. Check chest support, foot contact, and clearance around the bench.
- **Setup text:** Face the inclined backrest with the torso supported and arrange both dumbbells so the arms can move outward without hitting the bench or rack.
- **Tags:** `horizontal-pull`, `shoulder-horizontal-abduction`; bilateral; chest-supported; regions back/shoulders; detailed target muscles unassigned.

## Dumbbell arms, pulls, and lower body

### `standing-dumbbell-biceps-curl` — Standing bilateral supinated dumbbell curl

- **Source requirements:** The Biceps Curl section of [S06] describes dumbbells at the sides, forward-facing palms, standing posture, and both elbows bending toward the shoulders.
- **Local binding:** DB × 2 + standing workspace. The lunge progression in the same source is not included.
- **Setup text:** Stand with a dumbbell beside each thigh and room to curl both forearms while keeping the upper arms beside the torso.
- **Tags:** `elbow-flexion`; bilateral; standing; region arms; muscles biceps.

### `single-arm-dumbbell-hammer-curl` — Standing single-arm dumbbell hammer curl

- **Source requirements:** The Hammer Curl section of [S07] uses one dumbbell and an inward-facing palm, completes one side, then switches sides.
- **Local binding:** DB × 1 + standing workspace. Do not require two dumbbells or describe this record as simultaneous or alternating bilateral curls.
- **Setup text:** Hold one dumbbell beside the body with the palm facing inward; use that same dumbbell when changing sides.
- **Tags:** `elbow-flexion`; unilateral-sequential; standing; region arms; muscles biceps (source article's target; no head-specific ranking).

### `bench-supported-single-arm-dumbbell-row` — Single-arm dumbbell row with hand and knee on bench

- **Source requirements:** [S08] requires one dumbbell plus a bench supporting the opposite hand and knee, with the other foot supporting the body on the floor.
- **Local binding:** DB × 1 + flat bench. Hand/knee support and bench stability are readiness checks; this is not an unsupported standing row.
- **Setup text:** Set the bench flat, support one hand and the same-side knee on it, and leave room for the opposite dumbbell to travel beside the torso.
- **Tags:** `horizontal-pull`; unilateral-sequential; bench-supported hinge; region back; detailed target muscles unassigned.

### `standing-single-arm-dumbbell-triceps-kickback` — Standing single-arm dumbbell kickback with thigh support

- **Source requirements:** [S09] specifies one dumbbell, split stance, the other hand resting on its own thigh or knee, and a forward-leaning torso. It does not require a bench.
- **Local binding:** DB × 1 + standing workspace. Preserve the thigh-supported variant rather than silently replacing it with the familiar bench-supported version.
- **Setup text:** Take a split stance with one dumbbell and place the free hand on the forward thigh or knee for the source's support position.
- **Tags:** `elbow-extension`; unilateral-sequential; standing-hinged; region arms; muscles triceps.

### `dumbbell-romanian-deadlift` — Bilateral dumbbell Romanian deadlift

- **Source requirements:** [S10] uses a dumbbell in each hand, a standing start, initially neutral grips, slightly bent knees, and a hip hinge. It is not a lift beginning with the weights on the floor.
- **Local binding:** DB × 2 + floor workspace with room beside the legs. No plate diameter, rack, or bench requirement.
- **Setup text:** Stand with one dumbbell in each hand and clear the path beside the legs for the hinge and return.
- **Tags:** `hinge`; bilateral; standing; primary hamstrings/glutes; secondary erector spinae/adductors/trapezius.

### `dumbbell-front-squat` — Two-dumbbell front squat

- **Source requirements:** [S11] specifies a dumbbell in each hand at shoulder height with palms inward. This is distinct from holding one dumbbell vertically in a goblet grip.
- **Local binding:** DB × 2 + squat workspace. Check a clear and workable transition to the shoulder-held start position. No rack requirement.
- **Setup text:** Arrange two dumbbells for the shoulder-held start and leave room for the squat and a controlled return of the weights.
- **Tags:** `squat`; bilateral; standing; primary quadriceps/glutes/core; secondary upper back/anterior deltoids/hamstrings/adductors/calves.

### `dumbbell-reverse-lunge` — Reverse lunge holding two dumbbells

- **Source requirements:** The Reverse Lunge section of [S12] describes stepping backward and returning to standing; it explicitly adds one dumbbell in each hand as a loaded variation.
- **Local binding:** DB × 2 + clear rearward stepping space. The source's medical context and exercise prescription are not adopted as personal advice.
- **Setup text:** Hold a dumbbell at each side and clear the floor behind both feet for the backward step and return.
- **Tags:** `lunge`; unilateral-sequential; standing; region hips/legs; muscles glutes, explicitly discussed in the source's movement description.

## Bodyweight and core

### `bodyweight-prisoner-squat` — Bodyweight squat with hands behind head

- **Source requirements:** [S13] specifies an unloaded standing squat with hands behind the head; no implement or bench.
- **Local binding:** Floor workspace. Preserve the hand position in the variant identity.
- **Setup text:** Clear space for an unloaded squat with the elbows out and hands behind the head.
- **Tags:** `squat`; bilateral; standing; primary quadriceps/glutes; secondary hip stabilizers/core/hamstrings/adductors.

### `floor-push-up` — Floor push-up from hands and feet

- **Source requirements:** [S14] uses hands and feet on the floor with the torso held in line. No band, handles, dumbbells, or bench is required.
- **Local binding:** Floor workspace long enough for the whole body. This is not the kneeling, elevated, or weighted variant.
- **Setup text:** Clear a body-length floor area and place the hands and feet for the source's full-body push-up position.
- **Tags:** `horizontal-push`; bilateral; prone; primary pectoralis major/triceps; secondary anterior deltoid/pectoralis minor/serratus anterior/core.

### `forearm-plank` — Forearm plank

- **Source requirements:** [S15] specifies forearms on the ground, elbows beneath shoulders, and feet on the ground. It does not specify a mat.
- **Local binding:** Floor workspace. Hold time is a prescription, not an equipment requirement.
- **Setup text:** Clear a body-length floor area for forearm and foot support.
- **Tags:** `anti-extension`; bilateral; prone-isometric; primary rectus abdominis/transverse abdominis; secondary obliques/erector spinae/serratus anterior/shoulder stabilizers.

### `forearm-side-plank` — Forearm side plank with feet supported

- **Source requirements:** [S16] describes side-lying forearm support and stacked or staggered feet. The bottom knee is not the support in this version.
- **Local binding:** Floor workspace; stacked/staggered feet are permitted execution options without extra equipment.
- **Setup text:** Clear a body-length strip of floor for one forearm and both feet, with room to change sides.
- **Tags:** `anti-lateral-flexion`; unilateral-sequential; side-lying-isometric; primary external obliques/quadratus lumborum; secondary rectus abdominis/transverse abdominis/lateral hip stabilizers.

### `bird-dog` — Opposite-arm/opposite-leg bird dog

- **Source requirements:** [S17] starts on hands and knees and extends the opposite arm and leg. No external resistance or raised support is specified.
- **Local binding:** Floor workspace with forward arm and rearward leg clearance.
- **Setup text:** Clear enough floor for hands-and-knees support and full opposite-limb reach without contacting equipment.
- **Tags:** `anti-rotation`; alternating-opposite-limbs; quadruped; primary rectus abdominis/transverse abdominis/erector spinae; secondary obliques/glutes/shoulder stabilizers.

### `floor-glute-bridge` — Unloaded bilateral floor bridge

- **Source requirements:** [S18] describes supine floor support, bent knees, both feet flat, and arms at the sides. No band, dumbbell, or bench is specified.
- **Local binding:** Floor workspace. Do not conflate with the banded or bench-supported versions in other sources.
- **Setup text:** Clear a supine floor area with room for both planted feet and the hips to lift.
- **Tags:** `hip-extension`; bilateral; supine; primary glutes/erector spinae; secondary hamstrings/core/adductors.

### `unassisted-pull-up` — Unassisted pull-up

- **Source requirements:** [S19] requires a pull-up bar, free hanging space, arm extension, and room for the chin to clear the bar. No assistance band or added weight is specified.
- **Local binding:** Purchased 1.25-inch PR-5000 pull-up bar, installed compatibly. Hanging clearance, reach/access, overhead clearance, and rack installation are readiness checks. A modeled ceiling does not verify these; physical ability is not evaluated.
- **Setup text:** Use the installed pull-up bar after checking access, free hanging space, and clearance above the bar.
- **Tags:** `vertical-pull`; bilateral; hanging; primary latissimus dorsi/rhomboids; secondary biceps/middle trapezius/posterior deltoid/core. The selected instruction text does not fix hand orientation.

## Barbell work

### `flat-barbell-bench-press` — Barbell flat bench press in rack

- **Source requirements:** [S20] specifies flat bench, barbell, floor-supported feet, and lifting the bar from a rack. [S21] supplies explicit muscle targets; its current instruction text does not itself enumerate collars.
- **Local binding:** Colorado bar + flat AB-5200 + one complete matching J-cup pair + rack. The local rack arrangement additionally assigns the owned flip-down safety pair; S20 does not enumerate catches. Added plates are load-dependent, and collar ownership is unrecorded. Neither fact changes whether the source's base implement/support roles can be bound. Confirm unrack/catch positions, bench fit, assistance arrangement, and any selected loaded-bar configuration separately.
- **Setup text:** Align the flat bench inside the rack and configure the matching supports and catches; review any selected plate loading as a separate setup step.
- **Tags:** `horizontal-push`; bilateral; supine; primary pectoralis major/triceps; secondary anterior deltoid/pectoralis minor/serratus anterior/core.

### `barbell-back-squat` — Barbell back squat from rack

- **Source requirements:** [S22] describes a barbell racked just below shoulder height, upper-back placement, and stepping back to squat.
- **Local binding:** Colorado bar + one matching J-cup pair + rack. The local rack arrangement additionally assigns the owned flip-down safety pair; catches are not enumerated by S22. Review added plates and their retention with the requested loading rather than making unrecorded collars a blanket exercise gate. Mounting positions and squat clearance need setup confirmation; no shoulder pad is required by this recipe.
- **Setup text:** Set the matching J-cups and catches for the squat and clear the unrack area; review any selected plate loading separately.
- **Tags:** `squat`; bilateral; standing; regions hips/thighs; detailed target muscles unassigned by S22.

### `barbell-floor-deadlift` — Conventional barbell deadlift from the floor

- **Source requirements:** [S23] begins with a barbell at the midfoot on the floor and allows a double-overhand grip. It describes lifting from and returning to the floor.
- **Local binding:** Colorado bar + floor workspace; use the owned compatible plate pairs when the selected loading calls for them. S23 does not prescribe a universal plate diameter, plate count, collar requirement, or starting load. Plate geometry/start height, floor use, and applicable retention instructions must be checked for the chosen configuration; collar ownership remains unrecorded. Binding a bar does not certify any requested floor-start geometry. No rack, catches, bench, or straps are mandatory.
- **Setup text:** Clear the floor around the bar and verify the intended starting height and any selected plate configuration before using the floor-start arrangement.
- **Tags:** `hinge`; bilateral; floor-start; primary glutes/quadriceps/hamstrings; secondary erector spinae/trapezius/lats/grip.

## Cable work

### `rope-triceps-pushdown` — Standing two-hand rope triceps pushdown

- **Source requirements:** [S24] specifies one rope attached at the highest cable position, held with both hands while standing. [S25] supplies an above-head cable target and explicit triceps target.
- **Local binding:** One Ares front trolley path + owned rope + compatible carabiner. Use a high outlet suitable for the source's start position; a modeled pin elevation alone does not prove outlet/hand fit.
- **Setup text:** Connect the rope to a high cable outlet, lock the trolley, and confirm space to stand and lower both rope ends.
- **Tags:** `elbow-extension`; bilateral; standing; muscles triceps.

### `pressdown-bar-triceps-pushdown` — Standing two-hand triceps pushdown with pressdown bar

- **Source requirements:** [S25] describes the high-cable handle version. [S26] explicitly identifies the chrome Tricep Pressdown Bar as an attachment alternative, and [S27] confirms its intended pushdown use.
- **Local binding:** One Ares front trolley path + purchased `FTA-5080` pressdown bar + compatible carabiner. Preserve this grip/implement identity separately from rope and straight-bar variants.
- **Setup text:** Attach the pressdown bar to a high outlet and clear room to hold the bar with both hands and move it toward the thighs.
- **Tags:** `elbow-extension`; bilateral; standing; muscles triceps.

### `straight-bar-triceps-pushdown` — Standing straight-bar triceps pushdown

- **Source requirements:** [S25] describes a high-cable handle pushdown; [S28] explicitly identifies straight bars for triceps pushdowns. It does not establish the ownership of a particular bar length.
- **Local binding:** One Ares front trolley path + purchased 25-inch `FTA-5042` straight bar + compatible carabiner. Bar length/SKU comes from purchase evidence, not the exercise source. Do not substitute the curl bar or angled pressdown bar within this exact variant.
- **Setup text:** Clip the owned straight bar to a high outlet and check a usable two-hand grip and clear downward path.
- **Tags:** `elbow-extension`; bilateral; standing; muscles triceps.

### `rope-face-pull` — Standing rope face pull at approximately eye height

- **Source requirements:** [S29] explicitly calls for one rope, two-hand grip, and a cable outlet approximately at eye height while standing.
- **Local binding:** One adjustable Ares front trolley path + rope + compatible carabiner. Eye-relative target must be retained; neither highest trolley station nor a fixed pin number is a substitute. Height alone does not confirm the numeric setting.
- **Setup text:** Position the rope outlet approximately at standing eye level and step into a stance with room for the rope to reach the face.
- **Tags:** `horizontal-pull`; bilateral; standing; primary posterior deltoid/rhomboids; secondary middle trapezius/infraspinatus/biceps.

### `standing-cable-curl-multi-grip-bar` — Standing low-cable curl with Multi-Grip Curl Bar

- **Source requirements:** The Cable Bicep Curl section of [S30] expressly specifies a Multi-Grip Curl Bar connected to a low pulley and a standing two-hand curl.
- **Local binding:** One Ares front trolley path at a low setting + purchased `FTA-5010` curl bar + compatible carabiner. [S31] confirms the bar's intended cable-curl use and notes it is not supplied with its own carabiner.
- **Setup text:** Connect the curl bar to a low outlet and leave space in front of the machine for a standing two-hand curl.
- **Tags:** `elbow-flexion`; bilateral; standing; muscles biceps. Do not copy the source's ambiguous “elbows locked” wording into technique instructions.

### `standing-cable-hip-extension-ankle-cuff` — Supported standing cable kickback with ankle cuff

- **Source requirements:** The Cable Kickbacks section of [S32] specifies one ankle cuff/strap on a low pulley, facing the machine, holding it for support, and extending one leg backward.
- **Local binding:** One Ares front trolley path at a low setting + purchased cuff + compatible carabiner + stable rack hand support. One cuff suffices for sequential sides. Check the cuff fit, cable path, and rearward leg clearance.
- **Setup text:** Fasten the cuff to one ankle, connect it to a low outlet, and face the rack with a clear rearward leg path and hand support.
- **Tags:** `hip-extension`; unilateral-sequential; standing-supported; muscles glutes.

### `standing-dual-cable-chest-fly` — Standing two-handle cable chest fly

- **Source requirements:** [S33] specifies two cable pulleys slightly above shoulder height, one handle in each hand, a forward step, and arms moving from the sides to meet in front.
- **Local binding:** Both independent Ares front trolley paths/stacks + two distinct common-bundle D-handles + two compatible carabiners. The adjustable outlets are known equipment capabilities; actual shoulder-relative height, travel, and working geometry remain readiness checks. A single stack or one handle cannot satisfy this recipe.
- **Setup text:** Set both outlets slightly above the shoulders, attach a separate handle to each, and clear the forward working area for both arms.
- **Tags:** `shoulder-horizontal-adduction`; bilateral; standing; region chest; detailed target muscles unassigned by S33.

### `seated-lat-pulldown-wide-overhand` — Seated cable lat pulldown with lat bar and thigh restraint

- **Source requirements:** [S34] specifies a seat or bench, floor-supported feet, a reachable lat bar connected overhead, and a wide overhand grip; it explains thigh-pad fit when rollers are present. This variant selects thigh restraint. [S30] documents one manufacturer-specific realization using Ares and a leg roller on each side; two stacks and two individual rollers are binding details, not universal lat-pulldown requirements.
- **Local binding:** Ares dedicated pulldown routes consuming both stacks + one common-bundle dual adapter + one lat bar + two retaining dowels + one carabiner + AB-5200 seat + both purchased `PRA-5712` rollers. Local recipe requires both rollers rather than omitting the source's optional restraint. Mounting/seat/roller fit, bar reach and travel are readiness checks, not missing-equipment claims.
- **Setup text:** Connect the lat bar to the supported overhead cable route and position the seat and thigh restraint with the feet supported.
- **Tags:** `vertical-pull`; bilateral; seated; primary lats; secondary biceps/teres major/rhomboids.

### `seated-low-cable-row-two-handles` — Seated low cable row with two separate handles

- **Source requirements:** [S35] describes a low row from a flat bench or floor with footplate support, slightly bent knees, and upright torso. This variant selects a flat bench and two independent low cable paths with a distinct single-hand handle on each. [S36], printed p. 99, establishes that two-handle arrangement on Ares; its specific carabiners/dowels belong to the equipment binding. S35 alone does not establish the paired-handle variant.
- **Local binding:** Dedicated Ares low-row routes consuming both stacks + two distinct D-handles + two carabiners + two retaining dowels + Ares footplate + flat AB-5200. This pilot chooses the flat-bench recipe. The manual establishes this handle binding; it is not inferred from ACE's different narrow-handle row. Check seated reach, footplate fit, travel, and bilateral load choices.
- **Setup text:** Attach a separate handle to each supported low cable path and place the flat bench so both feet can brace on the footplate.
- **Tags:** `horizontal-pull`; bilateral; seated; source identifies lats/rhomboids/trapezius as back targets and biceps/erector spinae/posterior deltoids as assisting muscles.

### `standing-rope-high-row` — Standing rope high row at shoulder height

- **Source requirements:** [S37] specifies one rope, two hands with palms down, standing facing the machine, and a pulley approximately at shoulder height; the pull ends with the hands in front of the shoulders.
- **Local binding:** One Ares front trolley path + rope + compatible carabiner. Preserve the shoulder-height target and row endpoint; this is a separate variant from the eye-height face pull.
- **Setup text:** Attach the rope at about shoulder level and clear enough space to stand facing it and pull both hands toward the shoulders.
- **Tags:** `horizontal-pull`; bilateral; standing; region back; detailed target muscles unassigned.

## Additional equipment families

These twelve variants have reviewed requirements and are part of the same catalog. They are not unreviewed candidates or declarations that the user lacks the equipment. A required capability missing from the recorded inventory yields **not supported by recorded inventory**, naming the unmet role. This is the ordinary filter result; it does not assert that the user has no other possessions. Reserve a specification uncertainty for a potentially relevant recorded item whose required capability is unresolved. Each entry retains the same review/access dates as the core.

### `kettlebell-floor-deadlift` — Two-hand single-kettlebell deadlift from floor

- **Source requirements:** [S38] specifies one kettlebell on the floor between the feet, held by both hands, and a bilateral standing lift and floor return.
- **Local binding:** No kettlebell is recorded. A dumbbell or Olympic bar cannot satisfy the named implement merely because it supplies resistance. The floor-start geometry depends on the selected kettlebell and setup.
- **Setup text:** Place one kettlebell on a clear floor area between the intended foot positions, with room to reach its handle using both hands.
- **Tags:** `hinge`; bilateral; floor-start; primary glutes/hamstrings/erector spinae; secondary adductors/trapezius/lats.

### `standing-resistance-band-biceps-curl` — Standing bilateral band curl, center under one foot

- **Source requirements:** [S39] requires one resistance band with two hand handles, its center secured under one foot, and palms facing upward. No external anchor is specified.
- **Local binding:** A suitable band-and-handle system is unrecorded. The Ares cables and separate D-handles do not become an elastic band system. A hand handle on each end does not mean two bands.
- **Setup text:** Arrange the band center under one foot and one connected handle in each hand, with space beside the body for both forearms.
- **Tags:** `elbow-flexion`; bilateral; standing; region arms; detailed muscle tags unassigned by this source.

### `stability-ball-hamstring-curl` — Bilateral stability-ball hamstring curl with floor support

- **Source requirements:** [S50] specifies one stability ball, both feet on it, and the back/arms supported on the floor before the hips lift and the ball rolls toward the body. [S40] describes a related base curl on a mat; it is not the reason to require a mat in S50's floor-supported recipe.
- **Local binding:** A stability ball is unrecorded. A bench or rack roller does not satisfy the rolling-ball role. Ball fit and rolling clearance remain readiness checks; neither source supplies a mandatory ball diameter. A mat is not an ownership gate for the selected floor recipe.
- **Setup text:** Position the ball for both feet in a clear floor area, leaving room for supine support and for the ball to roll toward the body.
- **Tags:** `knee-flexion`, `hip-extension`; bilateral; supine; muscles hamstrings/glutes/core, named in S50 and S40.

### `medicine-ball-russian-twist-feet-down` — Seated medicine-ball Russian twist with feet on floor

- **Source requirements:** [S41] permits a weight or medicine ball held in both hands at chest level and feet down or elevated. This variant selects one medicine ball and floor-supported feet; the torso rotates while seated.
- **Local binding:** A medicine ball is unrecorded. Other weight and foot-support variants need separate reviewed recipes; an ordinary dumbbell does not satisfy this medicine-ball identity automatically.
- **Setup text:** Clear a seated floor area for bent knees and planted feet, with space to hold and move one medicine ball in front of the torso.
- **Tags:** `trunk-rotation`; alternating-sides; seated; primary external/internal obliques; secondary rectus abdominis/transverse abdominis/core stabilizers.

### `box-jump-step-down` — Bilateral box jump with step-down return

- **Source requirements:** [S42] specifies a sturdy box, a two-foot landing on its top, and a step-down return. Height is selected for the person's controlled landing; it is not a universal numeric requirement.
- **Local binding:** A platform verified for jump landing is unrecorded. Bench body-support capability does not establish this capability. Require landing area and jump/step-down clearance; standing height alone cannot choose a suitable box height.
- **Setup text:** Position a box intended for jump landings with clear approach, landing and step-down space; review the chosen height separately.
- **Tags:** `jump`; bilateral; standing-to-elevated; primary quadriceps/glutes/gastrocnemius/soleus; secondary hip flexors/core/upper-body stabilizers.

### `machine-leg-press-with-safety-bars` — Bilateral machine leg press with backrest and safety bars

- **Source requirements:** [S43] specifies a leg-press machine with a seat/backrest supporting the head and back, a foot platform, hand supports, and releasable safety bars. It describes a setup around 90° knee flexion.
- **Local binding:** This dedicated machine is unrecorded. The Ares footplate and a movable bench do not establish a guided leg-press mechanism or safety-bar release. A particular resistance/loading system is not specified by the text; validate it for the eventual machine.
- **Setup text:** Adjust the leg-press seat and platform relationship for the source's supported start, with both feet on the platform and the handles and safety controls reachable.
- **Tags:** `leg-press`; bilateral; seated-supported; primary quadriceps/glutes; secondary hamstrings/hip adductors/core stabilizers.

### `suspension-back-row-split-stance` — Suspension back row with split stance and neutral grips

- **Source requirements:** [S44] uses a TRX suspension system with one handle per hand, an anchor point, split stance, and inward-facing palms. The body leans away from the anchor and is pulled toward the handles.
- **Local binding:** A compatible suspension system and its verified mounting arrangement are unrecorded. Cable handles plus an Ares stack are not suspension straps, and ownership of a rack does not establish a compatible suspension anchor. Anchor/strap settings and clearance need the eventual system's instructions.
- **Setup text:** Use a compatibly anchored suspension system, face the anchor with a handle in each hand, and clear space for a split stance and backward lean.
- **Tags:** `horizontal-pull`; bilateral; standing-leaned; regions abs/arms/back; detailed target muscles unassigned for this base row. The source's posterior-deltoid statement belongs to its different high-row variation.

### `band-assisted-pull-up` — Pull-up with band support under feet or knees

- **Source requirements:** [S45] specifies a pull-up bar and a resistance band looped around it, with feet or knees supported by the band during the hanging pull.
- **Local binding:** The recorded rack supplies a pull-up bar; an appropriate assistance band is unrecorded. Neither the cuff nor wrist straps satisfy bodyweight-assistance-band support. Band/bar compatibility, entry/exit, hanging space and overhead clearance remain readiness checks.
- **Setup text:** Configure a suitable assistance band on the pull-up bar and review access to the chosen foot-or-knee support position and the full hanging path.
- **Tags:** `vertical-pull`; bilateral; assisted-hanging; primary lats/rhomboid major and minor; secondary biceps/middle trapezius/posterior deltoid/grip muscles.

### `machine-lying-hamstring-curl` — Bilateral prone machine hamstring curl

- **Source requirements:** [S46] specifies a prone-support leg-curl machine, a resisted moving lever/pad behind the lower legs, and knee alignment with the lever's rotational axis. Available handles support the upper body.
- **Local binding:** A dedicated prone leg-curl machine is unrecorded. A flat bench, cuff and cable do not automatically supply this guided lever/pad arrangement. The owned rack rollers are supports, not a resisted knee-flexion lever.
- **Setup text:** Adjust the machine so the knees align with its pivot and the lower-leg pads contact the intended area, then check prone support and access to its hand supports.
- **Tags:** `knee-flexion`; bilateral; prone-supported; muscles hamstrings, explicitly named in S46. No target ranking or calf assignment is added.

### `machine-chest-press-neutral-grip` — Seated machine chest press with neutral grips

- **Source requirements:** [S47] specifies a chest-press machine with a guided pressing path, backrest, adjustable seat, and two neutral-grip hand interfaces aligned at mid-chest. Feet remain on the floor.
- **Local binding:** This dedicated machine is unrecorded. A bench and free cable handles do not establish its guided mechanism. Machine adjustment and floor-foot support remain readiness checks; the source does not require a particular selectorized or plate-loading system.
- **Setup text:** Adjust the machine seat to align both handles with the chest while the back and feet are supported, and check the guided handle path.
- **Tags:** `horizontal-push`; bilateral; seated-supported; primary pectoralis major/triceps; secondary anterior deltoid/pectoralis minor/serratus anterior.

### `kettlebell-goblet-squat` — Single-kettlebell goblet squat

- **Source requirements:** The Goblet Squat section of [S48] specifies one kettlebell held with both hands at chest height, standing before descending into a squat. It does not require a rack or bench.
- **Local binding:** A kettlebell is unrecorded. This variant does not imply a reviewed two-handed plate/head grip on a QuickDraw. Holding and entry/exit details must fit the actual kettlebell; no kettlebell load is prescribed.
- **Setup text:** Arrange one kettlebell for a two-handed chest-height hold and clear the standing squat area.
- **Tags:** `squat`; bilateral; standing; detailed target muscles unassigned by the selected section. The article's other exercises and prescriptions are not imported.

### `dumbbell-platform-step-up` — Two-dumbbell platform step-up, both feet on top

- **Source requirements:** [S49] specifies a dumbbell in each hand, palms inward, and a raised platform that receives the leading foot followed by the trailing foot. The return steps backward to the floor; sides alternate.
- **Local binding:** The two QuickDraws satisfy the implement roles. A platform verified for loaded standing/stepping is unrecorded. The AB-5200's sitting/lying support rating does not establish this capability; no bench substitution is authorized by this source.
- **Setup text:** Place a standing platform on clear floor with enough top area for both feet and space for the backward step-down, then arrange one dumbbell per hand.
- **Tags:** `step-up`; alternating-sides; standing-to-elevated; regions hips/thighs; detailed target muscles unassigned by S49.

## Primary source registry

All URLs below were opened and their relevant contents read on **2026-11-01**, rather than accepted from search snippets. Dates are publisher-stated where present. ACE and NASM exercise-library pages did not display publication/revision dates in the reviewed text.

| ID | Primary source and reviewed locator | Publication / revision |
| --- | --- | --- |
| S01 | [ACE: Chest Press, dumbbells, ID 19](https://www.acefitness.org/resources/everyone/exercise-library/19/chest-press/), steps 1–5 and target regions | Not stated |
| S02 | [ACE: Incline Chest Press, ID 25](https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/), steps 1–5 | Not stated |
| S03 | [ACE: Seated Overhead Press, ID 45](https://www.acefitness.org/resources/everyone/exercise-library/45/seated-overhead-press/), steps 1–3 | Not stated |
| S04 | [ACE: Lateral Raise, ID 26](https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/), steps 1–4 | Not stated |
| S05 | [ACE: Incline Reverse Fly, ID 34](https://www.acefitness.org/resources/everyone/exercise-library/34/incline-reverse-fly/), steps 1–3 | Not stated |
| S06 | [ACE: 4 Upper-body Movements for Beginners](https://www.acefitness.org/resources/everyone/blog/5241/4-upper-body-movements-for-beginners/), Biceps Curl section; Sarah Shore-Beck | 2015-01-07 |
| S07 | [ACE: Build Your Biceps Workout](https://www.acefitness.org/resources/everyone/blog/5694/build-your-biceps-workout/), Hammer Curl / Single Arm section; Stephanie Thielen | 2015-10-19 |
| S08 | [ACE: Single-arm Row, ID 126](https://www.acefitness.org/resources/everyone/exercise-library/126/single-arm-row/), steps 1–3 | Not stated |
| S09 | [ACE: Triceps Kickback, ID 55](https://www.acefitness.org/resources/everyone/exercise-library/55/triceps-kickback/), steps 1–4 | Not stated |
| S10 | [NASM: Dumbbell Romanian Deadlift](https://www.nasm.org/resource-center/exercise-library/dumbbell-romanian-deadlift), setup and muscles | Not stated |
| S11 | [NASM: Dumbbell Front Squat](https://www.nasm.org/resource-center/exercise-library/dumbbell-front-squat), setup and muscles | Not stated |
| S12 | [ACE: 4 Causes of Knee Pain and 6 Exercises](https://www.acefitness.org/resources/pros/expert-articles/7952/4-causes-of-knee-pain-and-6-exercises-to-help-reduce-that-pain/), Reverse Lunge section only; Pete McCall | 2021-09-07 |
| S13 | [NASM: Prisoner Squat](https://www.nasm.org/resource-center/exercise-library/prisoner-squat), setup and muscles | Not stated |
| S14 | [NASM: Push-Up](https://www.nasm.org/resource-center/exercise-library/push-up), setup and muscles | Not stated |
| S15 | [NASM: Plank](https://www.nasm.org/resource-center/exercise-library/plank), forearm setup and muscles | Not stated |
| S16 | [NASM: Side Plank](https://www.nasm.org/resource-center/exercise-library/side-plank), forearm/feet setup and muscles | Not stated |
| S17 | [NASM: Bird Dog](https://www.nasm.org/resource-center/exercise-library/bird-dog), setup and muscles | Not stated |
| S18 | [NASM: Floor Bridge](https://www.nasm.org/resource-center/exercise-library/floor-bridge), setup and muscles | Not stated |
| S19 | [NASM: Pull-Up](https://www.nasm.org/resource-center/exercise-library/pull-up), setup and muscles | Not stated |
| S20 | [ACE: Chest Press, barbell, ID 5](https://www.acefitness.org/resources/everyone/exercise-library/5/chest-press/), rack/bench setup | Not stated |
| S21 | [NASM: Barbell Bench Press](https://www.nasm.org/resource-center/exercise-library/barbell-bench-press), setup and muscles | Not stated |
| S22 | [ACE: Back Squat, ID 11](https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/), rack setup and movement | Not stated |
| S23 | [NASM: Barbell Deadlift](https://www.nasm.org/resource-center/exercise-library/barbell-deadlift), floor setup and muscles | Not stated |
| S24 | [ACE: Triceps Pressdown, ID 3](https://www.acefitness.org/resources/everyone/exercise-library/3/triceps-pressdown/), explicit rope/highest-pulley setup | Not stated |
| S25 | [ACE: Triceps Pushdowns, ID 185](https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/), high-cable handle/rope setup | Not stated |
| S26 | [REP: The Best Triceps Cable Workouts](https://repfitness.com/blogs/training/best-workout-for-triceps-on-a-cable-machine), setup and attachment alternatives; Jeremiah Sanchez | 2024-08-20; updated 2026-08-03 |
| S27 | [REP: Tricep Pressdown Bar](https://repfitness.com/products/tricep-pressdown-bar), intended exercise and connector information | Not stated |
| S28 | [REP: Cable Attachments](https://repfitness.com/blogs/training/cable-attachments), Straight Bars section; Aimee Heckel | 2023-04-05; updated 2026-08-03 |
| S29 | [NASM: Face Pull](https://www.nasm.org/resource-center/exercise-library/face-pull), eye-height setup and muscles | Not stated |
| S30 | [REP: 1-Hour Upper-Body Pull Workout](https://repfitness.com/blogs/training/1-hour-upper-body-pull-workout-on-a-cable-machine), Cable Bicep Curl and Cable Lat Pulldown sections; Aimee Heckel | 2025-01-09; updated 2026-08-03 |
| S31 | [REP: Multi-Grip Curl Bar](https://repfitness.com/products/multi-grip-curl-bar), overview and intended exercise | Not stated |
| S32 | [REP: Ares 2.0 Lower Body Workout](https://repfitness.com/blogs/training/transform-your-lower-body-with-the-ares-2-0-attachment-full-cable-machine-workout), Cable Kickbacks section; Aimee Heckel | 2024-05-24; updated 2026-08-03 |
| S33 | [ACE: Standing Chest Fly, ID 160](https://www.acefitness.org/resources/everyone/exercise-library/160/standing-chest-fly/), two-handle/pulley setup | Not stated |
| S34 | [REP: How to Do a Lat Pulldown](https://repfitness.com/blogs/training/how-to-do-a-lat-pulldown), setup and muscles; Aimee Heckel | 2024-08-02; updated 2026-08-03 |
| S35 | [REP: How to Do a Seated Cable Low Row](https://repfitness.com/blogs/training/how-to-do-a-seated-cable-low-row), Ares bench/floor variants and muscles; Aimee Heckel | 2024-08-16; updated 2026-08-03 |
| S36 | [REP: Ares 2.0 assembly instructions V10](https://repcustomerfiles.blob.core.windows.net/publicfiles/Ares-2.0-Assembly-Instructions%20%281%29-compressed.pdf), printed p. 99, step 50, two-handle low-row connection; rendered page visually inspected | V10; calendar publication date not established |
| S37 | [ACE: High Row, ID 336](https://www.acefitness.org/resources/everyone/exercise-library/336/high-row/), rope/shoulder-height setup | Not stated |
| S38 | [NASM: Kettlebell Deadlift](https://www.nasm.org/resource-center/exercise-library/kettlebell-deadlift), floor/two-hand setup and muscles | Not stated |
| S39 | [ACE: Standing Bicep Curl, ID 322](https://www.acefitness.org/resources/everyone/exercise-library/322/standing-bicep-curl/), band-under-foot and two-handle instructions | Not stated |
| S40 | [ACE: Stability Ball Hamstring Curl, ID 59](https://www.acefitness.org/resources/everyone/exercise-library/59/stability-ball-hamstring-curl/), base bilateral steps 1–4; mat and ball | Not stated |
| S41 | [NASM: Russian Twist](https://www.nasm.org/resource-center/exercise-library/russian-twist), medicine-ball/feet-down branch of setup and muscles | Not stated |
| S42 | [NASM: Box Jumps](https://www.nasm.org/resource-center/exercise-library/box-jumps), box/landing/step-down setup and muscles | Not stated |
| S43 | [NASM: Leg Press](https://www.nasm.org/resource-center/exercise-library/leg-press), backrest/platform/handles/safety bars and muscles | Not stated |
| S44 | [ACE: TRX Back Row, ID 84](https://www.acefitness.org/resources/everyone/exercise-library/84/trx-reg-back-row/), base split-stance neutral-grip steps 1–4 | Not stated |
| S45 | [NASM: Band Assisted Pull-Up](https://www.nasm.org/resource-center/exercise-library/band-assisted-pull-up), bar/band support and muscles | Not stated |
| S46 | [ACE: Lying Hamstrings Curl, ID 153](https://www.acefitness.org/resources/everyone/exercise-library/153/lying-hamstrings-curl/), base bilateral machine setup and moving-pad alignment | Not stated |
| S47 | [NASM: Chest Press Machine](https://www.nasm.org/resource-center/exercise-library/chest-press-machine), seated neutral-grip setup and muscles | Not stated |
| S48 | [ACE: How to Get Started With Kettlebells](https://www.acefitness.org/resources/pros/expert-articles/5269/how-to-get-started-with-kettlebells/), Goblet Squat section only; Anthony J. Wall | 2015-01-26 |
| S49 | [ACE: Step-up, ID 28](https://www.acefitness.org/resources/everyone/exercise-library/28/step-up/), two-dumbbell/platform steps 1–3 | Not stated |
| S50 | [University of Evansville Athletics: Stability Ball Hamstring Curls](https://gopurpleaces.com/sports/2009/6/8/GEN_0608094726.aspx?id=169), floor-supported bilateral instructions | Not displayed; URL path contains 2009/6/8 |

## Validation notes and exclusions

- The 44 IDs are precise reviewed variants, not 44 claims of supported ownership or confirmed physical setup readiness. Repeated use of a single owned rope, bench, cuff, or bar is valid across sequential exercises; simultaneous stations must allocate resources separately.
- The ACE incline press and reverse fly both establish 45–60°. ACE seated overhead press specifies support but no angle. Do not turn a chosen 85° bench setting into source-stated anatomy or an exact universal requirement.
- ACE's Standing Bicep Curl ID 322 is a **resistance-band** exercise despite its combined “Bands/Cables” equipment tag. It is not evidence for a cable-bar curl. S30 supplies the actual Multi-Grip Curl Bar recipe.
- ACE's Triceps Kickback is thigh-supported with **one** dumbbell; ACE's hammer-curl library page repeatedly timed out, so S07's explicitly single-arm version is used instead. No inferred quantities or support changes were introduced.
- NASM's requested two-arm-standing-cable-fly URL redirected to the library index; S33 provides a complete fly instruction. NASM's current close-grip seated-machine-row page describes a backrest machine; it was not used to establish an Ares low row.
- S35's common example uses a triangle/row handle. The two-D-handle Ares connection is separately established by S36; the local row variant records this distinction. No triangle handle or Atlas is added to ownership.
- Seated pulldown uses the owned older `PRA-5712` rollers, not an assumed newer marketed Leg Roller 2.0. A missing rendered J-cup or cable attachment does not make the exercise unavailable.
- The live S20–S23 instructions do not establish a blanket collar requirement. Old NASM search-index equipment labels mentioning safety collars are not used: the current linked library index redirects and does not expose that equipment listing. An explicit collar condition from an applicable source would need its own condition and evidence; unrecorded collar ownership cannot by itself invalidate these base barbell variants or certify a requested loaded configuration.
- No Smith machine, band, dip station, landmine pivot, dedicated machine, unsupported dumbbell-on-feet hold, or improvised anchor is inferred to be owned. The reviewed band, ball, suspension and dedicated-machine variants stay in the exercise-first catalog with their actual requirements. Kettlebell goblet support does not authorize a different adjustable-dumbbell grip.
- S49 describes two dumbbells, so the added step-up is not silently relabeled bodyweight. S44's high-row muscle emphasis does not apply to its base suspension row. S40 names a mat even though its equipment summary only lists a ball; S50 independently supports the chosen floor recipe. These demonstrate why equipment summary tags and incidental accessories need source-level review.
- NASM's current kettlebell-front-squat page describes one kettlebell; it was not used as proof of a two-kettlebell variant. NASM's lying-leg-curl page gives conflicting initial knee positions, so S46 supplies the reviewed machine alignment instead. No contradictory instruction is repaired by inventing an adaptation.
- These records do not reuse source prescriptions, clinical claims, comparative muscle-growth claims, or media. A source's optional progression does not automatically create another supported catalog variant.

## Exercise-first expansion and import contract

The catalog is a population of reviewed exercise variants; the gym is one query input. Expand by movement and equipment-family coverage, including required supports, anchors, handles, resistance mechanisms and compound arrangements. The twelve additional variants deliberately cover requirements that ordinary free weights or a cable machine cannot satisfy, and mixed cases such as an owned pull-up bar plus an unrecorded assistance band.

Keep three data layers:

1. **Source manifest:** stable source ID, exact/canonical URL, publisher, publication or version, access/review date, inspected locator, retrieval status, and applicable license/attribution. If an upstream payload is legally imported, pin its revision/hash and preserve raw source identifiers. A successful HTTP response or an equipment tag is not a completed requirement review.
2. **Candidate registry:** upstream identity, proposed local variant ID, discovery tags, source links, and `unreviewed`, `in-review`, `rejected`, or `reviewed` state. Candidates can include unknown quantities or incomplete support data, but cannot drive supported exercise matches. Preserve rejection reasons and superseded IDs.
3. **Reviewed requirements:** stable exercise/variant ID; required role counts and interfaces; support/anchor/attachment relations; simultaneous resistance resources; posture and configuration constraints; original setup summary; per-field source IDs and distinction between explicit statement, normalization, and compositional inference; review status/date. Keep equipment bindings, current settings and availability outside these records.

The [data-source investigation](exercise-data-sources.md) remains the source/rights assessment. Its earlier gym-focused selection recommendation is superseded by this exercise-first scope. A pinned wger import can broaden candidate discovery if the actual record licenses and live payloads are available; the earlier investigation did not successfully import a live snapshot. Import permission, schema validity and complete requirements are separate gates. Until that import exists, the 44 authored records here are a complete reviewed seed, not a claim of upstream dataset ingestion. ACE/NASM/manufacturer pages serve as cited requirement evidence with original local prose; no bulk instruction or media republication license is inferred.

Promotion to reviewed requires reading the specific source, fixing a precise variant, checking every implement/count/support/attachment and configuration constraint, recording unresolved source conflicts, and independently checking the resulting recipe. An exercise with an unresolved essential requirement remains in the candidate registry. An exercise with complete requirements but no matching local equipment remains a valid catalog entry whose result is not supported by recorded inventory. A relevant recorded item with an unresolved specification produces a targeted specification uncertainty instead. The broader ownership-unknown behavior proposed in the earlier source investigation is superseded for this filtering phase.

Coverage checks should include: one versus two implements; elastic band versus cable; medicine ball versus stability ball; floor versus bench versus standing platform; static standing support versus jump-landing support; guided machine versus free cable; external anchor versus hand support; optional versus selected required restraint; whole-recipe alternatives; and shared versus independent cable resistance. None of these distinctions should depend on whether a corresponding mesh exists.
