import { useState } from 'react';
import type { BuilderStore } from '../state/builder-store.ts';
import { useStoreSelector } from '../state/use-store.ts';
import { isPhoneLayout, openSheet, togglePanel, useLayoutMode } from '../components/MobileShell/shell-state.ts';

/** Always available over the viewer; the larger inventory/setup panel is optional. */
export function SetupSwitcher({ store }: { store: BuilderStore }) {
  const workspace = useStoreSelector(store, state => state.exerciseWorkspace);
  const busy = useStoreSelector(store, state => state.setupBusy);
  const layout = useLayoutMode();
  const [error, setError] = useState('');
  if (!workspace) return null;
  async function change(id: string | null) {
    setError('');
    try { await store.switchExerciseSetup(id); } catch (e) { setError((e as Error).message); }
  }
  return <div className="setup-switcher" aria-label="Layout switcher">
    <div className="setup-switcher-row">
      <select aria-label="Current layout" value={workspace.activeSetupId ?? ''} disabled={busy} onChange={e => void change(e.target.value || null)}>
        <option value="">Normal room</option>
        {workspace.setups.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <button type="button" aria-label="Return to normal room" title="Return to normal room" disabled={busy || !workspace.activeSetupId} onClick={() => void change(null)}>↩</button>
      <button type="button" aria-label="Manage setups and inventory" title="Manage setups and inventory" onClick={() => {
        if (isPhoneLayout(layout)) openSheet('parts'); else togglePanel('left');
      }}>⋯</button>
    </div>
    {error && <p role="alert">{error}</p>}
  </div>;
}
