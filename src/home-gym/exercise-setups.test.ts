import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BuilderStore } from '../state/builder-store.ts';
import { HomeGymStorage, HOME_GYM_KEY } from './storage.ts';
import { createHomeGym } from './config.ts';
import { createExerciseWorkspace } from './exercise-setups.ts';
import { trolleyStations } from '../../rack-generator/cable-stations.ts';

const memory = () => { const data = new Map<string, string>(); return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } }; };
const start = async (storage = memory()) => { const store = new BuilderStore(new HomeGymStorage(storage), true); await store.ready; return { store, storage }; };
const bench = (store: BuilderStore) => store.getAppliedDoc().floorItems!.find(i => i.id === 'floor-bench')!;

test('workspace survives without named configurations or a recovery draft', async () => {
  const { store, storage } = await start();
  await store.saveExerciseSetup('My setup');
  await store.switchExerciseSetup(null);
  const saved = JSON.parse(storage.getItem(HOME_GYM_KEY)!);
  saved.configs = []; saved.activeId = null; saved.draft = null; delete saved.draftTimeline;
  storage.setItem(HOME_GYM_KEY, JSON.stringify(saved));
  const reloaded = await start(storage);
  assert.equal(reloaded.store.getSnapshot().exerciseWorkspace!.setups.at(-1)!.name, 'My setup');
});

test('examples change equipment and switching back restores exact normal document and history', async () => {
  const { store } = await start();
  store.updateFloor('floor-bench', { position: [250, 1800] });
  store.setRoom({ height: 2800 });
  const normal = JSON.parse(store.exportJSON());
  await store.switchExerciseSetup('example-incline');
  assert.equal(bench(store).params.backrestAngle, 45);
  assert.deepEqual(bench(store).position, [250, 1800]);
  assert.equal(store.getSnapshot().canUndo, false);
  store.updateFloor('floor-bench', { position: [600, 2100] });
  await store.switchExerciseSetup('example-high-cable');
  assert.equal(bench(store).params.backrestAngle, 0);
  assert.deepEqual(bench(store).position, [250, 1800]);
  assert.equal(store.getAppliedDoc().systems![0].params.trolley, 1690.6);
  await store.switchExerciseSetup('example-incline');
  assert.deepEqual(bench(store).position, [600, 2100]);
  await store.switchExerciseSetup(null);
  assert.deepEqual(JSON.parse(store.exportJSON()), normal);
});

test('active setup and edited poses survive reload without replacing normal room', async () => {
  const { store, storage } = await start();
  const normal = store.getAppliedDoc();
  await store.switchExerciseSetup('example-incline');
  store.updateFloor('floor-bench', { rotation: Math.PI / 4 });
  await store.flushStorage();
  const { store: reopened } = await start(storage);
  assert.equal(reopened.getSnapshot().exerciseWorkspace!.activeSetupId, 'example-incline');
  assert.equal(bench(reopened).rotation, Math.PI / 4);
  await reopened.switchExerciseSetup(null);
  assert.deepEqual(reopened.getAppliedDoc(), normal);
});

test('normal room updates flow through unchanged fields while setup overrides stay independent', async () => {
  const { store } = await start();
  await store.switchExerciseSetup('example-incline');
  store.updateFloor('floor-bench', { position: [500, 1900] });
  await store.switchExerciseSetup(null);
  store.setRoom({ height: 2900 });
  store.updateFloor('floor-bench', { rotation: 1, params: { ...bench(store).params, rail: 1 } });
  await store.switchExerciseSetup('example-incline');
  assert.equal(store.getAppliedDoc().room!.height, 2900);
  assert.equal(bench(store).rotation, 1);
  assert.equal(bench(store).params.rail, 1);
  assert.equal(bench(store).params.backrestAngle, 45);
  assert.deepEqual(bench(store).position, [500, 1900]);
});

test('setup mode rejects room and structural edits but permits mounting holes and cable settings', async () => {
  const { store } = await start();
  await store.switchExerciseSetup('example-incline');
  const before = store.getAppliedDoc();
  store.setRoom({ height: 3100 });
  assert.deepEqual(store.getAppliedDoc(), before);
  assert.match(store.getSnapshot().status, /Return to Normal room/);
  const removed = structuredClone(before); removed.floorItems = [];
  store.commit(removed);
  assert.deepEqual(store.getAppliedDoc(), before);
  const edited = structuredClone(before); edited.accessories[0].target.hole = 17; edited.systems![0].params.trolley = 1487.4;
  store.commit(edited);
  assert.equal(store.getAppliedDoc().accessories[0].target.hole, 17);
  assert.throws(() => store.importJSON(JSON.stringify(createHomeGym())), /Normal room/);
  await store.switchExerciseSetup(null);
  assert.equal(store.getAppliedDoc().accessories[0].target.hole, 15);
});

test('new setup is separate, and complete JSON backup restores normal, all setups and active history', async () => {
  const { store } = await start();
  await store.saveExerciseSetup('My test setup');
  store.updateFloor('floor-bench', { rotation: 0.5 });
  const backup = store.exportHomeGymJSON();
  const { store: imported } = await start();
  await imported.importHomeGymJSON(backup);
  assert.deepEqual(JSON.parse(imported.exportHomeGymJSON()), JSON.parse(backup));
  assert.equal(imported.getSnapshot().exerciseWorkspace!.setups.length, 3);
  await imported.switchExerciseSetup(null);
  assert.equal(bench(imported).rotation, 0);
});

test('failed storage switch leaves active scene and protected normal untouched', async () => {
  const storage = memory(), { store } = await start(storage);
  const before = store.exportHomeGymJSON();
  storage.setItem = () => { throw new Error('quota'); };
  await assert.rejects(store.switchExerciseSetup('example-incline'), /quota/);
  assert.equal(store.exportHomeGymJSON(), before);
  assert.equal(store.getSnapshot().setupBusy, false);
});

test('legacy home draft becomes normal without losing edits; examples seed only once', async () => {
  const storage = memory();
  const doc = createHomeGym(); doc.room!.height = 2840; doc.floorItems![0].position = [725, 1850];
  storage.setItem(HOME_GYM_KEY, JSON.stringify({ version: 2, configs: [], activeId: null, draft: doc }));
  const { store } = await start(storage);
  assert.deepEqual(store.getAppliedDoc(), doc);
  await store.switchExerciseSetup('example-high-cable');
  const { store: reopened } = await start(storage);
  assert.equal(reopened.getSnapshot().exerciseWorkspace!.setups.length, 2);
  await reopened.switchExerciseSetup(null);
  assert.deepEqual(reopened.getAppliedDoc(), doc);
});

test('missing equipment blocks a stale setup atomically but normal remains editable', async () => {
  const { store } = await start();
  const doc = store.getAppliedDoc(); doc.floorItems = doc.floorItems!.filter(i => i.id !== 'floor-bench'); store.commit(doc);
  await assert.rejects(store.switchExerciseSetup('example-incline'), /removed or replaced/);
  assert.deepEqual(store.getAppliedDoc(), doc);
  assert.equal(store.getSnapshot().exerciseWorkspace!.activeSetupId, null);
});

test('a press requires two distinct dumbbells even though the preset only changes the bench', async () => {
  const { store } = await start();
  const doc = store.getAppliedDoc(); doc.floorItems = doc.floorItems!.filter(i => i.id !== 'floor-quickdraw-right'); store.commit(doc);
  await assert.rejects(store.switchExerciseSetup('example-incline'), /removed or replaced/);
  assert.deepEqual(store.getAppliedDoc(), doc);
  assert.ok(!createExerciseWorkspace({ doc }).setups.some(s => s.id === 'example-incline'));
});

test('copying a press preserves its required equipment through save and reload', async () => {
  const { store, storage } = await start();
  await store.switchExerciseSetup('example-incline');
  await store.saveExerciseSetup('My incline press');
  const copiedId = store.getSnapshot().exerciseWorkspace!.activeSetupId!;
  await store.switchExerciseSetup(null);
  const doc = store.getAppliedDoc(); doc.floorItems = doc.floorItems!.filter(i => i.id !== 'floor-quickdraw-left'); store.commit(doc);
  await store.flushStorage();
  const { store: reopened } = await start(storage);
  await assert.rejects(reopened.switchExerciseSetup(copiedId), /removed or replaced/);
});

test('high cable uses an available rack station and does not flatten the normal bench', async () => {
  const doc = createHomeGym(); doc.floorItems![0].params.backrestAngle = 30;
  const workspace = createExerciseWorkspace({ doc });
  const high = workspace.setups.find(s => s.id === 'example-high-cable')!.doc;
  assert.equal(high.floorItems![0].params.backrestAngle, 30);
  assert.equal(high.systems![0].params.trolley, trolleyStations({ ...doc.rack, bore: doc.rack.holeDiameter }).at(-1));
});

test('malformed or mismatched backups do not alter the scene or existing stored data', async () => {
  const { store, storage } = await start();
  await store.switchExerciseSetup('example-incline');
  const before = store.exportHomeGymJSON(), stored = storage.getItem(HOME_GYM_KEY);
  const invalid = JSON.parse(before); invalid.workspace.setups[0].doc.room.height += 100;
  await assert.rejects(store.importHomeGymJSON(JSON.stringify(invalid)), /Normal room/);
  const mismatch = JSON.parse(before); mismatch.session.doc.floorItems[0].rotation = 1;
  await assert.rejects(store.importHomeGymJSON(JSON.stringify(mismatch)), /does not match/);
  assert.equal(store.exportHomeGymJSON(), before);
  assert.equal(storage.getItem(HOME_GYM_KEY), stored);
});

test('normal scene snapshots remain loadable and survive reload', async () => {
  const { store, storage } = await start();
  await store.save('First'); const first = store.getSnapshot().activeId!;
  store.updateFloor('floor-bench', { position: [100, 1200] });
  await store.save('Second', true);
  await store.load(first); await store.flushStorage();
  const { store: reopened } = await start(storage);
  assert.deepEqual(bench(reopened).position, [0, 1400]);
});
