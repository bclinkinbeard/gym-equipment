/** Owner equipment. Published envelopes and provisional choices: ../research/home-equipment.md. */
import { defineFloorPart } from '../floor-part.ts';
import { inch, treadFootprint, type TreadmillSpec } from './cardio.ts';

export const S24_SIZE = { width: inch(21.7), depth: inch(55.8), height: inch(61.5) };
export const EQUINOX_SIZE = { width: inch(50.9), depth: inch(45.9), height: inch(77.7) };
export const NT_2450_SPEC: TreadmillSpec = {
  // 2022 model, independent of the later 1750. Small sections and folded height are visual estimates.
  L: inch(81.25), W: inch(39.25), H: inch(59.25), stepUp: 254,
  belt: [inch(22), inch(60)],
  deck: { w: 820, front: inch(81.25) - inch(60) - 70, bottom: 88, rail: 262, cap: 70 },
  hood: { s0: 110, s1: 510, h: 320, w: 800 },
  base: { rear: 1120, w: 800, h: 70 }, frame: 'z',
  upright: { s0: 90, h0: 20, s1: 915, h1: 1060, depth: 100, thick: 70, x: 460, arm: [280, 1090] },
  console: 'nt2450',
  display: { w: 550, h: 330, t: 42, glass: [487, 274], s: 300, top: inch(59.25), tilt: 8 },
  fold: { s: 480, h: 170, L: 1120, H: 1750 },
  colors: { frame: '#202124', accent: '#c8102e', trim: '#303236' }, brand: 'NordicTrack',
};
const vendor = (brand: string, url: string, product: string, reconstruction: string) => ({
  vendor: brand, url, credit: `${brand} — ${product}`, trademark: `${brand} trademarks belong to their respective owners.`,
  reconstruction: `Independent reconstruction. ${reconstruction} Internal details estimated; layout scenery, excluded from print export.`,
});
export const S24 = defineFloorPart({
  id: 'nordictrack-s24', name: 'NordicTrack S24 Studio Bike', title: 'NordicTrack S24 Studio Bike', noun: 'bike', section: 'Cardio',
  description: 'NTEX24125 studio bike with front flywheel, black frame, rear hand-weight cradle and 24-inch display. Independent reconstruction from product imagery and published dimensions; NordicTrack trademarks belong to iFIT.',
  params: [], footprint: S24_SIZE, placement: { side: 'left', gap: 700 },
  vendor: vendor('NordicTrack', 'https://www.costco.com/p/-/nordictrack-s24-bike/4000324018', 'S24 · NTEX24125', '55.8 × 21.7 × 61.5 inch envelope. Seat and handlebar positions are a fixed illustrative fit.'),
});
export const COMMERCIAL_2450 = defineFloorPart({
  id: 'nordictrack-commercial-2450', name: 'NordicTrack Commercial 2450', title: 'NordicTrack Commercial 2450', noun: 'treadmill', section: 'Cardio',
  description: '2022 Commercial 2450 · NTL17122K1F with 22-inch display and Z-frame. Independent reconstruction; NordicTrack trademarks belong to iFIT.',
  params: [{ key: 'pose', label: 'Deck', default: 0, options: [0, 1], format: v => ['Down · in use', 'Folded · estimated'][v] }],
  footprint: p => treadFootprint(NT_2450_SPEC, !!p.pose),
  clearance: p => { const f = treadFootprint(NT_2450_SPEC, !!p.pose); return p.pose ? f : { width: f.width + 1220, depth: f.depth + 2440, offset: [0, -1220] }; },
  placement: { side: 'left', gap: 800 },
  vendor: vendor('NordicTrack', 'https://www.nordictrack.com/product/commercial-2450-treadmill', 'Commercial 2450 · 2022 NTL17122K1F', '81.25 × 39.25 × 59.25 inch supplier-listed envelope, 22 × 60 inch belt and 22-inch display. The NTL17122 manual gives a smaller rounded footprint; measurements are not owner-verified. Folded pose and small frame details remain estimates.'),
});
export const EQUINOX = defineFloorPart({
  id: 'sun-home-equinox-2', name: 'Sun Home Equinox 2 sauna', title: 'Sun Home Equinox 2-Person Sauna', noun: 'sauna', section: 'Room decor',
  description: 'EQUINOX2 / Amplify: matte black horizontal cladding, eucalyptus interior, slatted wall heaters, front-corner full-spectrum heaters and two-person bench. Glass is represented by its perimeter so the interior remains visible. Independent reconstruction; Sun Home and Sunlighten trademarks belong to their owners.',
  params: [], footprint: EQUINOX_SIZE, placement: { side: 'back', gap: 300 },
  vendor: vendor('Sun Home Saunas', 'https://sunhomesaunas.com/products/sun-home-equinox-2-person-full-spectrum-infrared-sauna', 'Equinox 2 · EQUINOX2', '50.9 × 45.9 × 77.7 inch cabinet; 45.4 × 39.9 × 70.3 inch interior; 45.2 × 20.2 inch bench, 19.5 inches above the interior floor; 28-inch doorway and five 2-inch feet. Assembly-guide heater placement and photo-derived cladding/guards. Door handle stays within the planning envelope; glass outline, floor elevation, panel thicknesses and small fittings remain approximations. Door swing and installation clearances are not modeled.'),
});
export const EVERLAST_BAG = defineFloorPart({
  id: 'everlast-heavy-bag', name: 'Everlast 70 lb heavy bag', title: 'Everlast 70 lb Heavy Bag · Black / Red', noun: 'heavy bag', section: 'Accessories',
  description: 'Owner-confirmed black 70-lb bag with red lettering. Owner-confirmed body: 43.3 inches long × 14 inches diameter. Hanging height remains adjustable. Ceiling-joist installation with an approximate Firstlaw Fitness Spider Mount and adjustable mount height. Match mount height to your room ceiling. Independent reconstruction; Everlast trademarks belong to Everlast.',
  params: [
    { key: 'diameter', label: 'Bag diameter', default: 355.6, options: [304.8, 330.2, 342.9, 355.6, 368.3], format: v => `${Math.round(v / 25.4 * 10) / 10} in` },
    { key: 'length', label: 'Bag body length', default: 1099.82, options: [863.6, 1016, 1099.82, 1181.1, 1346.2], format: v => `${Math.round(v / 25.4 * 10) / 10} in` },
    { key: 'bottomHeight', label: 'Bottom above floor', default: 600, options: Array.from({ length: 21 }, (_, i) => i * 50), format: v => `${v} mm` },
    { key: 'mountHeight', label: 'Ceiling mount height', default: 2700, options: p => Array.from({ length: 39 }, (_, i) => 2100 + i * 50).filter(h => h >= p.bottomHeight + p.length + 550), format: v => `${v} mm` },
  ],
  footprint: p => ({ width: Math.max(p.diameter, 438.2), depth: Math.max(p.diameter, 342.9) }), placement: { side: 'front', gap: 1000 },
  vendor: vendor('Everlast', 'https://www.everlast.com/collections/boxing-punching-bags-heavy-bags-stands', '70 lb heavy bag · owner-confirmed black / red', 'Default 14-inch diameter × 43.3-inch body is owner-confirmed (355.6 × 1099.82 mm). Bottom height defaults to an estimated 600 mm; straps rise 400 mm above the body. Approximate Firstlaw Fitness Spider Mount assembly: 438.2 × 342.9 × 152.4 mm; ceiling height and chain drop are adjustable planning values. Swing and training clearances are not modeled. Firstlaw Fitness trademarks belong to Firstlaw Fitness.'),
});
export const PARTS = [S24, COMMERCIAL_2450, EQUINOX, EVERLAST_BAG] as const;
