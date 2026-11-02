import { test } from 'node:test';
import assert from 'node:assert/strict';
import Module from 'manifold-3d';
import { PARTS, S24_SIZE, EQUINOX_SIZE, NT_2450_SPEC, EVERLAST_BAG } from './floor-parts/home-equipment.ts';
import { definitions } from './parts/home-equipment.ts';
import { resolveBy, validateFloorParams, coerceFloorParams, floorOptions } from './floor-part.ts';
import { createAssembly, validateAssembly } from './assembly.ts';
import { addFloorItem, moveFloorGroup } from './floor-items.ts';
import { BUILD_BUDGET_MS } from './test-budget.ts';
import { buildEquinox } from './parts/equinox.ts';
const api = await Module(); api.setup();
test('Equinox bench matches published dimensions and interior surfaces do not overlap cabinet cores', () => {
  const parts = buildEquinox(api);
  try {
    const bench = parts.find(p => p.name === 'Bench seat')!.solid.boundingBox();
    assert.ok(Math.abs(bench.max[0] - bench.min[0] - 45.2 * 25.4) < .01);
    assert.ok(Math.abs(bench.max[2] - (4.8 + 19.5) * 25.4) < .01);
    const shells = parts.filter(p => ['Wall cores', 'Cabinet base and roof'].includes(p.name));
    const linings = parts.filter(p => /^(Interior boards|Floor and ceiling boards)/.test(p.name));
    for (const shell of shells) for (const lining of linings) {
      const overlap = shell.solid.intersect(lining.solid);
      try { assert.ok(overlap.volume() < .01, `${shell.name} overlaps ${lining.name}`); }
      finally { overlap.delete(); }
    }
  } finally { parts.forEach(p => p.solid.delete()); }
});
for (const part of PARTS) test(`${part.id}: geometry and placement survive supported settings`, () => {
  const variants = [part.defaults];
  for (const param of part.params) {
    const options = floorOptions(param, part.defaults);
    for (const value of new Set([options[0], options[options.length >> 1], options.at(-1)!])) variants.push(coerceFloorParams(part, { ...part.defaults, [param.key]: value }));
  }
  assert.deepEqual(validateFloorParams(part, {}), part.defaults);
  assert.throws(() => validateFloorParams(part, { unknown: 12 }));
  for (const param of part.params) {
    assert.throws(() => validateFloorParams(part, { [param.key]: -999 }));
    assert.doesNotThrow(() => validateFloorParams(part, coerceFloorParams(part, { ...part.defaults, [param.key]: -999 })));
  }
  for (const params of variants) {
    const started = performance.now();
    const solids = definitions.find(d => d.id === part.id)!.build(api, params);
    try {
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      for (const { solid } of solids) {
        assert.equal(solid.status(), 'NoError'); assert.ok(solid.volume() > 0);
        const b = solid.boundingBox();
        for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], b.min[i]); max[i] = Math.max(max[i], b.max[i]); }
      }
      const fp = resolveBy(part.footprint, params);
      const near = (actual: number, expected: number, label: string) => assert.ok(Math.abs(actual - expected) < 1, `${part.id} ${JSON.stringify(params)} ${label}: ${actual} vs ${expected}`);
      near(max[0] - min[0], fp.width, 'width'); near(max[1] - min[1], fp.depth, 'depth');
      near(min[0] + max[0], 0, 'center X'); near(min[1] + max[1], 0, 'center Y');
      near(min[2], params.bottomHeight ?? 0, 'floor gap');
      if (part.id === 'nordictrack-s24') near(max[2], S24_SIZE.height, 'height');
      if (part.id === 'sun-home-equinox-2') near(max[2], EQUINOX_SIZE.height, 'height');
      if (part.id === 'nordictrack-commercial-2450' && !params.pose) near(max[2], NT_2450_SPEC.H, 'height');
      if (part.id === 'everlast-heavy-bag') {
        const body = solids.find(s => s.name === 'Bag body')!.solid.boundingBox();
        near(body.max[2] - body.min[2], params.length, 'body length');
        near(max[2], params.mountHeight, 'ceiling mount');
        assert.ok(solids.some(s => s.name === 'Red lettering' && s.color === '#c8102e'));
      }
      assert.ok(solids.reduce((n, s) => n + s.solid.numTri(), 0) < 80000);
      assert.ok(performance.now() - started < BUILD_BUDGET_MS);
    } finally { solids.forEach(s => s.solid.delete()); }
  }
  const doc = addFloorItem(createAssembly(), part.id);
  moveFloorGroup(doc.floorItems!, [1600, 2200], Math.PI / 2);
  assert.deepEqual(validateAssembly(JSON.parse(JSON.stringify(doc))), doc);
});

test('Everlast defaults use the owner-confirmed body dimensions', () => {
  assert.equal(EVERLAST_BAG.defaults.diameter, 355.6);
  assert.equal(EVERLAST_BAG.defaults.length, 1099.82);
});

test('2450 has a 22 × 60 inch belt and folds the deck without lifting the console', () => {
  const definition = definitions.find(d => d.id === 'nordictrack-commercial-2450')!;
  const down = definition.build(api, { pose: 0 }), folded = definition.build(api, { pose: 1 });
  const bounds = (parts: typeof down, name: string) => parts.find(p => p.name === name)!.solid.boundingBox();
  try {
    const belt = bounds(down, 'Running belt');
    assert.ok(Math.abs(belt.max[0] - belt.min[0] - 558.8) < .1);
    assert.ok(Math.abs(belt.max[1] - belt.min[1] - 1524) < .1);
    const raised = bounds(folded, 'Running belt');
    assert.ok(raised.max[2] > belt.max[2] + 1000);
    assert.ok(raised.max[1] - raised.min[1] < 1000);
    const consoleDown = bounds(down, 'Console'), consoleUp = bounds(folded, 'Console');
    assert.deepEqual([consoleUp.min[2], consoleUp.max[2]], [consoleDown.min[2], consoleDown.max[2]]);
    // The tray floors sit below the console rim, leaving usable recesses.
    assert.ok(bounds(down, 'Accessory tray liners').max[2] < consoleDown.max[2] - 20);
    assert.ok(bounds(down, 'Fan grille').max[2] < bounds(down, 'Display bezel').min[2], 'fan sits below the screen');
  } finally { [...down, ...folded].forEach(p => p.solid.delete()); }
});

test('bag height adjustment extends suspension while the body and ceiling plate retain their shapes', () => {
  const definition = definitions.find(d => d.id === 'everlast-heavy-bag')!;
  const low = definition.build(api, EVERLAST_BAG.defaults);
  const high = definition.build(api, { ...EVERLAST_BAG.defaults, mountHeight: 3000 });
  try {
    const part = (parts: typeof low, name: string) => parts.find(p => p.name === name)!.solid;
    assert.deepEqual(part(low, 'Bag body').boundingBox(), part(high, 'Bag body').boundingBox());
    assert.ok(Math.abs(part(low, 'Spider mounting plate').volume() - part(high, 'Spider mounting plate').volume()) < .01);
    const lo = part(low, 'Spider mounting plate').boundingBox(), hi = part(high, 'Spider mounting plate').boundingBox();
    assert.ok(Math.abs(hi.max[2] - lo.max[2] - 300) < .01);
    assert.ok(part(high, 'Adjustable suspension chain').boundingBox().max[2] > part(low, 'Adjustable suspension chain').boundingBox().max[2] + 290);
    // A central opening is real geometry, not a dark decal covering a solid plate.
    const probe = api.Manifold.cube([100, 100, 20], true).translate([0, 0, lo.max[2] - 4]);
    const overlap = part(low, 'Spider mounting plate').intersect(probe);
    try { assert.equal(overlap.volume(), 0); } finally { overlap.delete(); probe.delete(); }
  } finally { [...low, ...high].forEach(p => p.solid.delete()); }
});

test('S24 inner handlebar bridge joins the outer grips', () => {
  const parts = definitions.find(d => d.id === 'nordictrack-s24')!.build(api, {});
  try {
    const bridge = parts.find(p => p.name === 'Inner handlebar bridge')!.solid;
    const grips = parts.find(p => p.name === 'Handlebar')!.solid;
    const intersection = bridge.intersect(grips);
    try { assert.ok(intersection.volume() > 100, 'bridge must physically join the handlebar'); }
    finally { intersection.delete(); }
  } finally { parts.forEach(p => p.solid.delete()); }
});

test('S24 screen support stays behind the display glass', () => {
  const parts = definitions.find(d => d.id === 'nordictrack-s24')!.build(api, {});
  try {
    const mast = parts.find(p => p.name === 'Screen mast')!.solid;
    for (const name of ['Glossy display glass', 'Speaker and fan strip', 'Fan grille']) {
      const face = parts.find(p => p.name === name)!.solid;
      const overlap = mast.intersect(face);
      try { assert.equal(overlap.volume(), 0, name); } finally { overlap.delete(); }
    }
  } finally { parts.forEach(p => p.solid.delete()); }
});
