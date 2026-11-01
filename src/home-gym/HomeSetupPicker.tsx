import { useState } from 'react';
import type { BuilderStore } from '../state/builder-store.ts';
import { shallowEqual, useStoreSelector } from '../state/use-store.ts';
import { setupCards } from './dock-model.ts';
import { WorkspacePopover } from './WorkspacePopover.tsx';

export function HomeSetupPicker({ store, onManage }: { store: BuilderStore; onManage: () => void }) {
  const state = useStoreSelector(store, s => ({ doc: s.doc, exerciseWorkspace: s.exerciseWorkspace, setupBusy: s.setupBusy, placing: !!s.placing }), shallowEqual);
  const [error, setError] = useState('');
  const workspace = state.exerciseWorkspace;
  const active = workspace?.setups.find(setup => setup.id === workspace.activeSetupId)?.name ?? 'Normal room';
  return <WorkspacePopover className="home-setup-picker" label="Choose setup" trigger={active}>{close => <>
    <h2>Setups</h2>
    <div className="home-setup-list">{setupCards(state).map(card => <button type="button" key={card.id ?? 'normal'}
      aria-pressed={workspace?.activeSetupId === card.id} disabled={state.setupBusy || state.placing} title={card.error || undefined}
      onClick={async () => {
        setError('');
        try { await store.switchExerciseSetup(card.id); store.select(null); close(); }
        catch (cause) { setError((cause as Error).message); }
      }}>
      <span><strong>{card.name}</strong><small>{card.summary || (card.id === null ? 'Your everyday layout' : 'Saved equipment positions')}</small></span>
      {workspace?.activeSetupId === card.id && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>}
    </button>)}</div>
    {error && <p className="home-dock-error" role="alert">{error}</p>}
    <button type="button" className="workspace-menu-action home-manage-setups" onClick={() => { close(); onManage(); }}>Create or manage setups</button>
  </>}</WorkspacePopover>;
}
