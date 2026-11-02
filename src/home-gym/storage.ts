import { applyExerciseSetup, createExerciseWorkspace } from './exercise-setups.ts';
import { correctedSession, correctSavedSetup } from './model-corrections.ts';
import { CONFIG_KEY, LocalConfigStorage, type StorageLike } from '../state/config-storage.ts';
import { createHomeGym, PROVISIONAL_ROOM } from './config.ts';
import { diffDocuments, DocumentHistory, type TimelineData } from '../state/history.ts';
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
export const HOME_GYM_MODEL_BACKUP_KEY = `${HOME_GYM_KEY}:before-model-audit-2026-11-01`;
export class HomeGymStorage extends LocalConfigStorage {
  constructor(private homeStorage?: StorageLike) {
    super(homeStorage && {
      getItem: key => key === CONFIG_KEY ? homeStorage.getItem(HOME_GYM_KEY) : null,
      setItem: (_key, value) => homeStorage.setItem(HOME_GYM_KEY, value),
    });
  }
  override async read() {
    const saved = await super.read();
    if (saved.configs.length || saved.draft || saved.exerciseWorkspace) {
      const correct = (doc: RackDoc, timeline?: TimelineData) => correctedSession(updatePlaceholderRoom(doc, timeline));
      let draft = saved.draft && correct(saved.draft, saved.draftTimeline);
      const normal = draft ?? saved.configs.find(c => c.id === saved.activeId) ?? saved.configs[0];
      let workspace = saved.exerciseWorkspace ? { ...saved.exerciseWorkspace,
        normal: correct(saved.exerciseWorkspace.normal.doc, saved.exerciseWorkspace.normal.timeline),
        setups: saved.exerciseWorkspace.setups.map(correctSavedSetup),
      } : createExerciseWorkspace(normal ? correct(normal.doc, normal.timeline) : { doc: createHomeGym() });
      if (workspace.activeSetupId) {
        const before = saved.exerciseWorkspace!;
        const oldActive = before.setups.find(setup => setup.id === before.activeSetupId)!;
        const active = workspace.setups.find(setup => setup.id === workspace.activeSetupId)!;
        try {
          const updated = applyExerciseSetup(workspace.normal.doc, active);
          if (draft && saved.draft && !diffDocuments(saved.draft, applyExerciseSetup(before.normal.doc, oldActive)).length)
            draft = correctedSession(draft, updated);
        } catch {
          // An old example could be active without its unchanged dumbbells. Open the usable normal room;
          // retain the setup so its missing-equipment explanation remains visible.
          workspace = { ...workspace, activeSetupId: null };
          draft = workspace.normal;
        }
      }
      const updated = { ...saved,
        exerciseWorkspace: workspace,
        configs: saved.configs.map(config => ({ ...config, ...correct(config.doc, config.timeline) })),
        ...(draft ? { draft: draft.doc, draftTimeline: draft.timeline } : {}),
      };
      if (JSON.stringify(updated) !== JSON.stringify(saved)) {
        const raw = this.homeStorage?.getItem(HOME_GYM_KEY);
        if (raw && !this.homeStorage!.getItem(HOME_GYM_MODEL_BACKUP_KEY)) this.homeStorage!.setItem(HOME_GYM_MODEL_BACKUP_KEY, raw);
        // Persist only after the backup succeeds. An unavailable/quota-limited store stays unchanged.
        if (this.homeStorage) await super.write(updated);
      }
      return updated;
    }
    return { exerciseWorkspace: createExerciseWorkspace({ doc: createHomeGym() }), configs: [{ id: 'home-gym', name: 'My home gym', doc: createHomeGym() }], activeId: 'home-gym', draft: null };
  }
}
