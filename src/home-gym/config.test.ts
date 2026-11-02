import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHomeGym, INVENTORY, PLATE_COUNT, PLATE_TOTAL } from './config.ts';
import { HomeGymStorage, HOME_GYM_KEY } from './storage.ts';
import { BuilderStore } from '../state/builder-store.ts';
import { validateAssembly, resolveAssembly } from '../../rack-generator/assembly.ts';

const memory = () => { const data = new Map<string, string>(); return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => { data.set(k, v); } }; };
test('purchased Old School inventory is exactly 14 plates / 355 lb, independent of the unloaded starter bar', () => {
  const doc = createHomeGym();
  assert.equal(PLATE_COUNT, 14); assert.equal(PLATE_TOTAL, 355);
  assert.equal(doc.floorItems!.find(i => i.part === 'rep-colorado-bar')!.plates, undefined);
  assert.equal(doc.accessories.flatMap(a => a.plates ?? []).length, 0);
});
test('six 80-inch PR-5000 posts, 30-inch clear main bay, 16-inch clear storage bay', () => {
  const doc = createHomeGym(), rows = [...new Set(Object.values(doc.uprights).map(p => p.y))].sort((a, b) => a - b);
  assert.equal(doc.profileId, 'rep-pr-5000'); assert.equal(Object.keys(doc.uprights).length, 6);
  for (const p of Object.values(doc.uprights)) assert.equal(p.height ?? doc.rack.height, 80 * 25.4);
  assert.ok(Math.abs(rows[1] - rows[0] - doc.rack.tube - 30 * 25.4) < 1e-8);
  assert.ok(Math.abs(rows[2] - rows[1] - doc.rack.tube - 16 * 25.4) < 1e-8);
  assert.equal(doc.appearance!.frameColor, '#353739');
});
test('Ares is compatible with the selected six-post bay and rejects a mismatched rear bay', () => {
  const doc = createHomeGym();
  assert.equal(doc.systems![0].part, 'cable-ares2'); assert.equal(doc.systems![0].bay!.length, 6);
  assert.ok(resolveAssembly(doc).some(i => i.part === 'cable-ares2'));
  const invalid = structuredClone(doc);
  for (const p of Object.values(invalid.uprights)) if (p.y > 500) p.y += 100;
  assert.throws(() => validateAssembly(invalid), /16-inch rear bay/);
});
test('purchased variants and capacities agree with order SKUs and manufacturer upgrade rules', () => {
  const items = createHomeGym().floorItems!;
  assert.equal(items.filter(i => i.part === 'rep-quickdraw-dumbbell').length, 2);
  assert.equal(items.some(i => i.part.includes('pepin')), false);
  assert.equal(items.find(i => i.part === 'rep-ab-5200-2')!.params.post, 1);
  assert.equal(items.find(i => i.part === 'rep-ab-5200-2')!.params.pad, 0);
  assert.equal(items.find(i => i.part === 'rep-colorado-bar')!.params.finish, 0);
  assert.equal(INVENTORY.dumbbells.finalCapacity, 50);
  assert.equal(INVENTORY.dumbbells.basePounds + INVENTORY.dumbbells.tenPoundAddOns / INVENTORY.dumbbells.quantity * 10, 50);
  assert.equal(INVENTORY.ares.stackUpgrade, false); assert.equal(INVENTORY.ares.poundsPerStack, 260);
  const rollers = createHomeGym().accessories.filter(i => i.part === 'rep-leg-roller');
  assert.equal(rollers.length, 2); assert.ok(rollers.every(i => i.params.series === 0));
  assert.equal(INVENTORY.accessories.find(i => i.id === 'leg-rollers')!.sku, 'PRA-5712');
  assert.equal(INVENTORY.accessories.find(i => i.id === 'lifting-straps')!.quantity, 2);
  assert.equal(INVENTORY.accessories.find(i => i.id === 'rack-socket')!.sku, 'PRS-5000');
});
test('local save and JSON session import preserve room, poses, variants, plate loads and history', async () => {
  const storage = memory(), store = new BuilderStore(new HomeGymStorage(storage), true);
  await store.ready;
  store.updateFloor('floor-bench', { position: [425, 1725], rotation: Math.PI / 4 });
  store.setRoom({ right: 2600, height: 2850 });
  await store.save('Measured draft');
  const reopened = new BuilderStore(new HomeGymStorage(storage), true); await reopened.ready;
  assert.deepEqual(reopened.getSnapshot().doc, store.getSnapshot().doc);
  const imported = new BuilderStore(); await imported.ready; imported.importJSON(store.exportJSON());
  assert.deepEqual(imported.getSnapshot().doc, store.getSnapshot().doc);
  assert.deepEqual(JSON.parse(imported.exportJSON()), JSON.parse(store.exportJSON()));
  assert.ok(storage.getItem(HOME_GYM_KEY)); assert.equal(storage.getItem('bos-strength-configurations-v1'), null);
});
test('automatic draft restoration wins over the older named save', async () => {
  const storage = memory(), repository = new HomeGymStorage(storage), initial = await repository.read();
  const draft = createHomeGym(); draft.floorItems![0].position = [800, 2100];
  await repository.write({ ...initial, draft });
  const reopened = new BuilderStore(new HomeGymStorage(storage), true); await reopened.ready;
  assert.deepEqual(reopened.getSnapshot().doc.floorItems![0].position, [800, 2100]);
  assert.equal(reopened.getSnapshot().draftAvailable, false); assert.equal(reopened.getSnapshot().dirty, true);
});
test('invalid JSON never replaces the current design', async () => {
  const store = new BuilderStore(new HomeGymStorage(memory()), true); await store.ready;
  const before = store.exportJSON();
  assert.throws(() => store.importJSON('{"version":99}'));
  assert.equal(store.exportJSON(), before);
});

test('room uses the owner’s approximate 21 ft 6 in by 18 ft 6 in footprint', () => {
  const room = createHomeGym().room!;
  assert.ok(Math.abs(room.back + room.front - 258 * 25.4) < 1e-8);
  assert.ok(Math.abs(room.left + room.right - 222 * 25.4) < 1e-8);
  assert.equal(room.height, 2700, 'ceiling remains provisional');
});

test('old placeholder rooms upgrade without losing saved equipment edits or undo history', async () => {
  const storage = memory(), repository = new HomeGymStorage(storage), store = new BuilderStore(repository, true);
  await store.ready;
  store.setRoom({ left: 2400, right: 2400, back: 1800, front: 4200, height: 2850 });
  store.updateFloor('floor-bench', { position: [425, 1725] });
  await store.save('Existing layout');
  const previousEvents = JSON.parse(store.exportJSON()).timeline.events.length;
  const reopened = new BuilderStore(new HomeGymStorage(storage), true); await reopened.ready;
  assert.deepEqual(reopened.getSnapshot().doc.floorItems![0].position, [425, 1725]);
  assert.equal(reopened.getSnapshot().doc.room!.height, 2850);
  assert.equal(reopened.getSnapshot().doc.room!.left + reopened.getSnapshot().doc.room!.right, 5638.8);
  assert.equal(JSON.parse(reopened.exportJSON()).timeline.events.length, previousEvents + 1);
  await reopened.save('Existing layout');
  const again = new BuilderStore(new HomeGymStorage(storage), true); await again.ready;
  assert.deepEqual(JSON.parse(again.exportJSON()), JSON.parse(reopened.exportJSON()));
  again.history('undo');
  assert.equal(again.getSnapshot().doc.room!.left, 2400);
});

test('customized room footprints are not overwritten during the placeholder upgrade', async () => {
  const repository = new HomeGymStorage(memory()), initial = await repository.read();
  const custom = createHomeGym();
  custom.room = { ...custom.room!, left: 2500, right: 2500, back: 1800, front: 4400 };
  await repository.write({ ...initial, draft: custom });
  assert.deepEqual((await repository.read()).draft, custom);
});


test('checked-in starter imports as the current home gym without changing purchase facts', async () => {
  const store = new BuilderStore(); await store.ready;
  store.importJSON(readFileSync(new URL('../../home-gym.starter.json', import.meta.url), 'utf8'));
  assert.deepEqual(store.getSnapshot().doc, createHomeGym());
  const purchased = structuredClone(INVENTORY);
  store.updateFloor('floor-bench', { params: { ...store.getSnapshot().doc.floorItems![0].params, backrestAngle: 45, seatAngle: 20 } });
  const edited = structuredClone(store.getSnapshot().doc);
  edited.floorItems = [];
  store.commit(edited);
  assert.deepEqual(INVENTORY, purchased);
});

test('home storage never imports or overwrites upstream collection and legacy slots', async () => {
  const storage = memory();
  storage.setItem('bos-strength-configurations-v1', 'upstream collection');
  storage.setItem('bos-strength-assembly-v1', 'upstream legacy');
  const repository = new HomeGymStorage(storage);
  const initial = await repository.read();
  assert.deepEqual(initial.configs[0].doc, createHomeGym());
  await repository.write(initial);
  assert.equal(storage.getItem('bos-strength-configurations-v1'), 'upstream collection');
  assert.equal(storage.getItem('bos-strength-assembly-v1'), 'upstream legacy');
  assert.ok(storage.getItem(HOME_GYM_KEY));
});

test('placeholder recovery drafts migrate with poses and reversible history intact', async () => {
  const repository = new HomeGymStorage(memory());
  const store = new BuilderStore(repository, true); await store.ready;
  store.setRoom({ left: 2400, right: 2400, back: 1800, front: 4200, height: 2900 });
  store.updateFloor('floor-bench', { position: [900, 2200], rotation: Math.PI / 6 });
  const session = JSON.parse(store.exportJSON());
  await repository.write({ configs: [], activeId: null, draft: session.doc, draftTimeline: session.timeline });
  const restored = new BuilderStore(repository, true); await restored.ready;
  assert.equal(restored.getSnapshot().doc.room!.front, 4753.2);
  assert.equal(restored.getSnapshot().doc.room!.height, 2900);
  assert.deepEqual(restored.getSnapshot().doc.floorItems, store.getSnapshot().doc.floorItems);
  restored.history('undo');
  assert.deepEqual(restored.getSnapshot().doc, store.getSnapshot().doc);
});
