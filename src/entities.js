import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0c1a26, roughness: 0.06, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 2.2 });
const tireMat = new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.94 });
const hubMat = new THREE.MeshStandardMaterial({ color: 0xc6cbd4, roughness: 0.24, metalness: 0.92 });
const hubDarkMat = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.45, metalness: 0.7 });
const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.62, metalness: 0.25 });
const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd7dce4, roughness: 0.12, metalness: 1.0 });
const headMat = new THREE.MeshBasicMaterial({ color: 0xfff2c2, toneMapped: false });
const plateMat = new THREE.MeshBasicMaterial({ color: 0xe8e4d8 });

export const CAR_SPECS = {
  sports: { name: 'Vortex GT', maxSpeed: 40, accel: 27, brake: 36, handling: 2.55, reverse: 13, length: 4.55, width: 2.06, wheelR: 0.4, belt: 0.9, roof: 0.56, spoiler: true, stripe: true, colors: [0xff6a1a, 0x16d6d9, 0xf7f1e3, 0xd81e4a, 0x2f6bff, 0xffd11a, 0x9a4dff] },
  muscle: { name: 'Bandit 440', maxSpeed: 37, accel: 23, brake: 31, handling: 2.15, reverse: 12, length: 4.75, width: 2.02, wheelR: 0.42, belt: 0.95, roof: 0.58, spoiler: true, stripe: true, colors: [0xf2b632, 0x1d1f24, 0xc6312b, 0x2a8f6a, 0xefe9dc, 0x4f5cc7] },
  sedan: { name: 'Metro LX', maxSpeed: 31, accel: 15, brake: 27, handling: 2.25, reverse: 10, length: 4.65, width: 1.92, wheelR: 0.37, belt: 0.98, roof: 0.62, colors: [0xd7dbe0, 0x47566b, 0xb23a3a, 0x2d6f78, 0xd9b778, 0x4e4f58, 0x7d2f5c] },
  suv: { name: 'Copa X', maxSpeed: 29, accel: 14, brake: 28, handling: 2.0, reverse: 10, length: 4.85, width: 2.08, wheelR: 0.45, belt: 1.08, roof: 0.72, colors: [0x1f2933, 0xe6e0d4, 0x2f7a5b, 0xc56a2b, 0x7b8a9c] },
  compact: { name: 'Pico', maxSpeed: 26, accel: 13, brake: 26, handling: 2.45, reverse: 9, length: 3.85, width: 1.78, wheelR: 0.34, belt: 0.92, roof: 0.62, colors: [0xffcf3f, 0x53b6e8, 0xf06b8a, 0xf4f1e9, 0x74c58d, 0xcd6dff] },
  taxi: { name: 'Metro Cab', maxSpeed: 30, accel: 15, brake: 27, handling: 2.2, reverse: 10, length: 4.65, width: 1.94, wheelR: 0.37, belt: 0.98, roof: 0.62, taxi: true, colors: [0xf4b922] },
  police: { name: 'P-9 Interceptor', maxSpeed: 34.5, accel: 23, brake: 38, handling: 2.65, reverse: 12, length: 4.8, width: 2.02, wheelR: 0.4, belt: 0.96, roof: 0.58, police: true, spoiler: false, stripe: false, colors: [0x11151d] },
};

export const BOAT_SPECS = {
  speed: { name: 'Reef Runner', maxSpeed: 24, accel: 14, brake: 17, handling: 1.75, reverse: 7, length: 6.2, width: 2.5, colors: [0xff6a1a, 0x16d6d9, 0xf7f1e3, 0xd81e4a, 0x2f6bff, 0xffd11a] },
  cruiser: { name: 'Harbor Cruiser', maxSpeed: 17, accel: 8.5, brake: 12, handling: 1.15, reverse: 5, length: 8.4, width: 3.0, colors: [0xf2efe6, 0x2d6f78, 0xd9b778, 0x7d2f5c, 0x47566b] },
};

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class ParticleSystem {
  constructor(scene, max = 500, additive = true) { this.max = max; this.particles = []; }
  spawn(o) {}
  update(dt) {}
}
