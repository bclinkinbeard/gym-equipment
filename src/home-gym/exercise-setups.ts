import type { RackDoc } from '../../rack-generator/types.ts';
import { applyOps, cleanDocument, diffDocuments, parseSession, type TimelineData } from '../state/history.ts';

export interface LayoutSession { doc: RackDoc; timeline?: TimelineData }
/** Store validated source documents, not executable patch paths. Differences apply to the latest normal room. */
export interface ExerciseSetup {
  id: string;
  name: string;
  note: string;
  base: RackDoc;
  doc: RackDoc;
}
export interface ExerciseWorkspace {
  version: 1;
  normal: LayoutSession;
  setups: ExerciseSetup[];
  activeSetupId: string | null;
}
const fields = {
  floorItems: ['position', 'rotation', 'params', 'cradle', 'plates'],
  accessories: ['target', 'rotation', 'params', 'plates', 'pairTarget'],
  systems: ['params'],
} as const;
export const NORMAL_ROOM_REQUIRED = 'Return to Normal room to change the room, rack structure, inventory of scene items or finishes. Exercise setups adjust existing equipment.';
function adjustments(base: RackDoc, doc: RackDoc) {
  const ops = diffDocuments(base, doc);
  for (const op of ops) {
    const [kind, owner, field] = op.path;
    if (typeof kind !== 'string' || !Object.hasOwn(fields, kind) || !owner || typeof owner !== 'object' || typeof field !== 'string' ||
      !(fields[kind as keyof typeof fields] as readonly string[]).includes(field)) throw new Error(NORMAL_ROOM_REQUIRED);
  }
  return ops;
}
export function applyExerciseSetup(normal: RackDoc, setup: ExerciseSetup): RackDoc {
  const ops = adjustments(setup.base, setup.doc);
  for (const op of ops) {
    const kind = op.path[0] as keyof typeof fields, owner = op.path[1] as { id: string };
    const original = setup.base[kind]?.find(item => item.id === owner.id);
    const current = normal[kind]?.find(item => item.id === owner.id);
    if (!original || !current || original.part !== current.part) throw new Error(`“${setup.name}” needs equipment that was removed or replaced in Normal room. Recreate this setup for the current equipment.`);
  }
  return applyOps(normal, ops);
}
export function updateExerciseWorkspace(workspace: ExerciseWorkspace, session: LayoutSession): ExerciseWorkspace {
  if (!workspace.activeSetupId) return { ...workspace, normal: structuredClone(session) };
  adjustments(workspace.normal.doc, session.doc);
  return { ...workspace, setups: workspace.setups.map(setup => setup.id === workspace.activeSetupId
    ? { ...setup, base: structuredClone(workspace.normal.doc), doc: structuredClone(session.doc) } : setup) };
}
export function createExerciseWorkspace(normal: LayoutSession): ExerciseWorkspace {
  const setups: ExerciseSetup[] = [];
  const bench = normal.doc.floorItems?.find(item => item.part === 'rep-ab-5200-2');
  const ares = normal.doc.systems?.find(item => item.part === 'cable-ares2');
  if (bench) {
    const doc = structuredClone(normal.doc), item = doc.floorItems!.find(item => item.id === bench.id)!;
    item.params = { ...item.params, backrestAngle: 45, seatAngle: 8 };
    setups.push({ id: 'example-incline', name: 'Incline dumbbell press', note: 'Example: 45° backrest, 8° seat. Review the settings and clearances for your exercise.', base: structuredClone(normal.doc), doc: cleanDocument(doc) });
  }
  if (ares) {
    const doc = structuredClone(normal.doc);
    doc.systems!.find(item => item.id === ares.id)!.params.trolley = 1487.4;
    if (bench) { const item = doc.floorItems!.find(item => item.id === bench.id)!; item.params = { ...item.params, backrestAngle: 0, seatAngle: 0 }; }
    setups.push({ id: 'example-high-cable', name: 'High cable position', note: 'Example: cable trolley at 1487.4 mm, bench flat. Handle choice and working position are not specified.', base: structuredClone(normal.doc), doc: cleanDocument(doc) });
  }
  return { version: 1, normal: structuredClone(normal), setups, activeSetupId: null };
}
export function parseExerciseWorkspace(input: unknown): ExerciseWorkspace {
  if (!input || typeof input !== 'object') throw new Error('Invalid exercise workspace.');
  const value = input as ExerciseWorkspace;
  if (value.version !== 1 || !Array.isArray(value.setups) || !value.normal) throw new Error('Unsupported exercise workspace.');
  const normal = value.normal.timeline
    ? parseSession({ format: 'bos-strength-session', version: 1, ...value.normal }) : { doc: cleanDocument(value.normal.doc) };
  const ids = new Set<string>();
  const setups = value.setups.map(s => {
    if (!s || typeof s.id !== 'string' || !s.id || ids.has(s.id) || typeof s.name !== 'string' || !s.name.trim() || typeof s.note !== 'string') throw new Error('Invalid exercise setup.');
    ids.add(s.id);
    const setup = { id: s.id, name: s.name.trim(), note: s.note, base: cleanDocument(s.base), doc: cleanDocument(s.doc) };
    adjustments(setup.base, setup.doc);
    return setup;
  });
  if (value.activeSetupId !== null && !ids.has(value.activeSetupId)) throw new Error('Unknown active exercise setup.');
  const workspace = { version: 1 as const, normal, setups, activeSetupId: value.activeSetupId };
  if (workspace.activeSetupId) applyExerciseSetup(normal.doc, setups.find(s => s.id === workspace.activeSetupId)!);
  return workspace;
}
