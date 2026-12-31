export type DeviceTier = "rich" | "balanced" | "lite";

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

/**
 * Privacy-safe progressive quality tier based on standard browser hints.
 * Never fingerprints users or requests permissions.
 * Always defaults safely to "balanced" during SSR.
 */
export function detectDeviceTier(): DeviceTier {
  if (typeof window === "undefined") return "balanced";

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return "lite";
    }

    const nav = navigator as NavigatorWithHints;
    const conn = nav.connection;
    if (
      conn?.saveData ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g"
    ) {
      return "lite";
    }

    const cores = nav.hardwareConcurrency;
    const memory = nav.deviceMemory;

    if (
      (typeof cores === "number" && cores <= 2) ||
      (typeof memory === "number" && memory <= 2)
    ) {
      return "lite";
    }

    if (
      (typeof cores === "number" && cores <= 4) ||
      (typeof memory === "number" && memory <= 4)
    ) {
      return "balanced";
    }

    // Modern desktop or high-core mobile/tablet without Save-Data
    return "rich";
  } catch {
    return "balanced";
  }
}

export function getActiveDeviceTier(): DeviceTier {
  if (typeof document === "undefined") return "balanced";
  const attr = document.documentElement.dataset.perf;
  if (attr === "rich" || attr === "balanced" || attr === "lite") return attr;
  return "balanced";
}
