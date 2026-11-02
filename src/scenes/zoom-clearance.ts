import { Object3D, Raycaster, Vector3 } from 'three';

/** Keep a zoom step outside visible surfaces, including steps that would cross an entire object. */
export function clearZoomPosition(from: Vector3, to: Vector3, roots: Object3D[], clearance = 60): Vector3 {
  const direction = to.clone().sub(from), distance = direction.length();
  if (distance < 1e-6) return to.clone();
  const ray = new Raycaster(from, direction.normalize(), 0, distance + clearance);
  const hit = ray.intersectObjects(roots, true).find(hit => {
    for (let object: Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
    return true;
  });
  return hit ? from.clone().addScaledVector(direction, Math.min(distance, Math.max(0, hit.distance - clearance))) : to.clone();
}
