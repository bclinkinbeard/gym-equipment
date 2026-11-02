import type { RackDoc } from '../../rack-generator/types.ts';
import { cleanDocument, diffDocuments, DocumentHistory } from '../state/history.ts';
import { createExerciseWorkspace, type ExerciseSetup, type LayoutSession } from './exercise-setups.ts';

/** The two starter instances represent PRA-5712. User-added PRA-5713 models are separate items. */
export function correctOwnedModels(doc: RackDoc): RackDoc {
  const homeItems = ['floor-bench', 'floor-quickdraw-left', 'floor-quickdraw-right', 'floor-colorado'];
  if (doc.profileId !== 'rep-pr-5000' || !doc.floorItems?.some(item => homeItems.includes(item.id))) return doc;
  const accessories = doc.accessories.map(item =>
    ['accessory-10', 'accessory-11'].includes(item.id) && item.part === 'rep-leg-roller-2'
      ? { ...item, part: 'rep-leg-roller', params: { ...item.params, series: 0 } }
      : item);
  return accessories.some((item, i) => item !== doc.accessories[i]) ? cleanDocument({ ...doc, accessories }) : doc;
}

/** Append a reversible correction instead of discarding the user's editing history. */
export function correctedSession(session: LayoutSession, doc = correctOwnedModels(session.doc)): LayoutSession {
  if (!diffDocuments(session.doc, doc).length) return session;
  const history = new DocumentHistory(session.doc, session.timeline && structuredClone(session.timeline));
  history.append(doc, { label: 'Apply verified equipment and setup corrections' });
  return { doc, timeline: history.data };
}

export function correctSavedSetup(original: ExerciseSetup): ExerciseSetup {
  const base = correctOwnedModels(original.base), doc = correctOwnedModels(original.doc);
  let setup = { ...original, base, doc };
  const example = createExerciseWorkspace({ doc: base }).setups.find(item => item.id === setup.id && item.name === setup.name);
  if (!example) return setup;
  // Add dependencies to the original examples, including equipment whose position was unchanged.
  setup = { ...setup, requiredEquipment: setup.requiredEquipment ?? example.requiredEquipment };
  if (setup.id === 'example-incline' && setup.note.startsWith('Example: 45° backrest')) setup.note = example.note;
  if (setup.id === 'example-high-cable' && setup.note.startsWith('Example: cable trolley at 1487.4 mm')) {
    const legacy = structuredClone(base);
    const ares = legacy.systems!.find(item => item.part === 'cable-ares2')!;
    ares.params.trolley = 1487.4;
    const bench = legacy.floorItems?.find(item => item.part === 'rep-ab-5200-2');
    if (bench) bench.params = { ...bench.params, backrestAngle: 0, seatAngle: 0 };
    // Replace only the untouched example. Keep any user-authored position, angle or trolley change.
    if (!diffDocuments(cleanDocument(legacy), doc).length) setup = { ...setup, doc: example.doc, note: example.note };
  }
  return setup;
}
