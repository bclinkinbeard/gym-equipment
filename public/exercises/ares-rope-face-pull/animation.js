(() => {
	const root = document.getElementById('ares-face-pull');
	const play = root.querySelector('[data-play]');
	const slider = root.querySelector('input');
	const phaseLabel = root.querySelector('[data-phase]');
	const status = root.querySelector('[data-status]');
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const views = Array.from(root.querySelectorAll('canvas'), canvas => ({ canvas, ctx: canvas.getContext('2d'), width: 0, height: 0 }));
	let progress = 0;
	let playing = false;
	let frame;
	let palette;

	const add = (a, b) => a.map((value, i) => value + b[i]);
	const sub = (a, b) => a.map((value, i) => value - b[i]);
	const scale = (a, n) => a.map(value => value * n);
	const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
	const unit = a => scale(a, 1 / Math.hypot(...a));
	const lerp = (a, b, p) => a + (b - a) * p;
	const outlet = [0, 1.57, 1.35];
	const repDurationMs = 4200;

	function pose(pull) {
		const arms = [-1, 1].map(side => {
			const shoulder = [side * .203, 1.385, -.025];
			const hand = [side * lerp(.105, .327, pull), lerp(1.48, 1.55, pull), lerp(.615, .105, pull)];
			const axis = unit(sub(hand, shoulder));
			const span = Math.hypot(...sub(hand, shoulder));
			const upper = .322;
			const lower = .348;
			const along = (upper ** 2 - lower ** 2 + span ** 2) / (2 * span);
			const hint = [side, lerp(-.8, .04, pull), -.17];
			const outward = unit(sub(hint, scale(axis, dot(hint, axis))));
			const elbow = add(add(shoulder, scale(axis, along)), scale(outward, Math.sqrt(upper ** 2 - along ** 2)));
			return { shoulder, elbow, hand };
		});
		const [x, y, z] = arms[1].hand;
		const splitY = 1.565;
		const split = [0, splitY, z + Math.sqrt(.352 ** 2 - x ** 2 - (splitY - y) ** 2)];
		return { arms, split };
	}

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

	function draw(view, movement) {
		const { ctx, width, height } = view;
		if (!ctx || !width || !height) return;
		const front = view.canvas.dataset.view === 'front';
		const s = Math.min((height - 16) / 1.98, width / (front ? 1.36 : 1.98));
		const originX = width * (front ? .5 : .68);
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

		if (front) {
			line([[-.66, 0, .17], [.66, 0, .17]], c.rule, 1);
		} else {
			line([[-.32, 0, 1.78], [-.32, 0, -.36]], c.rule, 1);
			line([[.29, 0, 1.78], [.29, 0, -.36]], c.rule, 1);
			for (const depth of [1.65, 1.18, .71, .24, -.23]) {
				line([[-.40, 0, depth], [.40, 0, depth]], c.rule, 1);
			}
			const rear = 1.59;
			const near = 1.43;
			shape([[-.15, .02, rear + .14], [.15, .02, rear + .14], [.15, .02, near - .12], [-.15, .02, near - .12]], c.rack, c.edge);
			shape([[-.063, 0, near], [.063, 0, near], [.063, 1.94, near], [-.063, 1.94, near]], c.rack, c.metal);
			shape([[.063, 0, near], [.063, 0, rear], [.063, 1.94, rear], [.063, 1.94, near]], c.edge, c.metal);
			shape([[-.063, 1.94, near], [.063, 1.94, near], [.063, 1.94, rear], [-.063, 1.94, rear]], c.rack, c.metal);
			for (let row = 1; row <= 25; row++) oval([0, row * .073, near - .002], .012, .012, c.metal);
			ctx.setLineDash([3, 4]);
			line([[0, 1.57, 1.28], [0, 1.57, .72]], c.metal, .8);
			ctx.setLineDash([]);
			shape([[-.088, 1.485, near - .014], [.088, 1.485, near - .014], [.088, 1.66, near - .014], [-.088, 1.66, near - .014]], c.edge, c.metal);
			oval(outlet, .047, .047, c.ink);
			oval(outlet, .026, .026, c.rack);
		}

		for (const side of [-1, 1]) {
			const far = !front && side === -1;
			const pants = far ? c.far : c.shoe;
			const shift = side === 1 ? .106 : -.075;
			const hip = [side * .109, .903, -.035];
			const knee = [side * .145, .475, shift + .071];
			const ankle = [side * .156, .079, shift];
			segment(hip, knee, .084, .053, pants);
			segment(knee, ankle, .054, .033, pants);
			segment([side * .157, .043, shift - .043], [side * .173, .038, shift + .132], .033, .032, c.ink);
		}

		const { arms, split } = pose(movement);
		function arm({ shoulder, elbow, hand }, far) {
			const skin = far ? c.far : c.skin;
			const sleeve = add(shoulder, scale(sub(elbow, shoulder), .29));
			segment(shoulder, elbow, .061, .043, skin);
			segment(elbow, hand, .044, .027, skin);
			segment(shoulder, sleeve, .070, .055, far ? c.far : c.ink);
		}
		if (!front) arm(arms[0], true);

		shape([[-.216, 1.423, -.032], [-.111, 1.47, -.022], [.111, 1.47, -.022], [.216, 1.423, -.032],
			[.182, 1.257, -.018], [.141, 1.083, -.036], [.164, .899, -.037],
			[-.164, .899, -.037], [-.141, 1.083, -.036], [-.182, 1.257, -.018]], c.ink);
		line([[-.119, .962, -.014], [.119, .962, -.014]], c.far, .8);
		segment([0, 1.436, -.014], [0, 1.548, .006], .061, .051, c.skin);
		oval([0, 1.61, .015], .094, .117, c.ink, front ? 0 : -.14);
		oval([0, 1.592, .044], .081, .093, c.skin, front ? 0 : -.15);
		if (front) {
			for (const side of [-1, 1]) {
				oval([side * .082, 1.594, .05], .014, .026, c.skin);
				line([[side * .022, 1.617, .09], [side * .041, 1.617, .086]], c.ink, 1);
			}
			line([[-.019, 1.56, .098], [.019, 1.56, .098]], c.metal, .85);
			arm(arms[0], false);
		} else {
			oval([-.015, 1.60, .037], .016, .023, c.far);
			shape([[0, 1.62, .112], [0, 1.593, .136], [0, 1.584, .106]], c.skin);
			line([[.006, 1.618, .095], [.006, 1.617, .11]], c.ink, 1);
		}
		arm(arms[1], false);

		if (!front) line([outlet, split], c.ink, Math.max(1.15, s * .011));
		for (const { hand } of arms) {
			line([split, hand], c.bg, Math.max(3.6, s * .042));
			line([split, hand], c.rope, Math.max(2.5, s * .027));
			oval(hand, .035, .036, c.ink);
			oval(hand, .022, .025, c.skin);
		}
		oval(split, .021, .021, c.rope);
	}

	function redraw() {
		const pull = Math.sin(Math.PI * progress) ** 2;
		for (const view of views) draw(view, pull);
	}

	function update(value) {
		progress = value;
		const phase = value === 0 ? 'Start' : value === 1 ? 'Rep complete' :
			Math.abs(value - .5) <= .07 ? 'Rope at face' : value < .5 ? 'Pull' : 'Return';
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
	update(0);
	stop();
})();
