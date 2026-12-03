import { add, sub, scale, unit, placeBody, exercises } from './poses.js';

const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x];
const sides = [-1, 1];

// Convex outline of projected points (monotone chain).
function hull(points) {
	const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
	const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
	const half = list => list.reduce((chain, point) => {
		while (chain.length > 1 && turn(chain.at(-2), chain.at(-1), point) <= 0) chain.pop();
		chain.push(point);
		return chain;
	}, []);
	const lower = half(sorted);
	const upper = half(sorted.reverse());
	return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

(() => {
	const root = document.querySelector('main');
	const play = root.querySelector('[data-play]');
	const slider = root.querySelector('#rep-position');
	const choice = root.querySelector('#exercise');
	const setup = root.querySelector('[data-setup]');
	const caption = root.querySelector('[data-caption]');
	const phaseLabel = root.querySelector('[data-phase]');
	const status = root.querySelector('[data-status]');
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const views = Array.from(root.querySelectorAll('canvas'), canvas => ({ canvas, ctx: canvas.getContext('2d'), width: 0, height: 0 }));
	let progress = 0;
	let playing = false;
	let frame;
	let palette;
	let exercise = exercises[choice.value];
	const repDurationMs = 4200;

	function readPalette() {
		const vars = {
			bg: '--background', ink: '--foreground', shoe: '--figure-shade', skin: '--figure-light',
			far: '--far-limb', metal: '--rack-metal', rack: '--rack-face', edge: '--rack-edge',
			rule: '--floor-rule', rope: '--rope-color'
		};
		const sample = document.createElement('span');
		sample.hidden = true;
		root.append(sample);
		palette = Object.fromEntries(Object.entries(vars).map(([key, name]) => {
			sample.style.color = `var(${name})`;
			return [key, getComputedStyle(sample).color];
		}));
		sample.remove();
	}

	function draw(view, pose) {
		const { ctx, width, height } = view;
		if (!ctx || !width || !height) return;
		const { arms, split, grips, bar, adapter, bodyOffset = 0, props, legs } = pose;
		const { outlets, stance, frame, floor } = exercise;
		const body = pose.body ?? { offset: [0, bodyOffset, 0] };
		const front = view.canvas.dataset.view === 'front';
		const [projectionWidth, originShare] = frame ? frame[front ? 'front' : 'side'] : [
			grips ? (front ? 1.92 : 2.34) : (front ? (bar ? 1.58 : 1.36) : 1.98),
			front ? .5 : grips ? .43 : .68,
		];
		const s = Math.min((height - 16) / 1.98, width / projectionWidth);
		const originX = width * originShare;
		// Direction toward the viewer for each projection.
		const toward = front ? [0, .025, 1] : [.8395, .1212, 1];
		const originY = height - 12;
		const xy = ([x, y, z]) => front
			? [originX + x * s, originY - (y - z * .025) * s]
			: [originX + (.81 * x - .68 * z) * s, originY - (y - .075 * z - .055 * x) * s];
		const c = palette;
		ctx.clearRect(0, 0, width, height);
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';

		function path(points, closed) {
			ctx.beginPath();
			for (const [i, point] of points.entries()) {
				const p = xy(point);
				if (i === 0) ctx.moveTo(...p);
				else ctx.lineTo(...p);
			}
			if (closed) ctx.closePath();
		}
		function line(points, color, weight) {
			path(points, false);
			ctx.strokeStyle = color;
			ctx.lineWidth = weight;
			ctx.stroke();
		}
		function shape(points, color, outline) {
			path(points, true);
			ctx.fillStyle = color;
			ctx.fill();
			if (outline) {
				ctx.strokeStyle = outline;
				ctx.lineWidth = .8;
				ctx.stroke();
			}
		}
		function oval(point, rx, ry, color, angle = 0) {
			ctx.beginPath();
			ctx.ellipse(...xy(point), rx * s, ry * s, angle, 0, 2 * Math.PI);
			ctx.fillStyle = color;
			ctx.fill();
		}
		function segment(a, b, startRadius, endRadius, fill) {
			const start = xy(a);
			const end = xy(b);
			const [dx, dy] = unit(sub(end, start));
			const perp = [-dy * s, dx * s];
			const vertices = [add(start, scale(perp, startRadius)), add(end, scale(perp, endRadius)),
				sub(end, scale(perp, endRadius)), sub(start, scale(perp, startRadius))];
			ctx.beginPath();
			ctx.moveTo(...vertices[0]);
			vertices.slice(1).forEach(point => ctx.lineTo(...point));
			ctx.closePath();
			ctx.fillStyle = fill;
			ctx.fill();
			oval(a, startRadius, startRadius, fill);
			oval(b, endRadius, endRadius, fill);
		}

		function leg({ hip, knee, ankle, heel, toe }, side) {
			const pants = !front && side === -1 ? c.far : c.shoe;
			segment(hip, knee, .084, .053, pants);
			segment(knee, ankle, .054, .033, pants);
			segment(heel, toe, .033, .032, c.ink);
		}
		function arm({ shoulder, elbow, hand }, far) {
			const skin = far ? c.far : c.skin;
			const sleeve = add(shoulder, scale(sub(elbow, shoulder), .29));
			segment(shoulder, elbow, .061, .043, skin);
			segment(elbow, hand, .044, .027, skin);
			segment(shoulder, sleeve, .070, .055, far ? c.far : c.ink);
		}
		function palm(hand) {
			oval(hand, .035, .036, c.ink);
			oval(hand, .022, .025, c.skin);
		}
		function torso() {
			const at = point => placeBody(point, body);
			const pitch = body.pitch ?? 0;
			const lying = front && pitch < -.6;
			let tilt = 0;
			if (pitch && !front) {
				const [hipX, hipY] = xy(at([0, .903, -.035]));
				const [upX, upY] = xy(at([0, 1.903, -.035]));
				tilt = Math.atan2(upY - hipY, upX - hipX) + Math.PI / 2;
			}
			function head() {
				segment(at([0, 1.436, -.014]), at([0, 1.548, .006]), .061, .051, c.skin);
				oval(at([0, 1.61, .015]), .094, .117, c.ink, (front ? 0 : -.14) + tilt);
				oval(at([0, 1.592, .044]), .081, .093, c.skin, (front ? 0 : -.15) + tilt);
				if (front && Math.abs(pitch) < .9) {
					for (const side of [-1, 1]) {
						oval(at([side * .082, 1.594, .05]), .014, .026, c.skin);
						line([at([side * .022, 1.617, .09]), at([side * .041, 1.617, .086])], c.ink, 1);
					}
					line([at([-.019, 1.56, .098]), at([.019, 1.56, .098])], c.metal, .85);
				} else if (!front) {
					oval(at([-.015, 1.60, .037]), .016, .023, c.far);
					shape([at([0, 1.62, .112]), at([0, 1.593, .136]), at([0, 1.584, .106])], c.skin);
					line([at([.006, 1.618, .095]), at([.006, 1.617, .11])], c.ink, 1);
				}
			}
			if (lying) head();
			// A pitched torso needs depth: the flat outline alone vanishes when seen edge-on.
			if (pitch) segment(at([0, .96, -.045]), at([0, 1.30, -.035]), .115, .13, c.ink);
			shape([[-.216, 1.423, -.032], [-.111, 1.47, -.022], [.111, 1.47, -.022], [.216, 1.423, -.032],
				[.182, 1.257, -.018], [.141, 1.083, -.036], [.164, .899, -.037],
				[-.164, .899, -.037], [-.141, 1.083, -.036], [-.182, 1.257, -.018]].map(at), c.ink);
			line([at([-.119, .962, -.014]), at([.119, .962, -.014])], c.far, .8);
			if (!lying) head();
		}

		const tones = { rack: c.rack, edge: c.edge, metal: c.metal, ink: c.ink };
		function solidBox({ origin, u, v, w, tone }) {
			const corner = (a, b, d) => add(add(add(origin, scale(u, a)), scale(v, b)), scale(w, d));
			const center = corner(.5, .5, .5);
			const faces = [
				[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
				[[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]],
				[[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]],
			].map(face => face.map(weights => corner(...weights)));
			for (const face of faces) {
				const outward = unit(sub(scale(face.reduce(add), .25), center));
				if (dot(outward, toward) <= 0) continue;
				shape(face, Math.abs(outward[0]) > .7 ? c.edge : tones[tone], c.metal);
			}
		}
		function solidCylinder({ a, b, r, tone }) {
			const axis = unit(sub(b, a));
			const across = unit(cross(axis, Math.abs(axis[1]) < .9 ? [0, 1, 0] : [1, 0, 0]));
			const third = cross(axis, across);
			const ring = center => Array.from({ length: 28 }, (_, i) => {
				const angle = i * Math.PI / 14;
				return add(center, add(scale(across, r * Math.cos(angle)), scale(third, r * Math.sin(angle))));
			});
			const ends = [ring(a), ring(b)];
			ctx.beginPath();
			hull([...ends[0], ...ends[1]].map(xy)).forEach((point, i) => i ? ctx.lineTo(...point) : ctx.moveTo(...point));
			ctx.closePath();
			ctx.fillStyle = tones[tone];
			ctx.fill();
			ctx.strokeStyle = tone === 'ink' ? c.metal : c.edge;
			ctx.lineWidth = .8;
			ctx.stroke();
			path(dot(axis, toward) > 0 ? ends[1] : ends[0], true);
			ctx.stroke();
		}
		function post({ x, z, size, height: postHeight }) {
			const half = size / 2;
			solidBox({ origin: [x - half, 0, z - half], u: [size, 0, 0], v: [0, postHeight, 0], w: [0, 0, size], tone: 'rack' });
			for (let row = 1; row <= 25; row++) oval([x, row * .073, z + half], .009, .009, c.metal);
		}
		function layer(name) {
			const items = props.filter(item => item.layer === name);
			for (const item of items) {
				if (item.kind === 'box') solidBox(item);
				else if (item.kind === 'rod') segment(item.a, item.b, item.r, item.r, tones[item.tone]);
				else if (item.kind === 'post') post(item);
			}
			const depth = ({ a, b }) => dot(add(a, b), toward);
			items.filter(item => item.kind === 'cylinder').sort((p, q) => depth(p) - depth(q)).forEach(solidCylinder);
		}

		if (props) {
			if (front) {
				line([[-projectionWidth * .45, 0, .20], [projectionWidth * .45, 0, .20]], c.rule, 1);
			} else {
				const { x: halfWidth, z: [back, ahead] } = floor;
				line([[-halfWidth, 0, ahead], [-halfWidth, 0, back]], c.rule, 1);
				line([[halfWidth, 0, ahead], [halfWidth, 0, back]], c.rule, 1);
				for (let depth = ahead; depth >= back; depth -= .47) line([[-halfWidth, 0, depth], [halfWidth, 0, depth]], c.rule, 1);
			}
			layer('scene');
			legs.forEach((joints, i) => {
				const side = sides[i];
				const { ankle } = joints;
				leg({ heel: add(ankle, [side * .001, -.036, -.043]), toe: add(ankle, [side * .017, -.041, .132]), ...joints }, side);
			});
			layer('far');
			if (!front) {
				arm(arms[0], true);
				layer('hand0');
				palm(arms[0].hand);
			}
			torso();
			layer('mid');
			if (front) {
				arm(arms[0], false);
				layer('hand0');
				palm(arms[0].hand);
			}
			arm(arms[1], false);
			layer('hand1');
			palm(arms[1].hand);
			layer('near');
			return;
		}

		if (!front && !grips) {
			line([[-.32, 0, 1.78], [-.32, 0, -.36]], c.rule, 1);
			line([[.29, 0, 1.78], [.29, 0, -.36]], c.rule, 1);
			for (const depth of [1.65, 1.18, .71, .24, -.23]) {
				line([[-.40, 0, depth], [.40, 0, depth]], c.rule, 1);
			}
		} else {
			const span = grips ? .87 : .66;
			line([[-span, 0, .20], [span, 0, .20]], c.rule, 1);
		}

		function drawRack(outlet) {
			const [x, y, z] = outlet;
			const depthDirection = grips ? -1 : 1;
			const near = z + depthDirection * .08;
			const rear = near + depthDirection * .16;
			const postHeight = 1.97;
			shape([[x - .15, .02, rear + depthDirection * .12], [x + .15, .02, rear + depthDirection * .12],
				[x + .15, .02, near - depthDirection * .12], [x - .15, .02, near - depthDirection * .12]], c.rack, c.edge);
			shape([[x - .063, 0, near], [x + .063, 0, near], [x + .063, postHeight, near], [x - .063, postHeight, near]], c.rack, c.metal);
			if (!front) {
				shape([[x + .063, 0, near], [x + .063, 0, rear], [x + .063, postHeight, rear], [x + .063, postHeight, near]], c.edge, c.metal);
				shape([[x - .063, postHeight, near], [x + .063, postHeight, near], [x + .063, postHeight, rear], [x - .063, postHeight, rear]], c.rack, c.metal);
			}
			for (let row = 1; row <= 25; row++) oval([x, row * .073, near], .012, .012, c.metal);
			if (bar) return;
			const trolleyZ = near - depthDirection * .014;
			shape([[x - .088, y - .085, trolleyZ], [x + .088, y - .085, trolleyZ],
				[x + .088, y + .085, trolleyZ], [x - .088, y + .085, trolleyZ]], c.edge, c.metal);
			oval(outlet, .047, .047, c.ink);
			oval(outlet, .026, .026, c.rack);
		}
		const cableWidth = Math.max(1.15, s * .011);
		if (bar) {
			for (const side of [-1, 1]) {
				const x = side * .59;
				drawRack([x, 1.96, .68]);
				segment([x, 1.955, .76], [x, 1.955, .24], .033, .033, c.edge);
			}
			segment([-.59, 1.955, .24], [.59, 1.955, .24], .035, .035, c.metal);
			outlets.forEach(outlet => oval(outlet, .023, .023, c.ink));
			if (!front) {
				for (const depth of [-.31, .40]) {
					segment([-.16, .024, depth], [.16, .024, depth], .017, .017, c.metal);
					segment([0, .035, depth], [0, .445, depth], .019, .019, c.metal);
				}
				shape([[-.16, .434, -.43], [.16, .434, -.43], [.16, .434, .51], [-.16, .434, .51]], c.rack, c.metal);
			}
			segment([-.16, .437, .51], [.16, .437, .51], .023, .023, c.metal);
		} else if (!front || grips) {
			outlets.forEach(drawRack);
		}
		if (grips) outlets.forEach((outlet, index) => line([outlet, grips[index]], c.ink, cableWidth));

		for (const side of [-1, 1]) {
			const shift = stance?.[side === 1 ? 1 : 0] ?? .39;
			leg({
				hip: [side * .109, .903 + bodyOffset, -.035],
				knee: [side * .145, bar ? .49 : .475, shift + .071],
				ankle: [side * .156, .079, shift],
				heel: [side * .157, .043, shift - .043],
				toe: [side * .173, .038, shift + .132],
			}, side);
		}
		if (bar) {
			for (const side of [-1, 1]) {
				segment([side * .59, .623, .76], [side * .42, .623, .31], .021, .021, c.metal);
				segment([side * .42, .623, .31], [side * .087, .623, .31], .048, .048, c.rack);
				oval([side * .087, .623, .31], .019, .032, c.metal);
			}
		}

		if (!front) arm(arms[0], true);

		torso();
		if (front) arm(arms[0], false);
		arm(arms[1], false);

		if (split && !front) line([outlets[0], split], c.ink, cableWidth);
		if (bar) {
			const [left, center, right] = adapter;
			line([outlets[0], left], c.ink, cableWidth);
			line([outlets[1], right], c.ink, cableWidth);
			line([left, center, right], c.metal, Math.max(2, s * .023));
			line([center, [0, bar[2][1], bar[2][2]]], c.ink, cableWidth);
			line(bar, c.rope, Math.max(2.5, s * .027));
		}
		for (const [index, { hand }] of arms.entries()) {
			if (split) {
				line([split, hand], c.bg, Math.max(3.6, s * .042));
				line([split, hand], c.rope, Math.max(2.5, s * .027));
			} else if (grips) {
				const upperGrip = add(hand, [0, .035, 0]);
				const lowerGrip = add(hand, [0, -.035, 0]);
				line([upperGrip, grips[index], lowerGrip, upperGrip], c.rope, Math.max(1.6, s * .018));
			}
			palm(hand);
		}
		if (split) oval(split, .021, .021, c.rope);
	}

	function redraw() {
		const movement = Math.sin(Math.PI * progress) ** 2;
		const pose = exercise.pose(movement, exercise.outlets);
		for (const view of views) draw(view, pose);
	}

	function update(value) {
		progress = value;
		const phase = value === 0 ? 'Start' : value === 1 ? 'Rep complete' :
			Math.abs(value - .5) <= .07 ? exercise.finish : value < .5 ? exercise.action : exercise.returning ?? 'Return';
		if (phaseLabel.textContent !== phase) phaseLabel.textContent = phase;
		slider.value = Math.round(progress * 100);
		slider.setAttribute('aria-valuetext', `${phase}, ${slider.value}%`);
		redraw();
	}

	function stop() {
		playing = false;
		cancelAnimationFrame(frame);
		play.textContent = reduced.matches ? 'Next pose' : progress >= 1 ? 'Replay rep' : 'Play rep';
	}

	play.addEventListener('click', () => {
		if (reduced.matches) {
			update(progress < .5 ? .5 : progress < 1 ? 1 : 0);
			status.textContent = phaseLabel.textContent;
			return;
		}
		if (playing) {
			stop();
			return;
		}
		if (progress >= 1) update(0);
		playing = true;
		play.textContent = 'Pause';
		const started = performance.now() - progress * repDurationMs;
		function tick(now) {
			update(Math.min(1, (now - started) / repDurationMs));
			if (progress < 1) frame = requestAnimationFrame(tick);
			else {
				stop();
				status.textContent = 'Rep complete';
			}
		}
		frame = requestAnimationFrame(tick);
	});

	slider.addEventListener('input', () => {
		const value = Number(slider.value) / 100;
		update(value);
		stop();
	});
	function selectExercise() {
		exercise = exercises[choice.value];
		setup.textContent = exercise.setup;
		const sideView = exercise.view ?? 'Cable-side view';
		caption.textContent = sideView;
		for (const { canvas } of views) {
			const angle = canvas.dataset.view === 'front' ? 'Front view' : sideView;
			canvas.setAttribute('aria-label', `${angle}. ${exercise.description}`);
		}
		status.textContent = '';
		update(0);
		stop();
	}
	choice.addEventListener('change', selectExercise);
	reduced.addEventListener('change', stop);

	function resize() {
		readPalette();
		const ratio = Math.min(window.devicePixelRatio || 1, 3);
		for (const view of views) {
			const { width, height } = view.canvas.getBoundingClientRect();
			view.width = width;
			view.height = height;
			view.canvas.width = Math.round(width * ratio);
			view.canvas.height = Math.round(height * ratio);
			view.ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
		}
		redraw();
	}

	new ResizeObserver(resize).observe(root);
	matchMedia('(prefers-color-scheme: dark)').addEventListener('change', resize);
	resize();
	selectExercise();
})();
