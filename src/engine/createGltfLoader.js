import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

let sharedDracoLoader = null;

/**
 * Returns a shared DRACOLoader configured to use the local offline WASM decoder
 * bundled in public/draco/ (served as application/wasm and cached by the PWA).
 */
export function getSharedDracoLoader() {
  if (!sharedDracoLoader) {
    sharedDracoLoader = new DRACOLoader();
    sharedDracoLoader.setDecoderPath('./draco/');
    sharedDracoLoader.setDecoderConfig({ type: 'wasm' });
    sharedDracoLoader.preload();
  }
  return sharedDracoLoader;
}

export function createDracoGLTFLoader() {
  const loader = new GLTFLoader();
  loader.setDRACOLoader(getSharedDracoLoader());
  return loader;
}
