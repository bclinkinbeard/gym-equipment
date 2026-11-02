import type { ManifoldAPI, SolidPart } from '../types.ts';
import { EQUINOX_SIZE } from '../floor-parts/home-equipment.ts';
import { F, finish, withCardioKit } from './cardio-kit.ts';

// Published dimensions and visual estimates are distinguished in research/home-equipment.md.
export const EQUINOX_INTERIOR = { width: 1153.16, depth: 1013.46, height: 1785.62, benchWidth: 1148.08, benchDepth: 513.08, benchHeight: 495.3 };

export function buildEquinox(api: ManifoldAPI): SolidPart[] {
  const { width: W, depth: D, height: H } = EQUINOX_SIZE;
  const I = EQUINOX_INTERIOR;
  return withCardioKit(api, 'Equinox 2 sauna', D, K => {
    const black = finish('source', '#292a29', 0, .82);
    const recess = finish('source', '#141615', 0, .9);
    const wood = finish('source', '#c18c57', 0, .78);
    const woodLight = finish('source', '#ca9864', 0, .78);
    const woodDark = finish('source', '#b5804c', 0, .82);
    const heater = finish('source', '#171816', 0, .96);
    const front = -D / 2, rear = D / 2, floor = 121.92, ceiling = floor + I.height;
    const bottom = 50.8, wallTop = H - 65, wallH = wallTop - floor;
    const door = 711.2, innerRear = I.depth / 2, innerFront = -I.depth / 2;
    const wallT = (W - I.width) / 2;
    K.add('Cabinet base and roof', black,
      K.box([W, D, floor - 10 - bottom], [0, 0, (floor - 10 + bottom) / 2]),
      K.box([W, D, H - ceiling - 8], [0, 0, (H + ceiling + 8) / 2]),
      K.cut(K.box([W, D, 10], [0, 0, floor - 5]), [K.box([I.width, I.depth, 12], [0, 0, floor - 5])]),
      K.cut(K.box([W, D, 8], [0, 0, ceiling + 4]), [K.box([I.width, I.depth, 10], [0, 0, ceiling + 4])]));
    // Assembly guide: four corner feet plus one central foot, not six perimeter feet.
    for (const [x, y] of [[-W / 2 + 90, front + 90], [W / 2 - 90, front + 90], [-W / 2 + 90, rear - 90], [W / 2 - 90, rear - 90], [0, 0]])
      K.add('Cabinet feet', F.rubber, K.disc([x, y, bottom / 2], 'z', 82, bottom, 24));
    K.add('Wall cores', recess,
      K.box([W - 24, (D - I.depth) / 2 - 20, wallH], [0, (rear + innerRear - 4) / 2, (floor + wallTop) / 2]));
    for (const sign of [-1, 1]) {
      K.add('Wall cores', recess, K.box([wallT - 20, D - 24, wallH], [sign * (I.width / 2 + 8 + (wallT - 20) / 2), 0, (floor + wallTop) / 2]));
      const panelW = (W - door) / 2 - 54, panelX = sign * (door / 2 + 27 + panelW / 2);
      K.add('Front panel backing', recess, K.box([panelW + 8, 45, wallH], [panelX, front + 38, (floor + wallTop) / 2]));
      for (const x of [sign * (W / 2 - 28), sign * (door / 2 + 13)])
        K.add('Front stiles', black, K.box([26, 62, wallH], [x, front + 31, (floor + wallTop) / 2]));
      // Individual boards leave real shadow gaps; the former seam strips were buried in the walls.
      const rows = 19, pitch = wallH / rows;
      for (let n = 0; n < rows; n++) {
        const z = floor + (n + .5) * pitch;
        K.add('Horizontal exterior boards', black,
          K.box([panelW, 12, pitch - 4], [panelX, front + 16, z]),
          K.box([12, D - 112, pitch - 4], [sign * (W / 2 - 12), 0, z]));
      }
      for (const y of [front + 32, rear - 32])
        K.add('Side corner trim', black, K.box([24, 40, wallH], [sign * (W / 2 - 12), y, (floor + wallTop) / 2]));
    }
    for (let n = 0; n < 19; n++) {
      const pitch = wallH / 19;
      K.add('Rear exterior boards', black, K.box([W - 80, 12, pitch - 4], [0, rear - 12, floor + (n + .5) * pitch]));
    }
    // Horizontal eucalyptus lining, with restrained board-to-board variation.
    const woodFinishes = [wood, woodLight, wood, woodDark];
    for (let n = 0; n < 18; n++) {
      const pitch = I.height / 18, z = floor + (n + .5) * pitch, f = woodFinishes[n % 4];
      K.add(`Interior boards ${n % 4}`, f, K.box([I.width, 8, pitch - 1.5], [0, innerRear + 4, z]));
      for (const sign of [-1, 1]) K.add(`Interior boards ${n % 4}`, f, K.box([8, I.depth, pitch - 1.5], [sign * (I.width / 2 + 4), 0, z]));
    }
    for (let n = 0; n < 12; n++) {
      const pitch = I.width / 12, x = -I.width / 2 + (n + .5) * pitch;
      K.add(`Floor and ceiling boards ${n % 4}`, woodFinishes[n % 4],
        K.box([pitch - 2, I.depth, 10], [x, 0, floor - 5]),
        K.box([pitch - 2, I.depth, 8], [x, 0, ceiling + 4]));
    }
    const benchTop = floor + I.benchHeight, benchFront = innerRear - I.benchDepth;
    for (let n = 0; n < 6; n++) {
      const pitch = I.benchDepth / 6;
      K.add('Bench seat', n % 2 ? wood : woodLight, K.box([I.benchWidth, pitch - 2, 32], [0, benchFront + (n + .5) * pitch, benchTop - 16]));
    }
    K.add('Bench front rail', woodDark, K.box([I.benchWidth, 28, 90], [0, benchFront + 14, benchTop - 77]));
    for (const x of [-I.benchWidth / 2 + 20, I.benchWidth / 2 - 20])
      K.add('Bench supports', wood, K.box([40, I.benchDepth - 25, I.benchHeight - 32], [x, innerRear - I.benchDepth / 2, floor + (I.benchHeight - 32) / 2]));
    // Four FIR panels: two rear panels and one on each side, above the bench.
    const heaterBottom = benchTop + 72, heaterTop = 1590, heaterH = heaterTop - heaterBottom;
    const heaterZ = (heaterTop + heaterBottom) / 2;
    for (const sign of [-1, 1]) {
      const panelW = (I.width - 110) / 2, x = sign * (panelW / 2 + 12);
      K.add('Rear FIR panels', heater, K.box([panelW, 12, heaterH], [x, innerRear - 6, heaterZ]));
      for (const edge of [-1, 1]) K.add('Rear guard frames', wood, K.box([24, 24, heaterH + 32], [x + edge * panelW / 2, innerRear - 26, heaterZ]));
      K.add('Side FIR panels', heater, K.box([12, 670, heaterH], [sign * (I.width / 2 - 6), 100, heaterZ]));
      for (const y of [-235, 100, 435]) K.add('Side guard frames', wood, K.box([24, 24, heaterH + 32], [sign * (I.width / 2 - 26), y, heaterZ]));
      for (let n = 0; n <= 11; n++) {
        const z = heaterBottom + n * heaterH / 11;
        K.add('Rear guard slats', woodLight, K.box([panelW + 24, 23, 14], [x, innerRear - 27, z]));
        K.add('Side guard slats', woodLight, K.box([23, 694, 14], [sign * (I.width / 2 - 27), 100, z]));
      }
      // Assembly guide pp. 6–7: tall covered heaters span the two front corners diagonally.
      const cornerX = sign * (I.width / 2 - 100), y = innerFront + 100;
      const corner = (size: [number, number, number], z: number) => K.move(K.rotate(K.box(size, [0, 0, 0]), [0, 0, sign * 45]), [cornerX, y, z]);
      K.add('Front full-spectrum heaters', heater, corner([220, 30, 1250], floor + 655));
      for (const dx of [-122, 122]) {
        const rail = K.box([24, 42, 1310], [dx, 0, 0]);
        K.add('Full-spectrum heater guards', wood, K.move(K.rotate(rail, [0, 0, sign * 45]), [cornerX, y, floor + 655]));
      }
      for (const z of [floor + 12, floor + 1298]) K.add('Full-spectrum heater guards', wood, corner([268, 55, 24], z));
    }
    const glassY = front + 45, glassLow = floor + 8, glassHigh = ceiling - 12;
    // The shared solid renderer is opaque: retain a subtle glass edge, not an opaque fake pane.
    const glass = finish('source', '#8eaca9', .1, .18);
    K.add('Glass door perimeter', glass,
      K.box([door - 8, 6, 3], [0, glassY, glassLow]), K.box([door - 8, 6, 3], [0, glassY, glassHigh]));
    for (const sign of [-1, 1]) K.add('Glass door perimeter', glass, K.box([3, 6, glassHigh - glassLow], [sign * (door / 2 - 4), glassY, (glassLow + glassHigh) / 2]));
    for (const z of [glassLow + 18, glassHigh - 18]) K.add('Door hinges', F.steel, K.box([54, 18, 36], [door / 2 - 29, glassY, z]));
    const handleX = -door / 2 + 105, handleZ = 1040;
    for (const y of [front + 12, front + 78]) K.add('Door pulls', woodDark, K.box([32, 24, 390], [handleX, y, handleZ]));
    for (const z of [handleZ - 155, handleZ + 155]) K.add('Handle standoffs', wood, K.rod([handleX, front + 18, z], [handleX, front + 78, z], 18));
    K.add('Door jamb lining', woodDark, K.box([door, 45, 16], [0, front + 50, floor + 8]));
    for (const x of [-320, 320]) {
      K.add('Ceiling light bezels', F.steel, K.disc([x, -130, ceiling - 3], 'z', 64, 6, 24));
      K.add('Ceiling lights', finish('source', '#ffe4ad', 0, .35), K.disc([x, -130, ceiling - 7], 'z', 49, 3, 24));
    }
  });
}
