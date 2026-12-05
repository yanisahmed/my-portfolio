'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

/** The server cannot know the preference, so assume motion is allowed. */
function getServerSnapshot() {
  return false;
}

/**
 * Hydration-safe reduced-motion flag.
 *
 * Unlike Motion's `useReducedMotion`, this reads the media query through
 * `useSyncExternalStore` with an explicit server snapshot, so the first
 * client render matches the server-rendered HTML and React never reports a
 * hydration mismatch. The real value is applied immediately afterwards.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
