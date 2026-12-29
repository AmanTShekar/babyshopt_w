import type { Transition } from "motion/react";

/**
 * Single motion tokens file.
 * Soft silicone baby-toy jelly feel: gentle squash & springy settle, never jarring.
 * NOTE: In `motion`, multi-keyframe arrays (3+ values) MUST use tween transitions,
 * never spring/inertia transitions.
 */
export const motionDuration = {
  instant: 0.1,
  quick: 0.18,
  standard: 0.28,
  reveal: 0.5,
  exitQuick: 0.14,
  exitStandard: 0.2,
} as const;

export const motionEase = {
  soft: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const springPress: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 22,
  mass: 0.8,
};

export const springGlide: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 28,
  mass: 0.9,
};

/** Soft silicone baby-toy jelly spring (2-frame animations only). */
export const springJelly: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 16,
  mass: 0.82,
};

/** Smooth liquid-glide spring for expanding pills and shifting nav items. */
export const springLiquid: Transition = {
  type: "spring",
  stiffness: 250,
  damping: 24,
  mass: 0.92,
};

/** Safe tween transition for 3–4 keyframe squash-and-stretch jelly pops. */
export const transitionJellyPop: Transition = {
  type: "tween",
  duration: 0.44,
  times: [0, 0.32, 0.68, 1],
  ease: motionEase.soft,
};

export const transitionQuick: Transition = {
  duration: motionDuration.quick,
  ease: motionEase.soft,
};

export const transitionStandard: Transition = {
  duration: motionDuration.standard,
  ease: motionEase.soft,
};

export const transitionReveal: Transition = {
  duration: motionDuration.reveal,
  ease: motionEase.soft,
};

export const transitionExitQuick: Transition = {
  duration: motionDuration.exitQuick,
  ease: motionEase.exit,
};

export const transitionExitStandard: Transition = {
  duration: motionDuration.exitStandard,
  ease: motionEase.exit,
};

export const LOADER_DELAY_MS = 200;
