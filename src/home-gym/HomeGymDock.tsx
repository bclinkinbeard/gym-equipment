import { useState } from 'react';
import type { BuilderStore } from '../state/builder-store.ts';
import { shallowEqual, useStoreSelector } from '../state/use-store.ts';
import { NumericControl } from '../components/NumericControl.tsx';
import { dockParameters, selectedDockTarget, setDockParameter, setupCards } from './dock-model.ts';

export function HomeGymDock({ store, onAdvanced }: { store: BuilderStore; onAdvanced: () => void }) {
  const state = useStoreSelector(store, s => ({ doc: s.doc, definitions: s.definitions, exerciseWorkspace: s.exerciseWorkspace, selection: s.selection, resolved: s.resolved, setupBusy: s.setupBusy, locked: s.locked, inputRevision: s.inputRevision, placing: s.placing }), shallowEqual);
  const [error, setError] = useState('');
  const target = selectedDockTarget(state), workspace = state.exerciseWorkspace;
  const selected = state.selection.length > 0;
  const selectedPart = state.resolved.find(part => part.id === state.selection[0]);
  const selectedName = state.definitions.find(part => part.id === selectedPart?.part)?.name.replace(/^BOS STRENGTH\s*/, '') ?? 'Equipment';
  const activeName = workspace?.setups.find(s => s.id === workspace.activeSetupId)?.name ?? 'Normal room';
  const item = target?.kind === 'bench' ? state.doc.floorItems?.find(i => i.id === target.id) : undefined;
  const disabled = state.setupBusy || !!target && state.locked.includes(target.id);
  async function switchSetup(id: string | null) {
    setError('');
    try { await store.switchExerciseSetup(id); } catch (e) { setError((e as Error).message); }
  }
  return <section className={`home-dock${selected ? ' home-dock-editing' : ''}`} aria-label="Contextual dock" aria-busy={state.setupBusy}>
    {selected ? <>
      <div className="home-dock-head">
        <div className="home-dock-title"><button type="button" className="home-quiet" onClick={() => store.select(null)} aria-label="Back to setups"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5-7 7 7 7M3 12h18" /></svg>Setups</button><h2>{target?.name ?? (state.selection.length > 1 ? `${state.selection.length} items` : selectedName)}</h2><span>{activeName}</span></div>
        <div className="home-dock-actions">
          {item && <details className="home-position" key={`${item.id}-${state.inputRevision}`}><summary>Position</summary><div className="home-position-popover">
            {([0, 1] as const).map(axis => <label key={axis}>{axis === 0 ? 'X' : 'Z'} (mm)<NumericControl showSlider={false} label={`Bench ${axis === 0 ? 'X' : 'Z'} position`} value={item.position[axis]} min={-15000} max={15000} step={25} disabled={disabled || !!item.cradle} onGestureStart={store.beginGesture} onGestureEnd={store.endGesture} onValue={value => store.act(() => { const current = store.getSnapshot().doc.floorItems!.find(i => i.id === item.id)!; const position: [number, number] = [...current.position]; position[axis] = value; store.updateFloor(item.id, { position }); })} /></label>)}
            <label>Rotation (°)<NumericControl showSlider={false} label="Bench rotation" value={Math.round(item.rotation * 180 / Math.PI * 1000) / 1000} min={-180} max={180} step={15} disabled={disabled || !!item.cradle} onGestureStart={store.beginGesture} onGestureEnd={store.endGesture} onValue={value => store.act(() => store.updateFloor(item.id, { rotation: value * Math.PI / 180 }))} /></label>
          </div></details>}
          {target && <button type="button" className="home-quiet" onClick={onAdvanced}>More settings</button>}
        </div>
      </div>
      {target ? <fieldset className={`home-dock-controls ${target.kind === 'cable' ? 'home-cable-controls' : ''}`} disabled={disabled}>
        {dockParameters(state.doc, target).map(parameter => <div className="home-dock-control" key={parameter.key}>
          <label><span>{parameter.label}</span><select aria-label={`${parameter.label} — all values`} value={parameter.value} onChange={e => store.act(() => setDockParameter(store, target.id, parameter.key, Number(e.target.value)))}>{parameter.options.map(value => <option key={value} value={value}>{parameter.format(value)}</option>)}</select></label>
          <div className="home-segments" role="group" aria-label={`${parameter.label} presets`}>{parameter.presets.map((value, index) => <button type="button" key={value} aria-pressed={parameter.value === value} title={parameter.format(value)} onClick={() => store.act(() => setDockParameter(store, target.id, parameter.key, value))}>{target.kind === 'cable' ? ['Low', 'Mid', 'High'][index] : parameter.format(value)}</button>)}</div>
        </div>)}
      </fieldset> : <div className="home-dock-fallback"><button type="button" onClick={onAdvanced}>Open equipment settings</button><span>Mounting, safeties, placement, and part options</span></div>}
    </> : <div className="home-setup-cards">{setupCards(state).map(card => <button type="button" key={card.id ?? 'normal'} disabled={state.setupBusy || !!state.placing} aria-pressed={workspace?.activeSetupId === card.id} title={card.error || undefined} onClick={() => void switchSetup(card.id)}>
      <span className="home-card-title">{card.name}<span className="home-card-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg></span></span>{card.summary && <span className="home-card-summary">{card.summary}</span>}
    </button>)}</div>}
    {error && <p className="home-dock-error" role="alert">{error}</p>}
  </section>;
}
