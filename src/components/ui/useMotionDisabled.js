import { useSyncExternalStore } from 'react';

let visitorPaused = false;
const motionListeners = new Set();

export function setMotionPaused(paused) {
  visitorPaused = Boolean(paused);
  motionListeners.forEach((listener) => listener());
}

function subscribeToPause(listener) {
  motionListeners.add(listener);
  return () => motionListeners.delete(listener);
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribeToPause, () => visitorPaused, () => false);
}

function readPreference() {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData);
}

function subscribe(onChange) {
  const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  preference?.addEventListener('change', onChange);
  navigator.connection?.addEventListener?.('change', onChange);
  return () => {
    preference?.removeEventListener('change', onChange);
    navigator.connection?.removeEventListener?.('change', onChange);
  };
}

export function useSystemMotionDisabled() {
  return useSyncExternalStore(subscribe, readPreference, () => true);
}

export function useMotionDisabled() {
  const systemDisabled = useSystemMotionDisabled();
  const paused = useMotionPaused();
  return systemDisabled || paused;
}
