/** Inventory reconciled to REP emails, owner product notes, and owner confirmation. See docs/purchase-evidence.md.
 * Millimetres throughout the scene.
 * Nominal component sizes are NOT overall equipment footprints. */
import { applyPreset } from '../../rack-generator/presets.ts';
import { addAccessory, validateAssembly } from '../../rack-generator/assembly.ts';
import { withSystem } from '../../rack-generator/systems.ts';
import type { RackDoc, FloorItem } from '../../rack-generator/types.ts';
import type { Room } from '../../rack-generator/walls.ts';

export const INVENTORY_PROVENANCE = 'Verified against REP orders 1931002 and 11005745, their shipment SKUs, and manufacturer specifications.';
/** Purchase facts stay independent of the editable layout and future exercise setups. */
export const INVENTORY = {
  rack: { profile: 'rep-pr-5000', posts: 6, uprightInches: 80, mainBayInches: 30, rearBayInches: 16, color: '#353739' },
  ares: { model: 'cable-ares2', sku: 'PRA-FT-DUAL-5002-S', stackUpgrade: false, stacks: 2, poundsPerStack: 260, pulleyRatio: 2, incrementalPoundsPerStack: 5 },
  bench: { model: 'rep-ab-5200-2', adjustablePost: true, pad: 'standard CleanGrip', frame: 'Metallic Black', rails: 'Metallic Black' },
  dumbbells: { model: 'rep-quickdraw-dumbbell', sku: 'DB-6000', quantity: 2, basePounds: 30, addOnSku: 'DB-6000-010', tenPoundAddOns: 4, finalCapacity: 50 },
  bar: { model: 'rep-colorado-bar', sku: 'BB-5020-HC', kilograms: 20, finish: 'Hard chrome shaft and sleeves' },
  plates: [{ pounds: 45, quantity: 6 }, { pounds: 25, quantity: 2 }, { pounds: 10, quantity: 2 }, { pounds: 5, quantity: 2 }, { pounds: 2.5, quantity: 2 }],
  additionalEquipment: [
    { id: 'nordictrack-s24', model: 'nordictrack-s24', name: 'NordicTrack S24 Studio Bike', category: 'cardio', quantity: 1, sku: 'NTEX24125', source: 'Owner confirmation and Obsidian product note citing the October 14, 2025 order.', note: 'S24 Studio Bike · NTEX24125. Placeable model with a 24-inch display.' },
    { id: 'sun-home-equinox-2', model: 'sun-home-equinox-2', name: 'Sun Home Equinox 2-Person Full-Spectrum Infrared Sauna', category: 'recovery', quantity: 1, sku: 'EQUINOX2', source: 'Owner confirmation and Obsidian product note citing the September 24, 2025 order.', note: 'Two-person sauna · EQUINOX2 / Amplify · matte black. Placeable cabinet with visible wood interior.' },
    { id: 'nordictrack-commercial-2450', model: 'nordictrack-commercial-2450', name: 'NordicTrack Commercial 2450 treadmill', category: 'cardio', quantity: 1, sku: 'NTL17122K1F', modelYear: 2022, source: 'Owner confirmation, November 1, 2026.', note: '2022 · NTL17122K1F · 22-inch screen. Placeable model with an estimated folded pose.' },
    { id: 'everlast-heavy-bag', model: 'everlast-heavy-bag', name: 'Everlast 70 lb heavy bag', category: 'boxing', quantity: 1, pounds: 70, bodyLengthInches: 43.3, diameterInches: 14, color: 'Black with red lettering', mounting: 'Ceiling joists', mount: 'Firstlaw Fitness Spider Mount', mountSource: 'https://www.amazon.com/dp/B01BJ7M83E', source: 'Owner confirmation, November 1, 2026.', note: 'Black with red lettering · 43.3″ long × 14″ diameter. Ceiling-joist mounted with a Firstlaw Fitness Spider Mount. Bag dimensions, bottom height and ceiling mount height are adjustable.' },
  ],
  accessories: [
    { id: 'horns-12', name: '12-inch storage horns × 6', sku: 'PRA-5412-12', quantity: 6, note: '5000 series; three pairs. Exact geometry is not in the model library.' },
    { id: 'horns-6', name: '6-inch storage horns × 6', sku: 'PRA-5412-06', quantity: 6, note: '5000 series; three pairs. Exact geometry is not in the model library.' },
    { id: 'safeties', name: '30-inch flip-down safeties · one pair', sku: 'PRA-5112-30', quantity: 2, model: 'rep-flip-down-safeties', note: '5000 series, 3 × 3-inch beams. Mounting height is editable.' },
    { id: 'standard-jcups', name: 'Standard J-cups · one pair', sku: 'PRA-5004', quantity: 2, note: '5000 series. Order calls these 2.0; shipment calls them 3.0. SKU identifies the product. Exact geometry is not in the model library.' },
    { id: 'lowered-jcups', name: 'Lowered J-cups · one pair', sku: 'PRA-5005', quantity: 2, note: '5000 series. Order calls these 2.0; shipment calls them 3.0. SKU identifies the product. Exact geometry is not in the model library.' },
    { id: 'leg-rollers', name: 'Leg rollers × 2', sku: 'PRA-5712', quantity: 2, model: 'rep-leg-roller', note: '5000 series V2: 20.1-inch overall length, 15.4-inch pad, 4.8-inch diameter.' },
    { id: 'pull-up-bar', name: 'Black 1.25-inch pull-up bar', sku: 'PR-5000-PU-125', quantity: 1, model: 'rep-pull-up-bar', note: '5000 series. Mounting height is editable.' },
    { id: 'logo-crossmember', name: 'Logo crossmember', sku: 'PR-5000-LPC', quantity: 1, note: 'REP profile nameplate model.' },
    { id: 'straight-bar', name: '25-inch straight bar', sku: 'FTA-5042', quantity: 1, model: 'rep-straight-bar-25', note: 'Owned attachment; model viewer available. Stored separately from the room scene.' },
    { id: 'curl-bar', name: 'Multi-grip curl bar', sku: 'FTA-5010', quantity: 1, model: 'rep-curl-bar', note: 'Owned attachment; model viewer available. Stored separately from the room scene.' },
    { id: 'pressdown-bar', name: 'Tricep pressdown bar', sku: 'FTA-5080', quantity: 1, model: 'rep-pushdown-bar', note: 'Owned attachment; model viewer available. Stored separately from the room scene.' },
    { id: 'ankle-cuff', name: 'Ankle cuff', sku: 'FTA-5050', quantity: 1, model: 'rep-ankle-cuff', note: 'Owned attachment; model viewer available. Stored separately from the room scene.' },
    { id: 'rope', name: 'Tricep rope', sku: 'FTA-5030', quantity: 1, model: 'rep-tricep-rope', note: 'Owned attachment; model viewer available. Stored separately from the room scene.' },
    { id: 'sports-handle', name: 'Sports handle', sku: 'FTA-5020', quantity: 1, note: 'Owned attachment; exact geometry is not in the model library.' },
    { id: 'shoulder-pad', name: 'Barbell shoulder pad', sku: 'BBA-3000', quantity: 1, note: 'Owned accessory; exact geometry is not in the model library.' },
    { id: 'lifting-straps', name: 'Black lifting straps · one pair', sku: 'STRAP-LOOP-BLK', quantity: 2, note: 'Owned grip aid; no scene geometry.' },
    { id: 'rack-socket', name: '36 mm rack socket and adapter', sku: 'PRS-5000', quantity: 1, note: 'Rack assembly tool; no exercise capability or scene geometry.' },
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
  'Starter positions and mounting holes are layout defaults. Saved positions remain editable.',
  'Ares has two standard 260-lb stacks and a 2:1 pulley ratio. Each stack also has one 5-lb incremental add-on.',
  'QuickDraw capacity is 50 lb each: two 30-lb bases plus four 10-lb add-ons. Selected weight is a separate editable setting.',
  'The starter bar is unloaded. All 14 plates (355 lb) remain in purchase inventory; plate loads are editable.',
  'Storage horns, both J-cup pairs, sports handle and shoulder pad are identified by SKU. Their exact geometry is not in the model library. Cable attachment models are linked separately.',
  'Models, finishes and clearances are approximate reconstructions, not engineering or safety certification.',
] as const;
export function createHomeGym(): RackDoc {
  let doc = applyPreset('rep-pr-5000-six-2032-762');
  doc = withSystem(doc, 'cable-ares2', { upgrade: 0 });
  doc = addAccessory(doc, 'rep-flip-down-safeties', { uprightId: 'front-left', hole: 15 }, true, { series: 1 });
  doc = addAccessory(doc, 'rep-pull-up-bar', { uprightId: 'front-left', hole: 36 }, false, { series: 1 });
  for (const uprightId of ['front-left', 'front-right']) {
    doc = addAccessory(doc, 'rep-leg-roller', { uprightId, face: 'front', hole: 9 }, false, { series: 0 });
  }
  const floorItems: FloorItem[] = [
    { id: 'floor-bench', part: 'rep-ab-5200-2', position: [0, 1400], rotation: 0, params: { post: 1, pad: 0, rail: 0, backrestAngle: 0, seatAngle: 0 } },
    { id: 'floor-quickdraw-left', part: 'rep-quickdraw-dumbbell', position: [-1500, 1200], rotation: 0, params: { set: INVENTORY.dumbbells.finalCapacity, weight: 35, pose: 0 } },
    { id: 'floor-quickdraw-right', part: 'rep-quickdraw-dumbbell', position: [-1150, 1200], rotation: 0, params: { set: INVENTORY.dumbbells.finalCapacity, weight: 35, pose: 0 } },
    { id: 'floor-colorado', part: 'rep-colorado-bar', position: [0, 2850], rotation: 0, params: { finish: 0 } },
  ];
  return validateAssembly({ ...doc, room: structuredClone(PROVISIONAL_ROOM), floorItems,
    appearance: { ...doc.appearance, frameColor: INVENTORY.rack.color } });
}
