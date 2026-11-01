import { useLayoutEffect, useRef } from 'react';
import type { BuilderScene } from '../scenes/builder-scene.ts';
import type { BuilderStore } from '../state/builder-store.ts';
import { deepEqual, useStoreSelector } from '../state/use-store.ts';
import { dockTargets, selectedDockTarget } from './dock-model.ts';

export function EquipmentMarkers({ store, scene }: { store: BuilderStore; scene: BuilderScene | null }) {
  const root = useRef<HTMLDivElement>(null);
  const state = useStoreSelector(store, s => ({ targets: dockTargets(s.doc).filter(t => !s.hidden.includes(t.id)), selected: selectedDockTarget(s)?.id, busy: s.setupBusy, placing: !!(s.placing || s.structureChoice || s.systemChoice) }), deepEqual);
  useLayoutEffect(() => {
    if (!scene || !root.current) return;
    const position = () => {
      const area = root.current?.getBoundingClientRect();
      if (!area) return;
      for (const button of root.current!.querySelectorAll<HTMLButtonElement>('button')) {
        const point = scene.screenPoint(button.dataset.equipment!, 'top');
        button.hidden = !point?.visible;
        if (point?.visible) { button.style.left = `${Math.max(85, Math.min(area.width - 85, point.x - area.left))}px`; button.style.top = `${Math.max(72, Math.min(area.height - 190, point.y - area.top))}px`; }
      }
    };
    position(); const unsubscribe = scene.onFrame(position);
    return () => { unsubscribe(); scene.highlight(null); };
  }, [scene, state.targets, state.placing]);
  if (state.placing) return null;
  return <div className="home-equipment-markers" ref={root} aria-label="Adjustable equipment">{state.targets.map(target => <button type="button" key={target.id} data-equipment={target.id} disabled={state.busy} aria-pressed={state.selected === target.id} onPointerEnter={() => scene?.highlight(target.id)} onPointerLeave={() => scene?.highlight(null)} onFocus={() => scene?.highlight(target.id)} onBlur={() => scene?.highlight(null)} onClick={() => store.select(state.selected === target.id ? null : target.id)}>{target.marker}</button>)}</div>;
}
