/** Browser regression using real React controls and store, with no repository writes.
 * On the Vite /scripts/thumbnails.html harness, run with agent-browser eval:
 *   (async () => (await import('/e2e/drag-history.browser.tsx')).runDragHistoryRegression())()
 */
import { act, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BuilderStore } from '../src/state/builder-store.ts';
import { HomeGymDock } from '../src/home-gym/HomeGymDock.tsx';
import { InspectorPanel } from '../src/components/Inspector/InspectorPanel.tsx';
import { NumericControl } from '../src/components/NumericControl.tsx';
import { createAssembly } from '../rack-generator/assembly.ts';
import { addFloorItem } from '../rack-generator/floor-items.ts';

function equal(actual: unknown, expected: unknown, message: string) {
  if (JSON.stringify(actual) !== JSON.stringify(expected))
    throw Error(`${message}: expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`);
}

export async function runDragHistoryRegression() {
  const environment = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };
  const previous = environment.IS_REACT_ACT_ENVIRONMENT;
  environment.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  const store = new BuilderStore({ getItem: () => null, setItem() {} });
  await store.ready;
  const doc = addFloorItem(addFloorItem(createAssembly(), 'rep-ab-5200-2'), 'everlast-heavy-bag');
  store.commit(doc); store.clearHistory();
  const [bench, bag] = doc.floorItems!;
  store.select(bench.id);
  try {
    await act(async () => root.render(<StrictMode>
      <HomeGymDock store={store} hidden={false} onAdvanced={() => {}} />
      <InspectorPanel store={store} />
    </StrictMode>));
    for (const [previousSelection, item] of [[bench.id, bag], [null, bench], [bag.id, bench], [bench.id, bench]] as const) {
      await act(async () => { store.select(previousSelection); store.clearHistory(); });
      const position = () => store.getSnapshot().doc.floorItems!.find(entry => entry.id === item.id)!.position;
      const original = [...position()];
      // Same ordering as the scene's pointerdown: selection changes, then the drag
      // begins synchronously, before React cleans up the previous item's controls.
      await act(async () => { store.select(item.id); store.beginGesture(); });
      for (const offset of [25, 75, 150]) {
	await act(async () => store.updateFloor(item.id, { position: [original[0] + offset, original[1]] }));
      }
      await act(async () => store.endGesture());
      await act(async () => store.history('undo'));
      equal(position(), original, 'One undo must return a dragged item to its starting position after selection changes');
      equal(store.getSnapshot().canUndo, false, 'The drag must contribute exactly one undo entry');
      await act(async () => store.history('redo'));
      const moved = [original[0] + 150, original[1]];
      equal(position(), moved, 'One redo must restore the complete drag');

      // A second drag stays independent; an accidental click adds no entry.
      await act(async () => { store.beginGesture(); store.endGesture(); store.beginGesture(); });
      await act(async () => store.updateFloor(item.id, { position: [original[0] + 200, original[1]] }));
      await act(async () => store.updateFloor(item.id, { position: [original[0] + 250, original[1]] }));
      await act(async () => store.endGesture());
      await act(async () => store.history('undo'));
      equal(position(), moved, 'Undo must reverse only the second drag');
      await act(async () => store.history('undo'));
      equal(position(), original, 'The first drag remains independently undoable');
      equal(store.getSnapshot().canUndo, false, 'Clicks must not add undo steps');

      await act(async () => { store.beginGesture(); store.updateFloor(item.id, { position: [original[0] + 50, original[1]] }); });
      await act(async () => store.cancelGesture());
      equal(position(), original, 'Escape must restore the drag start');
      equal(store.getSnapshot().canUndo, false, 'A canceled drag must not add history');
    }
    // An active numeric edit still finishes on unmount, so the following edit
    // cannot accidentally join it after tightening the cleanup guard.
    await act(async () => root.render(<NumericControl label="Test position" value={0}
      onGestureStart={store.beginGesture} onGestureEnd={store.endGesture}
      onValue={x => store.updateFloor(bag.id, { position: [x, bag.position[1]] })} />));
    await act(async () => store.clearHistory());
    await act(async () => container.querySelector<HTMLInputElement>('input[type="number"]')!.focus());
    await act(async () => store.updateFloor(bag.id, { position: [300, bag.position[1]] }));
    await act(async () => root.render(null));
    await act(async () => store.updateFloor(bag.id, { position: [400, bag.position[1]] }));
    await act(async () => store.history('undo'));
    equal(store.getSnapshot().doc.floorItems!.find(item => item.id === bag.id)!.position,
      [300, bag.position[1]], 'Unmount must still finalize an active numeric edit');
    return 'PASS: four selection paths, one-step undo/redo, independent drags, clicks, cancellation and active-input cleanup';
  } finally {
    await act(async () => root.unmount());
    await store.flushStorage();
    container.remove();
    environment.IS_REACT_ACT_ENVIRONMENT = previous;
  }
}
