import { panelPrefs } from '../components/MobileShell/shell-state.ts';
import { floorPart } from '../../rack-generator/floor-registry.ts';
import { ExerciseSetupsPanel } from './ExerciseSetupsPanel.tsx';
import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import type { BuilderStore } from '../state/builder-store.ts';
import { useStoreSelector } from '../state/use-store.ts';
import { roomOf } from '../../rack-generator/wall-items.ts';
import { ASSUMPTIONS, INVENTORY, INVENTORY_PROVENANCE, PLATE_COUNT, PLATE_TOTAL, ROOM_SIZE_NOTE } from './config.ts';

export function HomeGymPanel({ store }: { store: BuilderStore }) {
  const doc = useStoreSelector(store, s => s.doc);
  const room = roomOf(doc);
  const exerciseActive = useStoreSelector(store, state => !!state.exerciseWorkspace?.activeSetupId);
  const setupBusy = useStoreSelector(store, state => state.setupBusy);
  const [message, setMessage] = useState('');
  const inspect = (id: string) => { store.select(id); };
  return <section className="home-gym-panel" aria-label="My gym inventory">
    <h1>My home gym</h1>
    <p className="home-intro">Your equipment. A layout to refine.</p>
    <ExerciseSetupsPanel store={store} />
    <div className="home-provisional"><strong>{ROOM_SIZE_NOTE}</strong><span>Adjust equipment positions to match your room.</span></div>
    <form className="home-room" key={`${room.left + room.right}-${room.back + room.front}-${room.height}`} onSubmit={e => {
      e.preventDefault(); const data = new FormData(e.currentTarget);
      const width = Number(data.get('width')), length = Number(data.get('length')), height = Number(data.get('height'));
      store.act(() => store.setRoom({ left: width * room.left / (room.left + room.right), right: width * room.right / (room.left + room.right), back: length * room.back / (room.back + room.front), front: length * room.front / (room.back + room.front), height }));
      setMessage(store.getSnapshot().error ? store.getSnapshot().status : 'Room dimensions updated locally.');
    }}>
      <fieldset className="home-room-inputs" disabled={exerciseActive || setupBusy}>
        <label>Length (mm)<input name="length" type="number" min="2400" max="20000" step="0.1" required defaultValue={room.back + room.front} /></label>
        <label>Width (mm)<input name="width" type="number" min="1200" max="30000" step="0.1" required defaultValue={room.left + room.right} /></label>
        <label>Ceiling (mm)<input name="height" type="number" min="2100" max="6000" step="1" required defaultValue={room.height} /></label>
      </fieldset>
      <button type="submit" disabled={exerciseActive || setupBusy}>Apply room dimensions</button>
      {exerciseActive && <p className="home-help">Return to Default to edit the room.</p>}
      {message && <p role="status">{message}</p>}
    </form>
    <p className="home-help">Select equipment to inspect. Drag to move; R rotates. On touch, long-press to move. Use Top for planning.</p>
    <h2>Purchased equipment</h2>
    <p className="home-help">{INVENTORY_PROVENANCE}</p>
    <ul aria-label="Purchased inventory">
      <li>REP PR-5000 · {INVENTORY.rack.posts} posts · {INVENTORY.rack.uprightInches}″ uprights · {INVENTORY.rack.mainBayInches}″ + {INVENTORY.rack.rearBayInches}″ bays · metallic black</li>
      <li>REP Ares 2.0 · 80″ / 30″ / six-post package · two {INVENTORY.ares.poundsPerStack} lb stacks · {INVENTORY.ares.pulleyRatio}:1 ratio</li>
      <li>REP AB-5200 2.0 · adjustable post · {INVENTORY.bench.pad} · {INVENTORY.bench.frame} frame and rails</li>
      <li>REP QuickDraw × {INVENTORY.dumbbells.quantity} · {INVENTORY.dumbbells.finalCapacity} lb capacity each</li>
      <li>REP Colorado · {INVENTORY.bar.kilograms} kg · {INVENTORY.bar.finish}</li>
    </ul>
    <p className="home-help">Purchases remain listed when scene items are removed or changed. Added scene items do not become purchases.</p>
    <p><b>REP Old School Iron · {PLATE_COUNT} plates · {PLATE_TOTAL} lb purchased</b><br />6 × 45; 2 each × 25, 10, 5, 2.5 lb.<br /><small>Purchase inventory is separate from the bar’s selected load.</small></p>
    <p><b>QuickDraw add-ons</b><br />Four 10-lb add-ons: two per 30-lb dumbbell, giving 50 lb each.</p>
    <details><summary>Accessories & model coverage</summary><ul>{INVENTORY.accessories.map(a => <li key={a.name}><b>{a.name}</b><p>{a.note}</p>{'model' in a && <Link to="/parts/$partId" params={{ partId: a.model }}>Inspect existing model ↗</Link>}</li>)}</ul></details>
    <h2>Additional owned equipment</h2>
    <ul aria-label="Additional owned equipment">{INVENTORY.additionalEquipment.map(item => <li key={item.id}><b>{item.name}</b><p>{item.note}</p><small>{item.source}</small><p><button type="button" disabled={exerciseActive || setupBusy} onClick={() => { store.startPlacement(item.model); panelPrefs.set({ ...panelPrefs.get(), left: false, right: false }); }}>Add to layout</button>{' '}<Link to="/parts/$partId" params={{ partId: item.model }}>Preview model ↗</Link></p></li>)}</ul>
    {exerciseActive && <p className="home-help">Return to Default to add equipment.</p>}
    <h2>Current room layout</h2>
    <div className="home-equipment">
      <button disabled={!doc.uprights['front-left']} onClick={() => inspect('front-left')}><b>Rack layout</b><span>{Object.keys(doc.uprights).length} posts · {doc.profileId}</span><small>Inspect current components and placement</small></button>
      {doc.systems?.filter(s => s.part === 'cable-ares2').map(s => <button key={s.id} onClick={() => inspect(s.id)}><b>REP Ares 2.0</b><span>80″ / 30″ / six-post package</span><small>Current model: {s.params.upgrade ? '310 lb upgraded' : '260 lb standard'} per stack</small></button>)}
      {doc.floorItems?.map(item => <button key={item.id} onClick={() => inspect(item.id)}>
        <b>{item.part === 'rep-ab-5200-2' ? 'REP AB-5200 2.0' : item.part === 'rep-quickdraw-dumbbell' ? 'REP QuickDraw' : item.part === 'rep-colorado-bar' ? 'REP Colorado · 20 kg' : floorPart(item.part)?.name ?? item.part}</b>
        <span>{item.part === 'rep-ab-5200-2' ? 'Current bench configuration · inspect angles and options' : item.part === 'rep-quickdraw-dumbbell' ? `Capacity: ${item.params.set} lb · selected: ${item.params.weight} lb` : item.part === 'rep-colorado-bar' ? 'Current bar configuration · inspect finish and plate loads' : 'Added to layout'}</span>
        <small>Position · {Math.round(item.position[0])}, {Math.round(item.position[1])} mm · {Math.round(item.rotation * 180 / Math.PI)}°</small>
      </button>)}
    </div>
    <details><summary>Model and layout notes</summary><ul>{ASSUMPTIONS.map(a => <li key={a}>{a}</li>)}</ul></details>
    <p className="home-credit">Adapted from Wes Bos’s BOS STRENGTH editor. Independent equipment reconstructions; trademarks belong to their owners. Layouts autosave to data/home-gym.json in the repo; export JSON for an extra backup.</p>
  </section>;
}
