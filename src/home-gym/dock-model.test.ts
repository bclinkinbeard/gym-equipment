import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BuilderStore } from '../state/builder-store.ts';
import { HomeGymStorage } from './storage.ts';
import { dockTargets, dockParameters, selectedDockTarget, setDockParameter, setupCards } from './dock-model.ts';

async function start(storage = new Map<string, string>()) {
  const store = new BuilderStore(new HomeGymStorage({ getItem: k => storage.get(k) ?? null, setItem: (k, v) => { storage.set(k, v); } }), true);
  await store.ready;
  return { store, storage };
}

test('dock edits rebuild document parameters and persist in their setup without changing normal', async () => {
  const { store, storage } = await start();
  const normal = store.getAppliedDoc();
  const bench = dockTargets(normal).find(t => t.kind === 'bench')!;
  const cable = dockTargets(normal).find(t => t.kind === 'cable')!;
  await store.switchExerciseSetup('example-incline');
  store.select(bench.id);
  assert.equal(selectedDockTarget(store.getSnapshot())?.id, bench.id);
  setDockParameter(store, bench.id, 'backrestAngle', 60);
  setDockParameter(store, bench.id, 'seatAngle', 20);
  const changed = store.getAppliedDoc().floorItems!.find(i => i.id === bench.id)!;
  assert.equal(changed.params.backrestAngle, 60);
  assert.equal(changed.params.seatAngle, 20);
  const { backrestAngle, seatAngle, ...other } = changed.params;
  const { backrestAngle: a, seatAngle: b, ...originalOther } = normal.floorItems!.find(i => i.id === bench.id)!.params;
  assert.deepEqual(other, originalOther);
  await store.switchExerciseSetup('example-high-cable');
  const high = dockParameters(store.getAppliedDoc(), cable)[0].options.at(-1)!;
  setDockParameter(store, cable.id, 'trolley', high);
  assert.equal(store.getAppliedDoc().systems!.find(s => s.id === cable.id)!.params.trolley, high);
  await store.flushStorage();
  const { store: reopened } = await start(storage);
  assert.equal(reopened.getSnapshot().exerciseWorkspace!.activeSetupId, 'example-high-cable');
  assert.equal(dockParameters(reopened.getAppliedDoc(), cable)[0].value, high);
  await reopened.switchExerciseSetup('example-incline');
  assert.equal(dockParameters(reopened.getAppliedDoc(), bench)[0].value, 60);
  await reopened.switchExerciseSetup(null);
  assert.deepEqual(reopened.getAppliedDoc(), normal);
});

test('dock uses capabilities and engine-supported values for imported instance IDs', async () => {
  const { store } = await start();
  const doc = store.getAppliedDoc();
  const bench = doc.floorItems!.find(i => i.params.backrestAngle !== undefined)!;
  bench.id = 'floor-imported-bench';
  doc.systems![0].id = 'system-imported-ares';
  store.commit(doc);
  assert.deepEqual(dockTargets(store.getAppliedDoc()).map(t => t.id), ['floor-imported-bench', 'system-imported-ares']);
  setDockParameter(store, bench.id, 'backrestAngle', 30);
  assert.equal(store.getAppliedDoc().floorItems!.find(i => i.id === bench.id)!.params.backrestAngle, 30);
  const before = store.getAppliedDoc();
  assert.throws(() => setDockParameter(store, bench.id, 'backrestAngle', 31), /supported/);
  assert.throws(() => setDockParameter(store, 'system-imported-ares', 'trolley', 123), /supported/);
  assert.deepEqual(store.getAppliedDoc(), before);
});

test('setup card summaries reflect actual saved settings and normal inheritance', async () => {
  const { store } = await start();
  await store.switchExerciseSetup('example-incline');
  setDockParameter(store, 'floor-bench', 'backrestAngle', 60);
  assert.match(setupCards(store.getSnapshot()).find(c => c.id === 'example-incline')!.summary, /Backrest 60°/);
  await store.switchExerciseSetup(null);
  assert.match(setupCards(store.getSnapshot()).find(c => c.id === 'example-incline')!.summary, /Backrest 60°/);
  assert.equal(setupCards(store.getSnapshot())[0].name, 'Normal room');
});
