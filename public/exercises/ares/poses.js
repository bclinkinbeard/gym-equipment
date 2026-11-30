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

const shoulderAt = side => [side * .203, 1.385, -.025];

function facePull(pull, [outlet]) {
	const arms = sides.map(side => {
		const shoulder = shoulderAt(side);
		const hand = [side * lerp(.105, .327, pull), lerp(1.48, 1.55, pull), lerp(.615, .105, pull)];
		const reach = sub(hand, shoulder);
		const axis = unit(reach);
		const span = Math.hypot(...reach);
		// Place the elbow between the two fixed-length arm segments.
		const along = (upperArm ** 2 - forearm ** 2 + span ** 2) / (2 * span);
		const hint = [side, lerp(-.8, .04, pull), -.17];
		const outward = unit(sub(hint, scale(axis, dot(hint, axis))));
		const elbow = add(add(shoulder, scale(axis, along)), scale(outward, Math.sqrt(upperArm ** 2 - along ** 2)));
		return { shoulder, elbow, hand };
	});
	const [x, y, z] = arms[1].hand;
	const splitY = outlet[1] - .005;
	const split = [0, splitY, z + Math.sqrt(ropeBranch ** 2 - x ** 2 - (splitY - y) ** 2)];
	return { arms, split };
}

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
};
