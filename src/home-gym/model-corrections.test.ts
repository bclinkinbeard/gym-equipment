import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHomeGym } from './config.ts';
import { HomeGymStorage, HOME_GYM_KEY, HOME_GYM_MODEL_BACKUP_KEY } from './storage.ts';
import { createExerciseWorkspace, applyExerciseSetup } from './exercise-setups.ts';
import { correctOwnedModels, correctSavedSetup } from './model-corrections.ts';
import { cleanDocument, DocumentHistory, parseSession } from '../state/history.ts';

const memory = () => { const data = new Map<string, string>(); return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } }; };
function legacyDoc() {
  const doc = createHomeGym();
  for (const roller of doc.accessories.filter(i => i.part === 'rep-leg-roller')) { roller.part = 'rep-leg-roller-2'; roller.params = {}; }
  return doc;
}
function legacyWorkspace() {
  const normal = legacyDoc(), workspace = createExerciseWorkspace({ doc: normal });
  for (const setup of workspace.setups) delete setup.requiredEquipment;
  const high = workspace.setups.find(s => s.id === 'example-high-cable')!;
  high.doc.systems![0].params.trolley = 1487.4;
  high.note = 'Example: cable trolley at 1487.4 mm, bench flat. Handle choice and working position are not specified.';
  return workspace;
}

test('migration backs up exact saved bytes, corrects all layout copies and preserves poses, loads and history', async () => {
  const storage = memory(), doc = legacyDoc(), history = new DocumentHistory(doc);
  doc.floorItems![0].position = [415, 1785];
  doc.accessories.find(a => a.id === 'accessory-10')!.target.hole = 13;
  doc.floorItems!.find(i => i.id === 'floor-colorado')!.plates = { both: ['rep-old-school:45'] };
  doc.accessories.push({ ...structuredClone(doc.accessories.find(a => a.id === 'accessory-11')!), id: 'accessory-99' });
  history.append(doc);
  const workspace = createExerciseWorkspace({ doc, timeline: history.data });
  const raw = JSON.stringify({ version: 2, configs: [{ id: 'saved', name: 'My layout', doc, timeline: history.data }], activeId: 'saved', draft: doc, draftTimeline: history.data, exerciseWorkspace: workspace }, null, 2);
  storage.setItem(HOME_GYM_KEY, raw);
  const repository = new HomeGymStorage(storage), updated = await repository.read();
  assert.equal(storage.getItem(HOME_GYM_MODEL_BACKUP_KEY), raw);
  for (const layout of [updated.draft!, updated.configs[0].doc, updated.exerciseWorkspace!.normal.doc, ...updated.exerciseWorkspace!.setups.flatMap(s => [s.base, s.doc])]) {
    assert.equal(layout.accessories.find(a => a.id === 'accessory-10')!.part, 'rep-leg-roller');
    assert.equal(layout.accessories.find(a => a.id === 'accessory-10')!.target.hole, 13);
    assert.equal(layout.accessories.find(a => a.id === 'accessory-99')!.part, 'rep-leg-roller-2');
    assert.deepEqual(layout.floorItems![0].position, [415, 1785]);
    assert.deepEqual(layout.floorItems!.find(i => i.id === 'floor-colorado')!.plates, { both: ['rep-old-school:45'] });
  }
  const session = parseSession({ format: 'bos-strength-session', version: 1, doc: updated.draft, timeline: updated.draftTimeline });
  const corrected = new DocumentHistory(session.doc, session.timeline);
  assert.equal(corrected.data.events.length, history.data.events.length + 1);
  corrected.undo(); assert.deepEqual(corrected.seek(corrected.data.applied), cleanDocument(doc));
  const persisted = storage.getItem(HOME_GYM_KEY);
  assert.deepEqual(await repository.read(), updated);
  assert.equal(storage.getItem(HOME_GYM_KEY), persisted, 'second load does not add migrations');
  assert.equal(storage.getItem(HOME_GYM_MODEL_BACKUP_KEY), raw);
});

test('an active untouched high-cable example migrates its setup and draft together', async () => {
  const storage = memory(), workspace = legacyWorkspace(); workspace.activeSetupId = 'example-high-cable';
  const draft = applyExerciseSetup(workspace.normal.doc, workspace.setups[1]);
  storage.setItem(HOME_GYM_KEY, JSON.stringify({ version: 2, configs: [], activeId: null, draft, exerciseWorkspace: workspace }));
  const updated = await new HomeGymStorage(storage).read();
  assert.equal(updated.draft!.systems![0].params.trolley, 1690.6);
  assert.deepEqual(updated.draft, applyExerciseSetup(updated.exerciseWorkspace!.normal.doc, updated.exerciseWorkspace!.setups[1]));
  assert.equal(updated.exerciseWorkspace!.setups[0].requiredEquipment!.length, 3);
});

test('a customized high-cable example keeps its own trolley, bench and floor settings', () => {
  const setup = legacyWorkspace().setups[1];
  setup.doc.systems![0].params.trolley = 1284.2;
  setup.doc.floorItems![0].params.backrestAngle = 20;
  setup.doc.floorItems![0].position = [500, 2000];
  const updated = correctSavedSetup(setup);
  assert.equal(updated.doc.systems![0].params.trolley, 1284.2);
  assert.deepEqual(updated.doc.floorItems, setup.doc.floorItems);
});

test('failed backup leaves the original collection untouched', async () => {
  const raw = JSON.stringify({ version: 2, configs: [], activeId: null, draft: legacyDoc() });
  const data = new Map([[HOME_GYM_KEY, raw]]);
  const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: () => { throw new Error('quota'); } };
  await assert.rejects(new HomeGymStorage(storage).read(), /quota/);
  assert.equal(data.get(HOME_GYM_KEY), raw);
});

test('an unrelated PR-5000 configuration can keep the newer roller with overlapping instance IDs', () => {
  const doc = legacyDoc(); doc.floorItems = [];
  assert.deepEqual(correctOwnedModels(doc), doc);
});
