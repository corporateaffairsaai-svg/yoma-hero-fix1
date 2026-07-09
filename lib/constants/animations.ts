import type { Variants } from "framer-motion";

// ─── Base easing curves ───────────────────────────────────────────────────────

export const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const;

// ─── Viewport trigger config ──────────────────────────────────────────────────

export const VIEWPORT_ONCE = { once: true, margin: "-80px 0px" };
export const VIEWPORT_REPEAT = { once: false, margin: "-80px 0px" };

// ─── Animation variant definitions ───────────────────────────────────────────

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.5,
      delay,
      ease: EASE_IN_OUT,
    },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.55,
      delay,
      ease: EASE_OUT_QUART,
    },
  }),
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

// ─── Named map for lookup by string ──────────────────────────────────────────

export const ANIMATION_VARIANTS = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft,
  slideRight,
} as const;
