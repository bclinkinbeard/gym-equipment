import { Icon } from '../components/SelectionBar/icons.tsx';
import type { BuilderStore } from '../state/builder-store.ts';
import { shallowEqual, useStoreSelector } from '../state/use-store.ts';
import { NumericControl } from '../components/NumericControl.tsx';
import { dockParameters, selectedDockTarget, setDockParameter } from './dock-model.ts';

export function HomeGymDock({ store, onAdvanced, hidden }: { store: BuilderStore; onAdvanced: () => void; hidden: boolean }) {
  const state = useStoreSelector(store, s => ({ doc: s.doc, selection: s.selection, resolved: s.resolved, setupBusy: s.setupBusy, locked: s.locked, inputRevision: s.inputRevision }), shallowEqual);
  const target = selectedDockTarget(state);
  const item = target?.kind === 'bench' ? state.doc.floorItems?.find(i => i.id === target.id) : undefined;
  const disabled = state.setupBusy || !!target && state.locked.includes(target.id);
  return <section className="home-dock" hidden={!target || hidden} aria-label="Equipment controls" aria-busy={state.setupBusy}>
    {target && <>
      <div className="home-dock-head">
        <h2>{target.name}</h2>
        <button type="button" className="home-dismiss" aria-label="Close equipment controls" onClick={() => store.select(null)}><Icon name="close" /></button>
      </div>
      <fieldset className={`home-dock-controls ${target.kind === 'cable' ? 'home-cable-controls' : ''}`} disabled={disabled}>
        {dockParameters(state.doc, target).map(parameter => <div className="home-dock-control" key={parameter.key}>
          <label><span>{parameter.label}</span><select aria-label={`${parameter.label} — all values`} value={parameter.value} onChange={e => store.act(() => setDockParameter(store, target.id, parameter.key, Number(e.target.value)))}>{parameter.options.map(value => <option key={value} value={value}>{parameter.format(value)}</option>)}</select></label>
          {target.kind === 'cable' && <div className="home-segments" role="group" aria-label={`${parameter.label} presets`}>{parameter.presets.map((value, index) => <button type="button" key={value} aria-pressed={parameter.value === value} title={parameter.format(value)} onClick={() => store.act(() => setDockParameter(store, target.id, parameter.key, value))}>{target.kind === 'cable' ? ['Low', 'Mid', 'High'][index] : parameter.format(value)}</button>)}</div>}
        </div>)}
      </fieldset>
      <details className="home-adjustment-details" key={target.id}>
        <summary>More adjustments</summary>
        {item && <div className="home-position-fields" key={`${item.id}-${state.inputRevision}`}>
          {([0, 1] as const).map(axis => <label key={axis}>{axis === 0 ? 'X' : 'Z'} (mm)<NumericControl showSlider={false} label={`Bench ${axis === 0 ? 'X' : 'Z'} position`} value={item.position[axis]} min={-15000} max={15000} step={25} disabled={disabled || !!item.cradle} onGestureStart={store.beginGesture} onGestureEnd={store.endGesture} onValue={value => store.act(() => { const current = store.getSnapshot().doc.floorItems!.find(i => i.id === item.id)!; const position: [number, number] = [...current.position]; position[axis] = value; store.updateFloor(item.id, { position }); })} /></label>)}
          <label>Rotation (°)<NumericControl showSlider={false} label="Bench rotation" value={Math.round(item.rotation * 180 / Math.PI * 1000) / 1000} min={-180} max={180} step={15} disabled={disabled || !!item.cradle} onGestureStart={store.beginGesture} onGestureEnd={store.endGesture} onValue={value => store.act(() => store.updateFloor(item.id, { rotation: value * Math.PI / 180 }))} /></label>
        </div>}
        <button type="button" className="workspace-menu-action" onClick={onAdvanced}>All equipment settings</button>
      </details>
    </>}
  </section>;
}
