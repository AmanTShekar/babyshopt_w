/**
 * Client-side navigation direction between bottom tabs (Home, Shop, Find, Saved).
 * Always returns 0 on SSR and initial hydration so there are zero hydration mismatches.
 */
let hasHydrated = false;
let pendingDir: -1 | 0 | 1 = 0;

export function markNavHydrated(): void {
  hasHydrated = true;
}

export function setTabDirection(dir: -1 | 0 | 1): void {
  pendingDir = dir;
}

export function consumeTabDirection(): -1 | 0 | 1 {
  if (!hasHydrated) return 0;
  const dir = pendingDir;
  pendingDir = 0;
  return dir;
}
