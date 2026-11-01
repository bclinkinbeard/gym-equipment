import { useState } from 'react';
import type { BuilderStore } from '../state/builder-store.ts';
import { useStoreSelector } from '../state/use-store.ts';
import { applyExerciseSetup } from './exercise-setups.ts';

export function ExerciseSetupsPanel({ store }: { store: BuilderStore }) {
  const workspace = useStoreSelector(store, state => state.exerciseWorkspace);
  const busy = useStoreSelector(store, state => state.setupBusy);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  if (!workspace) return null;
  const active = workspace.setups.find(s => s.id === workspace.activeSetupId);
  async function run(action: () => Promise<void>) {
    setError('');
    try { await action(); } catch (e) { setError((e as Error).message); }
  }
  return <section className="exercise-setups" aria-label="Exercise setups">
    <div className="setup-heading"><span>{active ? 'EXERCISE SETUP' : 'NORMAL ROOM'}</span><small>Autosaved locally</small></div>
    <h2>{active?.name ?? 'Your everyday layout'}</h2>
    <p>{active ? 'Equipment edits stay in this setup. Your normal room is protected.' : 'Keep the room and everyday equipment positions here. Setups change only equipment settings and temporary positions.'}</p>
    <div className="setup-choices">
      <button type="button" disabled={busy} aria-pressed={!active} onClick={() => void run(() => store.switchExerciseSetup(null))}>
        {active ? 'Return to normal room' : 'Normal room'}
      </button>
      {workspace.setups.map(setup => {
        let unavailable = '';
        try { applyExerciseSetup(workspace.normal.doc, setup); } catch (e) { unavailable = (e as Error).message; }
        return <div key={setup.id}>
          <button type="button" disabled={busy || !!unavailable} aria-pressed={active?.id === setup.id} onClick={() => void run(() => store.switchExerciseSetup(setup.id))}>{setup.name}</button>
          {unavailable && <small>{unavailable}</small>}
        </div>;
      })}
    </div>
    {active && <p className="setup-note">{active.note} Check placement warnings in the viewer.</p>}
    <form onSubmit={e => { e.preventDefault(); void run(async () => { await store.saveExerciseSetup(name); setName(''); }); }}>
      <label>New setup name<input value={name} maxLength={80} onChange={e => setName(e.target.value)} placeholder="e.g. Seated cable row" required /></label>
      <button type="submit" disabled={busy || !name.trim()}>Save as new setup</button>
    </form>
    <p className="home-help">Create a setup before making exercise changes. Switch freely; edits are kept. Save JSON backs up your normal room and every setup.</p>
    {error && <p role="alert">{error}</p>}
  </section>;
}
