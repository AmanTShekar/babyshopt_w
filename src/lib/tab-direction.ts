/**
 * Tracks client-side route navigation direction and whether initial hydration finished.
 * Initial SSR and hydration always return { navigated: false, dir: 0 } so first paint / LCP
 * stays instant with zero cloud overlay and zero hydration mismatch.
 */
let hasHydrated = false;
let pendingDir: -1 | 0 | 1 = 0;

export function markNavHydrated(): void {
  hasHydrated = true;
}

export function setTabDirection(dir: -1 | 0 | 1): void {
  pendingDir = dir;
}

export function consumeRouteTransition(): {
  navigated: boolean;
  dir: -1 | 0 | 1;
} {
  if (!hasHydrated) return { navigated: false, dir: 0 };
  const dir = pendingDir;
  pendingDir = 0;
  return { navigated: true, dir };
}
