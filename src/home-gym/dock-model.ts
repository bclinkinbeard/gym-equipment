import type { RackDoc } from '../../rack-generator/types.ts';
import { floorPart, floorOptions, coerceFloorParams } from '../../rack-generator/floor-registry.ts';
import { lockedTrolley, trolleyStations } from '../../rack-generator/cable-stations.ts';
import { withSystem } from '../../rack-generator/systems.ts';
import type { BuilderSnapshot, BuilderStore } from '../state/builder-store.ts';
import { applyExerciseSetup } from './exercise-setups.ts';

export interface DockTarget { id: string; kind: 'bench' | 'cable'; name: string; marker: string }
export interface DockParameter { key: string; label: string; value: number; options: number[]; presets: number[]; format: (value: number) => string }
/** Identify capabilities from the live document, never from starter-instance IDs. */
export function dockTargets(doc: RackDoc): DockTarget[] {
  return [
    ...(doc.floorItems ?? []).filter(item => floorPart(item.part)?.params.some(p => p.key === 'backrestAngle')).map(item => ({ id: item.id, kind: 'bench' as const, name: item.part === 'rep-ab-5200-2' ? 'AB-5200 bench' : floorPart(item.part)!.name, marker: 'Bench' })),
    ...(doc.systems ?? []).filter(item => item.part === 'cable-ares2' || item.part === 'cable-ares1').map(item => ({ id: item.id, kind: 'cable' as const, name: 'Ares cables', marker: 'Cables' })),
  ];
}
export function selectedDockTarget(state: Pick<BuilderSnapshot, 'doc' | 'selection' | 'resolved'>): DockTarget | undefined {
  if (state.selection.length !== 1) return;
  const selected = state.resolved.find(r => r.id === state.selection[0]);
  return dockTargets(state.doc).find(target => target.id === (selected?.ownerId ?? state.selection[0]));
}
export function dockParameters(doc: RackDoc, target: DockTarget): DockParameter[] {
  if (target.kind === 'bench') {
    const item = doc.floorItems?.find(i => i.id === target.id);
    const part = item && floorPart(item.part);
    if (!item || !part) return [];
    return part.params.filter(p => p.key === 'backrestAngle' || p.key === 'seatAngle').map(p => {
      const options = [...floorOptions(p, item.params)];
      return { key: p.key, label: p.key === 'backrestAngle' ? 'Backrest' : 'Seat', value: item.params[p.key], options,
        presets: p.key === 'seatAngle' ? options : options.filter(n => [0, 20, 30, 45, 60, 85].includes(n)), format: n => `${n}°` };
    });
  }
  const item = doc.systems?.find(i => i.id === target.id);
  if (!item) return [];
  const rack = { ...doc.rack, bore: doc.rack.holeDiameter };
  const options = trolleyStations(rack, false);
  return [{ key: 'trolley', label: 'Trolley height', value: lockedTrolley({ ...rack, trolley: item.params.trolley }, false), options,
    presets: [options[0], options[Math.floor(options.length / 2)], options.at(-1)!], format: n => `${n.toLocaleString()} mm` }];
}
/** Use the editor's normal commit path: validation, model rebuild, undo, and the active workspace's autosave. */
export function setDockParameter(store: BuilderStore, id: string, key: string, value: number) {
  const state = store.getSnapshot(), target = dockTargets(state.doc).find(t => t.id === id);
  if (state.setupBusy || !target || store.isLocked(id)) return;
  const parameter = dockParameters(state.doc, target).find(p => p.key === key);
  if (!parameter?.options.includes(value)) throw new Error('Choose a supported equipment setting.');
  if (target.kind === 'bench') {
    const item = state.doc.floorItems!.find(i => i.id === id)!;
    store.updateFloor(id, { params: coerceFloorParams(floorPart(item.part)!, { ...item.params, [key]: value }) });
  } else {
    const item = state.doc.systems!.find(i => i.id === id)!;
    store.commit(withSystem(state.doc, item.part, { [key]: value }, id));
  }
}
export function setupCards(state: Pick<BuilderSnapshot, 'doc' | 'exerciseWorkspace'>) {
  const workspace = state.exerciseWorkspace;
  if (!workspace) return [];
  const normal = workspace.activeSetupId ? workspace.normal.doc : state.doc;
  return [{ id: null as string | null, name: 'Normal room', summary: '', error: '' }, ...workspace.setups.map(setup => {
    try {
      const doc = setup.id === workspace.activeSetupId ? state.doc : applyExerciseSetup(normal, setup);
      const summary: string[] = [];
      for (const target of dockTargets(doc)) for (const parameter of dockParameters(doc, target)) {
        const previous = dockParameters(normal, target).find(p => p.key === parameter.key)?.value;
        if (parameter.value !== previous) summary.push(`${parameter.label === 'Trolley height' ? 'Cables' : parameter.label} ${parameter.format(parameter.value)}`);
      }
      return { id: setup.id, name: setup.name, summary: summary.slice(0, 3).join(' · '), error: '' };
    } catch (error) { return { id: setup.id, name: setup.name, summary: 'Equipment needs review', error: (error as Error).message }; }
  })];
}
