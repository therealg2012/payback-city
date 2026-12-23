import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const MODEL_REGISTRY = {
  'car/sedan': 'models/cars/sedan.glb',
  'car/suv': 'models/cars/suv.glb',
  'car/taxi': 'models/cars/taxi.glb',
  'car/police': 'models/cars/police.glb',
  'car/sports': 'models/cars/hatchback-sports.glb',
  'car/delivery': 'models/cars/delivery.glb',
  'car/ambulance': 'models/cars/ambulance.glb',
  'boat/speed': 'models/boats/boat-speed-a.glb',
  'boat/sail': 'models/boats/boat-sail-a.glb',
  'boat/tug': 'models/boats/boat-tug-a.glb',
  'char/male': 'models/characters/male-a.glb',
  'char/female': 'models/characters/female-a.glb',
  'building/a': 'models/buildings/building-type-a.glb',
  'building/b': 'models/buildings/building-type-b.glb',
  'building/c': 'models/buildings/building-type-c.glb',
  'building/d': 'models/buildings/building-type-d.glb',
  'building/e': 'models/buildings/building-type-e.glb',
  'tree/large': 'models/trees/tree-large.glb',
  'tree/small': 'models/trees/tree-small.glb',
};

const cache = new Map();
const loader = new GLTFLoader();

export function loadModel(name) {
  if (cache.has(name)) return Promise.resolve(cache.get(name));
  const path = MODEL_REGISTRY[name];
  if (!path) return Promise.resolve(null);
  return new Promise((resolve) => {
    loader.load(
      path,
      (gltf) => {
        const scene = gltf.scene || gltf.scenes[0];
        scene.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
            if (o.material) o.material.envMapIntensity = 0.6;
          }
        });
        cache.set(name, scene);
        resolve(scene);
      },
      undefined,
      (err) => {
        console.warn('Model load failed:', name, err);
        cache.set(name, null);
        resolve(null);
      }
    );
  });
}

export async function preloadModels() {
  const names = Object.keys(MODEL_REGISTRY);
  await Promise.all(names.map((n) => loadModel(n)));
}

export function getModel(name) {
  const scene = cache.get(name);
  if (!scene) return null;
  return scene.clone(true);
}

export function hasModel(name) {
  return cache.get(name) != null;
}
