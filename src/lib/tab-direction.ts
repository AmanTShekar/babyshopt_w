/**
 * Tracks client-side route navigation direction and whether the initial route
 * has already finished hydrating inside PageTransition itself.
 * Only PageTransition calls markRouteMounted() in its own useEffect, making
 * initial SSR/hydration 100% immune to React #418 races with Navbar/TabBar
 * and avoiding usePathname() so static/partial prerendering stays instant.
 */
let initialRouteMounted = false;
let pendingDir: -1 | 0 | 1 = 0;

export function markRouteMounted(): void {
  initialRouteMounted = true;
  pendingDir = 0;
}

export function setTabDirection(dir: -1 | 0 | 1): void {
  pendingDir = dir;
}

export function consumeRouteTransition(): {
  navigated: boolean;
  dir: -1 | 0 | 1;
} {
  if (!initialRouteMounted) {
    return { navigated: false, dir: 0 };
  }
  return { navigated: true, dir: pendingDir };
}
