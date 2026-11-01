import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { interactionHighlight } from './interaction-highlight.ts';
import { cloneAppliedAssembly, pickupAppearance } from './pickup-materials.ts';

test('hover and selection tint restores authored materials and never leaks into an export', () => {
  const material = new THREE.MeshStandardMaterial({ color: '#112233', emissive: '#123456', emissiveIntensity: .7 });
  const root = new THREE.Group(), mesh = new THREE.Mesh(new THREE.BoxGeometry(), material);
  root.add(mesh);
  const original = material.emissive.getHex();
  interactionHighlight(root, true);
  interactionHighlight(root, true);
  pickupAppearance(root, true);
  const exported = cloneAppliedAssembly(root);
  const copy = (exported.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
  assert.equal(copy.emissive.getHex(), original);
  assert.equal(copy.emissiveIntensity, .7);
  assert.equal(copy.opacity, 1);
  assert.notEqual(material.emissive.getHex(), original);
  interactionHighlight(root, false);
  pickupAppearance(root, false);
  assert.equal(material.emissive.getHex(), original);
  assert.equal(material.emissiveIntensity, .7);
  assert.equal(material.opacity, 1);
});
