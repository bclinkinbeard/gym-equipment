export const add = (a, b) => a.map((value, i) => value + b[i]);
export const sub = (a, b) => a.map((value, i) => value - b[i]);
export const scale = (vector, factor) => vector.map(value => value * factor);
export const unit = vector => scale(vector, 1 / Math.hypot(...vector));
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const lerp = (a, b, fraction) => a + (b - a) * fraction;
const sides = [-1, 1];
const upperArm = .322;
const forearm = .348;
const ropeBranch = .352;
const seatedOffset = -.38;
export const thigh = .435;
export const shin = .40;
export { upperArm, forearm, ropeBranch };
const hipCenter = [0, .903, -.035];

export const shoulderAt = side => [side * .203, 1.385, -.025];

// Turn a direction about the side-to-side axis. Positive pitch tips the head forward.
export function turn([x, y, z], pitch) {
	const cos = Math.cos(pitch);
	const sin = Math.sin(pitch);
	return [x, y * cos - z * sin, y * sin + z * cos];
}

// Move a point of the standing figure: pitch it about the hips, then shift it.
export function placeBody(point, { pitch = 0, offset = [0, 0, 0] } = {}) {
	if (!pitch) return add(point, offset);
	return add(add(hipCenter, offset), turn(sub(point, hipCenter), pitch));
}

const placeJoints = (body, joints) => Object.fromEntries(Object.entries(joints).map(([key, point]) => [key, placeBody(point, body)]));

// Place the middle joint between two fixed-length segments, bending toward the hint.
function jointBetween(start, end, hint, first, second) {
	const reach = sub(end, start);
	const axis = unit(reach);
	const span = Math.hypot(...reach);
	const along = (first ** 2 - second ** 2 + span ** 2) / (2 * span);
	const outward = unit(sub(hint, scale(axis, dot(hint, axis))));
	return add(add(start, scale(axis, along)), scale(outward, Math.sqrt(first ** 2 - along ** 2)));
}

const elbowBetween = (shoulder, hand, hint) => jointBetween(shoulder, hand, hint, upperArm, forearm);

const ropePull = (from, to, hintHeight) => (pull, [outlet]) => {
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const hand = [side * lerp(from[0], to[0], pull), lerp(from[1], to[1], pull), lerp(from[2], to[2], pull)];
		const hint = [side, lerp(hintHeight[0], hintHeight[1], pull), -.17];
		const elbow = elbowBetween(shoulder, hand, hint);
		return { shoulder, elbow, hand };
	});
	const [x, y, z] = arms[1].hand;
	const splitY = outlet[1] - .005;
	const split = [0, splitY, z + Math.sqrt(ropeBranch ** 2 - x ** 2 - (splitY - y) ** 2)];
	return { arms, split };
};

const facePull = ropePull([.105, 1.48, .615], [.327, 1.55, .105], [-.8, .04]);
const highRow = ropePull([.10, 1.37, .60], [.27, 1.395, .16], [-.9, -.06]);

function pushdown(press, [outlet]) {
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const elbow = add(shoulder, scale(unit([side * .005, -.32, .065]), upperArm));
		const angle = lerp(.53, -1.42, press);
		const lateral = side * lerp(-.065, .070, press);
		const reach = Math.sqrt(forearm ** 2 - lateral ** 2);
		const hand = add(elbow, [lateral, reach * Math.sin(angle), reach * Math.cos(angle)]);
		return { shoulder, elbow, hand };
	});
	const [x, y, z] = arms[1].hand;
	const middle = [0, y, z];
	const split = add(middle, scale(unit(sub(outlet, middle)), Math.sqrt(ropeBranch ** 2 - x ** 2)));
	return { arms, split };
}

function chestFly(close, outlets) {
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const angle = lerp(-.37, 1.68, close);
		const upperReach = Math.sqrt(upperArm ** 2 - .045 ** 2);
		const lowerReach = Math.sqrt(forearm ** 2 - .014 ** 2);
		const elbow = add(shoulder, [side * upperReach * Math.cos(angle), -.045, upperReach * Math.sin(angle)]);
		const hand = add(elbow, [side * lowerReach * Math.cos(angle + .25), .014, lowerReach * Math.sin(angle + .25)]);
		return { shoulder, elbow, hand };
	});
	const grips = arms.map(({ hand }, i) => add(hand, scale(unit(sub(outlets[i], hand)), .105)));
	return { arms, grips };
}

function latPulldown(pull) {
	const height = lerp(1.55, 1.015, pull);
	const depth = lerp(.15, .19, pull);
	const arms = sides.map(side => {
		const shoulder = add(shoulderAt(side), [0, seatedOffset, 0]);
		const hand = [side * .50, height, depth];
		const elbow = elbowBetween(shoulder, hand, [side * .65, -1, -.28]);
		return { shoulder, elbow, hand };
	});
	const bar = [
		[-.56, height - .028, depth], arms[0].hand, [-.36, height + .063, depth],
		[.36, height + .063, depth], arms[1].hand, [.56, height - .028, depth],
	];
	const adapter = [[-.06, height + .16, depth], [0, height + .118, depth], [.06, height + .16, depth]];
	return { arms, bar, adapter, bodyOffset: seatedOffset };
}

// Equipment is described as simple solids: boxes, rods, cylinders, and rack posts.
// `layer` sets the drawing order around the figure: scene, far, hand0, mid, hand1, near.
const box = (origin, u, v, w, layer = 'scene', tone = 'rack') => ({ kind: 'box', origin, u, v, w, layer, tone });
const rod = (a, b, r, layer = 'scene', tone = 'metal') => ({ kind: 'rod', a, b, r, layer, tone });
const cylinder = (a, b, r, layer, tone = 'ink') => ({ kind: 'cylinder', a, b, r, layer, tone });

// REP 5000-series uprights (3 × 3 in) with a 43 in inside width, J-cups, and flip-down safeties.
const postX = .585;
const postSize = .076;
function powerRack({ depth: [rear, front], cupY, cupZ, safetyY }) {
	const props = [];
	for (const z of [rear, front]) {
		for (const side of sides) props.push({ kind: 'post', x: side * postX, z, size: postSize, height: 1.97, layer: 'scene' });
	}
	// J-cups go on the uprights nearest the racked bar and face it.
	const cupPost = Math.abs(cupZ - rear) < Math.abs(cupZ - front) ? rear : front;
	const toward = Math.sign(cupZ - cupPost) || 1;
	for (const side of sides) {
		const x = side * postX - postSize / 2;
		props.push(box([x, cupY - .05, cupPost + toward * postSize / 2], [postSize, 0, 0], [0, .10, 0], [0, 0, toward * .09], 'scene', 'edge'));
		props.push(box([x, safetyY - postSize / 2, rear], [postSize, 0, 0], [0, postSize, 0], [0, 0, front - rear], 'scene', 'rack'));
	}
	return props;
}

// REP Colorado Bar (20 kg): 2.2 m long, 1.31 m between collars, 409 mm sleeves.
// Each 45 lb plate is drawn 450 mm across.
function barbell(center, platesPerSide) {
	const at = (x, dy = 0) => add(center, [x, dy, 0]);
	const props = [rod(at(-.655), at(.655), .0143, 'far')];
	for (const side of sides) {
		const layer = side < 0 ? 'far' : 'near';
		props.push(rod(at(side * .691), at(side * 1.10), .025, layer));
		props.push(cylinder(at(side * .655), at(side * .691), .03, layer, 'metal'));
		for (let i = 0; i < platesPerSide; i++) {
			const inner = .691 + i * .052;
			props.push(cylinder(at(side * (inner + .004)), at(side * (inner + .048)), .225, layer));
		}
	}
	return props;
}

// One REP QuickDraw held across the palm: handle plus two plate stacks.
function dumbbell(hand, layer) {
	const at = x => add(hand, [x, 0, 0]);
	return [
		rod(at(-.07), at(.07), .016, layer),
		cylinder(at(-.205), at(-.065), .095, layer),
		cylinder(at(.065), at(.205), .095, layer),
	];
}

// REP AB-5200 2.0: the back pad follows the figure's back; the seat starts 445 mm up.
const backSurface = -.165;
function adjustableBench(body, seatAngle = 0) {
	const hip = add(hipCenter, body.offset);
	const top = hip[1] - .13;
	const along = turn([0, .80, 0], body.pitch);
	const under = turn([0, 0, -.075], body.pitch);
	const backStart = placeBody([-.14, .92, backSurface], body);
	const seatLength = .34;
	const seatTilt = seatAngle * Math.PI / 180;
	const seatStart = [-.14, top, hip[2] - .02];
	const seatAlong = [0, seatLength * Math.sin(seatTilt), seatLength * Math.cos(seatTilt)];
	const seatUnder = [0, -.075 * Math.cos(seatTilt), .075 * Math.sin(seatTilt)];
	const backMiddle = add(placeBody([0, 1.32, backSurface], body), under);
	const ends = [backStart[2], add(backStart, along)[2], seatStart[2] + seatAlong[2]];
	const [rear, front] = [Math.min(...ends) - .04, Math.max(...ends) + .04];
	const seatMiddle = add(add(seatStart, scale(seatAlong, .5)), [.14, 0, 0]);
	return [
		rod([0, .06, rear], [0, .06, front], .032),
		rod([-.25, .032, rear], [.25, .032, rear], .03),
		rod([-.25, .032, front], [.25, .032, front], .03),
		rod([0, .06, seatMiddle[2]], add(seatMiddle, seatUnder), .028),
		rod([0, .06, backMiddle[2]], backMiddle, .028),
		box(seatStart, [.28, 0, 0], seatAlong, seatUnder),
		box(backStart, [.28, 0, 0], along, under),
	];
}

// Feet flat on the floor, knees bent toward the hint.
const seatedLegs = (body, ankleX, ankleZ) => sides.map(side => {
	const hip = add(add(hipCenter, body.offset), [side * .109, 0, 0]);
	const ankle = [side * ankleX, .079, ankleZ];
	return { hip, knee: jointBetween(hip, ankle, [side * .3, 1, .2], thigh, shin), ankle };
});

const lying = { pitch: -Math.PI / 2, offset: sub([0, .575, .30], hipCenter) };
const benchRack = powerRack({ depth: [-.46, .30], cupY: 1.13, cupZ: -.36, safetyY: .65 });
function benchPress(press) {
	const barY = lerp(1.195, .74, press);
	const barZ = lerp(-.17, -.03, press);
	const arms = sides.map(side => {
		const shoulder = placeBody(shoulderAt(side), lying);
		const hand = [side * .40, barY, barZ];
		return { shoulder, elbow: elbowBetween(shoulder, hand, [side, -.25, .35]), hand };
	});
	return {
		arms, body: lying, legs: seatedLegs(lying, .30, .82),
		props: [...benchRack, ...adjustableBench(lying), ...barbell([0, barY, barZ], 1)],
	};
}

const incline = { pitch: -Math.PI / 4, offset: sub([0, .575, .15], hipCenter) };
const inclineBench = adjustableBench(incline, 8);
function inclinePress(press) {
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const hand = [side * lerp(.37, .215, press), lerp(1.31, 1.68, press), lerp(.08, .55, press)];
		return placeJoints(incline, { shoulder, elbow: elbowBetween(shoulder, hand, [side * .8, -.25, -.55]), hand });
	});
	return {
		arms, body: incline, legs: seatedLegs(incline, .24, .72),
		props: [...inclineBench, ...arms.flatMap(({ hand }, i) => dumbbell(hand, `hand${i}`))],
	};
}

const upright = { pitch: -5 * Math.PI / 180, offset: sub([0, .575, .10], hipCenter) };
const uprightBench = adjustableBench(upright);
function overheadPress(press) {
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const hand = [side * lerp(.44, .17, press), lerp(1.60, 2.02, press), lerp(.03, .02, press)];
		return placeJoints(upright, { shoulder, elbow: elbowBetween(shoulder, hand, [side, -1, .15]), hand });
	});
	return {
		arms, body: upright, legs: seatedLegs(upright, .24, .64),
		props: [...uprightBench, ...arms.flatMap(({ hand }, i) => dumbbell(hand, `hand${i}`))],
	};
}

// High-bar squat. The feet stay planted and the torso leans just enough to keep the bar over mid-foot.
const barOnBack = [0, 1.43, -.085];
const midFoot = .015;
const squatRack = powerRack({ depth: [-.38, .38], cupY: 1.37, cupZ: .2, safetyY: .86 });
function backSquat(depth) {
	const shinAngle = lerp(.04, .56, depth);
	const thighAngle = lerp(.04, 1.42, depth);
	const legs = sides.map(side => {
		const ankle = [side * .20, .079, 0];
		const knee = add(ankle, scale(unit([side * lerp(-.113, .14, depth), Math.cos(shinAngle), Math.sin(shinAngle)]), shin));
		const hipX = side * .109;
		const level = Math.sqrt(thigh ** 2 - (hipX - knee[0]) ** 2);
		const hip = [hipX, knee[1] + level * Math.cos(thighAngle), knee[2] - level * Math.sin(thighAngle)];
		return { hip, knee, ankle, toe: add(ankle, [side * .05, -.041, .125]) };
	});
	const [, hipY, hipZ] = legs[0].hip;
	const [, barUp, barBack] = sub(barOnBack, hipCenter);
	const reach = Math.hypot(barUp, barBack);
	const pitch = Math.atan2(-barBack, barUp) + Math.asin((midFoot - hipZ) / reach);
	const body = { pitch, offset: sub([0, hipY, hipZ], hipCenter) };
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const hand = add(barOnBack, [side * .36, 0, 0]);
		return placeJoints(body, { shoulder, elbow: elbowBetween(shoulder, hand, [side * .5, -1, -.9]), hand });
	});
	return { arms, body, legs, props: [...squatRack, ...barbell(placeBody(barOnBack, body), 2)] };
}

export const exercises = {
	'face-pull': {
		setup: 'One front trolley with the outlet at about eye height.',
		description: 'The elbows move out as the hands separate toward either side of the face.',
		outlets: [[0, 1.57, 1.35]],
		stance: [-.075, .106],
		action: 'Pull',
		finish: 'Rope at face',
		pose: facePull,
	},
	pushdown: {
		setup: 'One high front trolley with a two-ended rope.',
		description: 'The elbows stay near the torso as the hands press down and separate.',
		outlets: [[0, 1.84, .87]],
		stance: [-.075, .106],
		action: 'Press down',
		finish: 'Arms extended',
		pose: pushdown,
	},
	'chest-fly': {
		setup: 'Two separate handles, with both outlets slightly above shoulder height.',
		description: 'Facing away from the rack in a staggered stance, the athlete brings both handles together in front of the chest.',
		outlets: [[-.59, 1.49, -.73], [.59, 1.49, -.73]],
		stance: [-.21, .27],
		action: 'Close',
		finish: 'Hands together',
		pose: chestFly,
	},
	'lat-pulldown': {
		setup: 'Dedicated overhead pulldown outlets, dual adapter, wide lat bar, bench, and two thigh rollers.',
		description: 'With thighs restrained and feet on the floor, the athlete drives the elbows down and lowers the wide overhand bar toward the upper chest.',
		outlets: [[-.085, 1.96, .24], [.085, 1.96, .24]],
		action: 'Pull down',
		finish: 'Bar at chest',
		pose: latPulldown,
	},
	'high-row': {
		setup: 'One front trolley with a two-ended rope, the outlet at about shoulder height.',
		description: 'With palms down, the athlete pulls the rope toward the chest, elbows rising out to the sides and stopping before the shoulders.',
		outlets: [[0, 1.38, 1.35]],
		stance: [-.075, .106],
		action: 'Pull',
		finish: 'Rope at chest',
		pose: highRow,
	},
	'bench-press': {
		view: 'Side view',
		setup: 'Flat bench inside the rack, eyes under the bar, J-cups at arm\u2019s reach, and safeties just below chest height. Colorado Bar with a 45 lb plate on each side.',
		description: 'Lying on the flat bench with feet on the floor, the athlete lowers the bar to the lower chest and presses it back over the shoulders.',
		frame: { side: [2.9, .5], front: [2.32, .5] },
		floor: { x: .78, z: [-.75, 1.0] },
		action: 'Lower',
		finish: 'Bar at chest',
		returning: 'Press',
		pose: benchPress,
	},
	'incline-press': {
		view: 'Side view',
		setup: 'Backrest at 45\u00b0, seat at 8\u00b0, two QuickDraw dumbbells. Choose the working weight separately.',
		description: 'With the back on the inclined pad and feet on the floor, the athlete presses both dumbbells from beside the chest to straight arms above the upper chest.',
		frame: { side: [2.1, .54], front: [1.36, .5] },
		floor: { x: .45, z: [-.65, 1.0] },
		action: 'Press',
		finish: 'Arms extended',
		pose: inclinePress,
	},
	'overhead-press': {
		view: 'Side view',
		setup: 'Backrest at 85\u00b0, seat flat, two QuickDraw dumbbells starting at shoulder height.',
		description: 'Seated with the back and head against the pad, the athlete presses both dumbbells from shoulder height to straight arms overhead.',
		frame: { side: [1.98, .55], front: [1.36, .5] },
		floor: { x: .45, z: [-.5, 1.0] },
		action: 'Press',
		finish: 'Arms overhead',
		pose: overheadPress,
	},
	'back-squat': {
		view: 'Side view',
		setup: 'Bar on the upper back, J-cups just below shoulder height, and safeties just below the bottom position. Colorado Bar with two 45 lb plates on each side.',
		description: 'With the feet planted and the bar over mid-foot, the athlete sits the hips back and down until the thighs are about parallel, then stands.',
		frame: { side: [2.5, .5], front: [2.32, .5] },
		floor: { x: .78, z: [-.6, .75] },
		action: 'Descend',
		finish: 'Bottom',
		returning: 'Stand',
		pose: backSquat,
	},
};
