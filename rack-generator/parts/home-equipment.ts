import type { ManifoldAPI, NumericParams, SolidPart, Vec2, Vec3 } from '../types.ts';
import everlastWordmark from '../reference/everlast/wordmark-contours.json';
import { floorDefinition } from '../floor-part.ts';
import { S24, S24_SIZE, EQUINOX, EVERLAST_BAG, COMMERCIAL_2450, NT_2450_SPEC } from '../floor-parts/home-equipment.ts';
import { F, finish, withCardioKit } from './cardio-kit.ts';
import { sideWord } from './cardio-bikes.ts';
import { buildEquinox } from './equinox.ts';
import { buildTreadmill } from './cardio-treadmills.ts';

export function buildS24(api: ManifoldAPI): SolidPart[] {
  const { width: W, depth: L, height: H } = S24_SIZE;
  return withCardioKit(api, 'NordicTrack S24', L, K => {
    const P = K.P, black = finish('source', '#252629', .25, .5);
    for (const s of [48, L - 48]) {
      K.add('Stabilizers', black, K.pad(W, 96, 48, 18, P(s, 14)));
      for (const x of [-W / 2 + 35, W / 2 - 35]) K.add('Leveling feet', F.rubber, K.disc(P(s, 7, x), 'z', 50, 14, 24));
    }
    K.add('Steel frame', black,
      K.bar(P(48, 60), P(L - 48, 60), 65, 55, 10),
      K.bar(P(100, 70), P(365, 900), 76, 90, 12),
      K.bar(P(L - 70, 70), P(950, 450), 65, 65, 10),
      K.bar(P(950, 400), P(1080, 1000), 65, 85, 10),
      K.bar(P(950, 450), P(365, 900), 95, 120, 12));
    K.add('Flywheel', F.plasticGrey, K.disc(P(330, 400), 'x', 470, 85));
    K.add('Flywheel trim', black, K.disc(P(330, 400), 'x', 425, 92));
    const guard = K.hull([K.disc(P(900, 390), 'x', 310, 120), K.disc(P(330, 400), 'x', 200, 120)]);
    const guardWindow = K.hull([K.bar(P(570, 365, -59), P(710, 390, -59), 8, 70, 3)]);
    const otherRelief = K.bar(P(570, 365, 59), P(710, 390, 59), 8, 70, 3);
    K.add('Drive housing', F.plastic, K.cut(guard, [guardWindow, otherRelief]));
    for (const side of [-1, 1]) {
      K.add('Drive guard ribs', black, K.bar(P(540, 305, side * 63), P(730, 335, side * 63), 8, 14, 4));
      K.add('Crank hubs', F.plasticGrey, K.disc(P(900, 390, side * 67), 'x', 165, 12));
    }
    // Empty bottle cage on the sloping central tube; no bottle is included in the product.
    K.add('Bottle cage', F.plastic, K.bar(P(690, 710), P(780, 615), 82, 8, 4),
      K.pipe([P(685, 740, -43), P(795, 630, -43), P(800, 610, 0), P(795, 630, 43), P(685, 740, 43)], 9, 12));
    K.add('Inner handlebar bridge', F.foam, K.pipe([P(420, 1115, -214), P(320, 1190, -115), P(300, 1205), P(320, 1190, 115), P(420, 1115, 214)], 30));
    K.add('Saddle carriage', F.plasticGrey, K.bar(P(1010, 1000), P(1190, 1000), 50, 30, 5));
    K.add('Carriage lever', F.plastic, K.rod(P(1140, 990), P(1150, 940), 16), K.bar(P(1150, 940), P(1220, 940), 20, 15, 5));
    for (const side of [-1, 1] as const) {
      const pedal = P(900 + side * 100, 390 - side * 137, side * 140);
      K.add('Cranks', F.steel, K.bar(P(900, 390, side * 76), pedal, 18, 30, 5));
      K.add('Pedals and toe cages', F.rubber, K.pad(95, 125, 22, 12, [pedal[0] + side * 38, pedal[1], pedal[2]]), K.pipe([[pedal[0] + side * 8, pedal[1] - 30, pedal[2] + 22], [pedal[0] + side * 8, pedal[1] - 50, pedal[2] + 80], [pedal[0] + side * 68, pedal[1] - 50, pedal[2] + 80], [pedal[0] + side * 68, pedal[1] - 30, pedal[2] + 22]], 8, 12));
      sideWord(K, 'NordicTrack', 24, P(950, 450), P(365, 900), .53, side, 49, ['Frame lettering', F.white], 290);
      const wheel = K.wheel(P(38, 40, side * (W / 2 - 65)), 65, 30);
      K.add('Transport wheels', F.rubber, wheel.tyre); K.add('Wheel hubs', F.steel, wheel.hub);
      K.add('Handlebar', F.foam, K.pipe([P(460, 1110), P(460, 1110, side * 210), P(235, 1150, side * 235), P(150, 1230, side * 235)], 32));
      K.add('Quick controls', F.plasticGrey, K.box([34, 55, 16], P(270, 1160, side * 235)));
      K.add('Rear weight cradle', black, K.bar(P(1100, 935, side * 65), P(1250, 935, side * 65), 22, 22));
      K.add('Included hand weights', F.rubber, K.rod(P(1220, 950, side * 65), P(1220, 950, side * 155), 25), K.disc(P(1220, 950, side * 65), 'x', 62, 40, 6), K.disc(P(1220, 950, side * 155), 'x', 62, 40, 6));
    }
    K.add('Adjustable posts', F.plasticGrey, K.bar(P(370, 870), P(410, 1110), 48, 55, 5), K.bar(P(1060, 900), P(1100, 1030), 40, 48, 4));
    K.add('Saddle', F.foam, K.hull([K.pad(230, 100, 48, 30, P(1140, 1030)), K.pad(65, 95, 38, 22, P(1000, 1030))]));
    for (const [s, z] of [[430, 850], [1100, 930]]) K.add('Adjustment handles', F.plastic,
      K.disc(P(s, z, 68), 'x', 36, 28, 24), K.bar(P(s, z, 80), P(s + 65, z - 20, 80), 16, 18, 5));
    K.add('Resistance knob', F.plastic, K.disc(P(470, 900), 'z', 52, 35));
    K.add('Screen mast', black, K.pipe([P(370, 1110), P(260, 1080), P(120, 1080), P(120, H - 220)], 48, 20));
    K.screen(548, 430, 38, P(180, H - 215), [0, 1, 0], [0, 0, 1], [531, 299]);
    K.add('Speaker and fan strip', F.plasticGrey, K.box([520, 8, 74], P(185, H - 380)));
    for (let i = 0; i < 6; i++) for (const x of [-174, 0, 174]) K.add('Fan grille', F.plastic, K.box([154, 2, 3], P(190, H - 405 + i * 10, x)));
  });
}

export { buildEquinox } from './equinox.ts';

export function buildEverlastBag(api: ManifoldAPI, p: NumericParams): SolidPart[] {
  const D = p.diameter, H = p.length;
  const parts = withCardioKit(api, 'Everlast heavy bag', D, K => {
    const fabric = finish('source', '#17181b', 0, .95);
    K.add('Bag body', fabric, K.lathe([[0, 0], [D / 2 - 20, 0], [D / 2, 22], [D / 2, H - 22], [D / 2 - 20, H], [0, H]], [0, 0, 0], 'z', 64));
    for (const z of [28, H - 28]) K.add('Stitched seams', F.plasticGrey, K.ring([0, 0, z], 'z', D, D - 3, 3, 64));
    for (const x of [-1, 1]) for (const y of [-1, 1]) K.add('Suspension webbing', fabric, K.bar([x * D * .35, y * D * .35, H - 95], [x * 12, y * 12, H + 335], 24, 4));
    K.add('Suspension ring', F.steel, K.hoop([0, 0, H + 370], 'y', 52, 8, 32));
    const top = p.mountHeight - p.bottomHeight, mw = 438.2, md = 342.9;
    const mount = finish('source', '#232528', .45, .5);
    const plate = K.pad(mw, md, 8, 12, [0, 0, top - 8]);
    const opening = K.pad(mw - 90, md - 100, 12, 62, [0, 0, top - 10]);
    const slots = [-1, 1].flatMap(sx => [-1, 1].map(sy => K.pad(12, 28, 12, 5, [sx * (mw / 2 - 16), sy * (md / 2 - 25), top - 10])));
    K.add('Spider mounting plate', mount, K.cut(plate, [opening, ...slots]));
    K.add('Spider swivel', mount, K.disc([0, 0, top - 105], 'z', 90, 16), K.hoop([0, 0, top - 130], 'y', 36.8, 8, 24));
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      K.add('Hub bolts', F.steel, K.disc([32 * Math.cos(angle), 32 * Math.sin(angle), top - 116], 'z', 12, 8, 6));
    }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      K.add('Corner gussets', mount, K.slab([[sx * (mw / 2 - 28), sy * (md / 2 - 20)], [sx * 80, sy * (md / 2 - 20)], [sx * (mw / 2 - 28), sy * 55]], top - 14, 6, 4));
      // Links and springs have staggered outer anchors, alternating around the hub.
      const a: Vec3 = [sx * 95, sy * 140, top - 22], b: Vec3 = [sx * 14, sy * 35, top - 100];
      K.add('Spider support arms', mount, K.bar([sx * 180, sy * 70, top - 15], [sx * 38, sy * 10, top - 100], 20, 8, 3));
      for (const at of [[sx * 180, sy * 70, top - 20], [sx * 95, sy * 140, top - 20]] as Vec3[]) K.add('Mount bolts', F.steel, K.disc(at, 'z', 18, 10, 6));
      const delta = b.map((v, i) => v - a[i]), length = Math.hypot(...delta), d = delta.map(v => v / length);
      const u = [-d[1], d[0], 0], ul = Math.hypot(...u); for (let i = 0; i < 3; i++) u[i] /= ul;
      const v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
      const points: Vec3[] = Array.from({ length: 81 }, (_, i) => {
        const t = .1 + .8 * i / 80, angle = i / 80 * Math.PI * 20;
        return a.map((value, j) => value + delta[j] * t + 8 * (u[j] * Math.cos(angle) + v[j] * Math.sin(angle))) as Vec3;
      });
      K.add('Spider suspension springs', F.steel, K.pipe(points, 3, 6), K.rod(a, points[0], 3, 8), K.rod(points[points.length - 1], b, 3, 8));
      K.add('Spring eyes', F.steel, K.hoop(a, 'z', 12, 3, 16, 6), K.hoop(b, 'z', 12, 3, 16, 6));
    }
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      K.add('Strap anchor stitching', F.plasticGrey, K.bar([x * D * .35, y * D * .35, H - 92], [x * D * .35, y * D * .35, H - 30], 27, 5));
    }
    const chainBottom = H + 396, chainTop = top - 148;
    const links = Math.max(2, Math.ceil((chainTop - chainBottom) / 25));
    for (let i = 0; i < links; i++) K.add('Adjustable suspension chain', F.steel, K.hoop([0, 0, chainBottom + (chainTop - chainBottom) * i / (links - 1)], i % 2 ? 'x' : 'y', 28, 5, 16, 6));
    // Official wordmark contours retain the distinctive bowed slab-serif lettering.
    // Project through the front half of the bag, then trim to its exact surface.
    const logoScale = D * .84 / everlastWordmark.width;
    const outline = K.k(new K.C(everlastWordmark.loops as Vec2[][], 'EvenOdd'));
    const centered = K.k(outline.translate([-everlastWordmark.width / 2, -everlastWordmark.height / 2]));
    const scaled = K.k(centered.scale([logoScale, logoScale]));
    const lettering = K.place(K.k(scaled.extrude(D / 2 + 1)), [0, 0, H * .73], [1, 0, 0], [0, 0, 1]);
    const shell = K.ring([0, 0, H * .73], 'z', D, D - 3, everlastWordmark.height * logoScale + 2, 64);
    const inlay = K.inter(lettering, shell);
    // A flush inlay avoids coplanar surfaces and keeps the logo in geometry exports.
    K.transformGroups(['Bag body'], body => K.cut(body, [inlay]));
    K.add('Red lettering', F.red, inlay);
  });
  // The bag uses floor coordinates for dragging but retains a real gap below the body.
  for (const part of parts) { const original = part.solid; part.solid = original.translate([0, 0, p.bottomHeight]); original.delete(); }
  return parts;
}

export const definitions = [
  floorDefinition(S24, api => buildS24(api)),
  floorDefinition(COMMERCIAL_2450, (api, p) => {
    return buildTreadmill(api, NT_2450_SPEC, p, COMMERCIAL_2450.id);
  }),
  floorDefinition(EQUINOX, api => buildEquinox(api)),
  floorDefinition(EVERLAST_BAG, buildEverlastBag),
];
