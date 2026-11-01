import * as THREE from 'three';
const original = new WeakMap<THREE.Material, { emissive: THREE.Color; emissiveIntensity: number }>();
/** Per-instance materials are owned by InstanceSync. Tint only presentation; preserve authored emissive values. */
export function interactionHighlight(root: THREE.Object3D, active: boolean) {
  root.traverse(object => {
    if (!(object instanceof THREE.Mesh)) return;
    for (const material of (Array.isArray(object.material) ? object.material : [object.material])) {
      if (!(material instanceof THREE.MeshStandardMaterial)) continue;
      if (active) {
        if (!original.has(material)) original.set(material, { emissive: material.emissive.clone(), emissiveIntensity: material.emissiveIntensity });
        material.emissive.set('#39754b'); material.emissiveIntensity = .32;
      } else {
        const saved = original.get(material);
        if (saved) { material.emissive.copy(saved.emissive); material.emissiveIntensity = saved.emissiveIntensity; original.delete(material); }
      }
    }
  });
}
/** Export restores the original material on a clone, without changing the live highlighted model. */
export function originalHighlight(material: THREE.Material) {
  const saved = original.get(material);
  return saved ? { emissive: saved.emissive.clone(), emissiveIntensity: saved.emissiveIntensity } : {};
}
