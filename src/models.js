import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const MODEL_REGISTRY = {
  // Cars (Mint high-quality)
  'car/sedan': 'models/cars/sedan.glb',
  'car/suv': 'models/cars/suv.glb',
  'car/taxi': 'models/cars/taxi.glb',
  'car/police': 'models/cars/police.glb',
  'car/sports': 'models/cars/sports.glb',
  // Boats (Quaternius)
  'boat/speed': 'models/boats/boat.glb',
  'boat/sail': 'models/boats/boat-sail.glb',
  'boat/cruiser': 'models/boats/cruise-ship.glb',
  // Characters (Quaternius, animated)
  'char/male': 'models/characters/male.glb',
  'char/female': 'models/characters/female.glb',
  // Buildings (Mint high-quality)
  'building/a': 'models/buildings/building-1.glb',
  'building/b': 'models/buildings/building-2.glb',
  'building/c': 'models/buildings/building-3.glb',
  'building/d': 'models/buildings/house-1.glb',
  'building/e': 'models/buildings/house-2.glb',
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
