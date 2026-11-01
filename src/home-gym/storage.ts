import { createExerciseWorkspace } from './exercise-setups.ts';
import { CONFIG_KEY, LocalConfigStorage, type StorageLike } from '../state/config-storage.ts';
import { createHomeGym, PROVISIONAL_ROOM } from './config.ts';
import { DocumentHistory, type TimelineData } from '../state/history.ts';
import type { RackDoc } from '../../rack-generator/types.ts';

/** Upgrade only the original placeholder footprint, retaining equipment, finishes and undo history. */
function updatePlaceholderRoom(doc: RackDoc, timeline?: TimelineData) {
  const room = doc.room;
  if (!room || room.left !== 2400 || room.right !== 2400 || room.back !== 1800 || room.front !== 4200)
    return { doc, timeline };
  const updated = { ...doc, room: { ...room, left: PROVISIONAL_ROOM.left, right: PROVISIONAL_ROOM.right,
    back: PROVISIONAL_ROOM.back, front: PROVISIONAL_ROOM.front } };
  const history = new DocumentHistory(doc, timeline && structuredClone(timeline));
  history.append(updated, { label: 'Apply owner’s approximate room dimensions' });
  return { doc: updated, timeline: history.data };
}
/** Separate key on this browser origin. Never read the upstream collection or legacy slot. */
export const HOME_GYM_KEY = 'home-gym-configurations-v1';
export class HomeGymStorage extends LocalConfigStorage {
  constructor(storage?: StorageLike) {
    super(storage && {
      getItem: key => key === CONFIG_KEY ? storage.getItem(HOME_GYM_KEY) : null,
      setItem: (_key, value) => storage.setItem(HOME_GYM_KEY, value),
    });
  }
  override async read() {
    const saved = await super.read();
    if (saved.configs.length || saved.draft || saved.exerciseWorkspace) {
      const draft = saved.draft && updatePlaceholderRoom(saved.draft, saved.draftTimeline);
      const normal = draft ?? saved.configs.find(c => c.id === saved.activeId) ?? saved.configs[0];
      return { ...saved,
        exerciseWorkspace: saved.exerciseWorkspace ? { ...saved.exerciseWorkspace, normal: updatePlaceholderRoom(saved.exerciseWorkspace.normal.doc, saved.exerciseWorkspace.normal.timeline) } : createExerciseWorkspace(normal ? updatePlaceholderRoom(normal.doc, normal.timeline) : { doc: createHomeGym() }),
        configs: saved.configs.map(config => ({ ...config, ...updatePlaceholderRoom(config.doc, config.timeline) })),
        ...(draft ? { draft: draft.doc, draftTimeline: draft.timeline } : {}),
      };
    }
    return { exerciseWorkspace: createExerciseWorkspace({ doc: createHomeGym() }), configs: [{ id: 'home-gym', name: 'My home gym', doc: createHomeGym() }], activeId: 'home-gym', draft: null };
  }
}
