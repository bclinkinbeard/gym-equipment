/** Purchased inventory supplied by the owner. Millimetres throughout the scene.
 * Nominal component sizes are NOT overall equipment footprints. */
import { applyPreset } from '../../rack-generator/presets.ts';
import { addAccessory, validateAssembly } from '../../rack-generator/assembly.ts';
import { withSystem } from '../../rack-generator/systems.ts';
import { plateId } from '../../rack-generator/plates.ts';
import type { RackDoc, FloorItem } from '../../rack-generator/types.ts';
import type { Room } from '../../rack-generator/walls.ts';

export const INVENTORY_PROVENANCE = 'Source: your purchase inventory. Delivery, installation and unresolved variants are not independently verified.';
/** Purchase facts stay independent of the editable layout and future exercise setups. */
export const INVENTORY = {
  rack: { profile: 'rep-pr-5000', posts: 6, uprightInches: 80, mainBayInches: 30, rearBayInches: 16, color: '#353739' },
  ares: { model: 'cable-ares2', stackUpgrade: null },
  bench: { model: 'rep-ab-5200-2', adjustablePost: true, pad: 'standard CleanGrip', frame: 'Metallic Black', rails: 'Metallic Black' },
  dumbbells: { model: 'rep-quickdraw-dumbbell', quantity: 2, tenPoundAddOns: 4, finalCapacity: null },
  bar: { model: 'rep-colorado-bar', kilograms: 20, finish: 'Hard chrome shaft and sleeves' },
  plates: [{ pounds: 45, quantity: 6 }, { pounds: 25, quantity: 2 }, { pounds: 10, quantity: 2 }, { pounds: 5, quantity: 2 }, { pounds: 2.5, quantity: 2 }],
  accessories: [
    { name: '12-inch storage horns × 6; 6-inch storage horns × 6', note: 'Exact REP horn model unavailable; inventory only. No substitute geometry.' },
    { name: '30-inch flip-down safeties · one pair', model: 'rep-flip-down-safeties', note: 'Shown at an assumed height.' },
    { name: 'Standard and lowered J-cups · one pair each', note: 'Order/shipment naming differs. Exact variants unresolved; inventory only.' },
    { name: 'Leg rollers × 2', model: 'rep-leg-roller-2', note: '2.0 model is provisional; version and mounting positions unconfirmed.' },
    { name: 'Black 1.25-inch pull-up bar', model: 'rep-pull-up-bar', note: 'Shown at an assumed mounting height.' },
    { name: 'Logo crossmember', note: 'REP profile nameplate model; assumed position.' },
    { name: '25-inch straight bar', model: 'rep-straight-bar-25', note: 'Model available; unplaced. Upstream requires a storage panel, which is not in the purchase inventory.' },
    { name: 'Multi-grip curl bar', model: 'rep-curl-bar', note: 'Model available; unplaced, storage location unknown.' },
    { name: 'Tricep pressdown bar', model: 'rep-pushdown-bar', note: 'Model available; unplaced, storage location unknown.' },
    { name: 'Ankle cuff', model: 'rep-ankle-cuff', note: 'Model available; unplaced, storage location unknown.' },
    { name: 'Tricep rope', model: 'rep-tricep-rope', note: 'Model available; unplaced, storage location unknown.' },
    { name: 'Sports handle', note: 'No matching model; inventory only.' },
    { name: 'Barbell shoulder pad', note: 'No matching model; inventory only.' },
  ],
} as const;
export const PLATE_TOTAL = INVENTORY.plates.reduce((n, p) => n + p.pounds * p.quantity, 0);
export const PLATE_COUNT = INVENTORY.plates.reduce((n, p) => n + p.quantity, 0);
export const ROOM_SIZE_NOTE = 'Approximate room: 21′6″ × 18′6″. Ceiling height remains provisional.';
/** Owner's approximate length/width, converted to mm; ceiling and rack-to-wall offsets remain assumed. */
export const PROVISIONAL_ROOM: Room = {
  left: 2819.4, right: 2819.4, back: 1800, front: 4753.2, height: 2700,
  walls: { finish: 'drywall', color: '#d9d8d1' }, floor: 'grey-fleck',
};
export const ASSUMPTIONS = [
  'Owner-supplied approximate room: 21′6″ long × 18′6″ wide (6553.2 × 5638.8 mm). Ceiling remains provisionally 2700 mm. No openings or obstacles recorded.',
  'Every position, orientation, mounting hole and installed state is assumed. Purchases do not establish installation.',
  'Ares stack upgrade is unconfirmed. The standard stack is a provisional model setting, editable in the inspector.',
  'QuickDraw capacity is unconfirmed. 50 lb per dumbbell is a provisional visualization, not a capacity calculation from the four 10-lb add-ons. Set size and selected weight remain editable.',
  'All 14 plates are provisionally displayed on the Colorado bar (177.5 lb per sleeve) to avoid inventing storage horns. This is not an instruction to load the bar.',
  'Exact storage horns and J-cup variants, sports handle and shoulder pad are inventory-only. Cable attachments have upstream models but await a real storage location.',
  'Models, finishes and clearances are approximate reconstructions, not engineering or safety certification.',
] as const;
export function createHomeGym(): RackDoc {
  let doc = applyPreset('rep-pr-5000-six-2032-762');
  doc = withSystem(doc, 'cable-ares2', { upgrade: 0 });
  doc = addAccessory(doc, 'rep-flip-down-safeties', { uprightId: 'front-left', hole: 15 }, true, { series: 1 });
  doc = addAccessory(doc, 'rep-pull-up-bar', { uprightId: 'front-left', hole: 36 }, false, { series: 1 });
  for (const uprightId of ['front-left', 'front-right']) {
    doc = addAccessory(doc, 'rep-leg-roller-2', { uprightId, face: 'front', hole: 9 }, false);
  }
  const plates = INVENTORY.plates.flatMap(p => Array.from({ length: p.quantity / 2 }, () => plateId('rep-old-school', String(p.pounds))));
  const floorItems: FloorItem[] = [
    { id: 'floor-bench', part: 'rep-ab-5200-2', position: [0, 1400], rotation: 0, params: { post: 1, pad: 0, rail: 0, backrestAngle: 0, seatAngle: 0 } },
    { id: 'floor-quickdraw-left', part: 'rep-quickdraw-dumbbell', position: [-1500, 1200], rotation: 0, params: { set: 50, weight: 35, pose: 0 } },
    { id: 'floor-quickdraw-right', part: 'rep-quickdraw-dumbbell', position: [-1150, 1200], rotation: 0, params: { set: 50, weight: 35, pose: 0 } },
    { id: 'floor-colorado', part: 'rep-colorado-bar', position: [0, 2850], rotation: 0, params: { finish: 0 }, plates: { both: plates } },
  ];
  return validateAssembly({ ...doc, room: structuredClone(PROVISIONAL_ROOM), floorItems,
    appearance: { ...doc.appearance, frameColor: INVENTORY.rack.color } });
}
