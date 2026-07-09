"use client";

import { motion } from "framer-motion";
import {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft,
  slideRight,
  VIEWPORT_ONCE,
} from "@/lib/constants/animations";
import type { AnimationProps } from "@/types";
import { cn } from "@/lib/utils";

const defaultViewport = VIEWPORT_ONCE;

// ─── FadeUp ───────────────────────────────────────────────────────────────────

/**
 * Reveals children by fading up from below.
 * Primary reveal animation for section content, headings, and cards.
 */
export function FadeUp({
  children,
  delay = 0,
  once = true,
  className,
}: AnimationProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={once ? defaultViewport : { once: false, margin: "-80px 0px" }}
      variants={fadeUp}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// ─── FadeIn ───────────────────────────────────────────────────────────────────

/**
 * Simple opacity fade — for overlays, backgrounds, and subtle reveals.
 */
export function FadeIn({
  children,
  delay = 0,
  once = true,
  className,
}: AnimationProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={once ? defaultViewport : { once: false }}
      variants={fadeIn}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// ─── ScaleIn ──────────────────────────────────────────────────────────────────

/**
 * Scale + fade reveal — used for cards, images, and icons.
 */
export function ScaleIn({
  children,
  delay = 0,
  once = true,
  className,
}: AnimationProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={once ? defaultViewport : { once: false }}
      variants={scaleIn}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// ─── SlideLeft ────────────────────────────────────────────────────────────────

/**
 * Slides content in from the right (moves left to final position).
 * Used for right-column content in split layouts.
 */
export function SlideLeft({
  children,
  delay = 0,
  once = true,
  className,
}: AnimationProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={once ? defaultViewport : { once: false }}
      variants={slideLeft}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// ─── SlideRight ───────────────────────────────────────────────────────────────

/**
 * Slides content in from the left (moves right to final position).
 * Used for left-column content in split layouts.
 */
export function SlideRight({
  children,
  delay = 0,
  once = true,
  className,
}: AnimationProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={once ? defaultViewport : { once: false }}
      variants={slideRight}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerContainer ─────────────────────────────────────────────────────────

/**
 * Wraps a list of children and staggers their entrance animations.
 * Pair with FadeUp / ScaleIn / etc. as direct children.
 *
 * @example
 * <StaggerContainer>
 *   <FadeUp>Item 1</FadeUp>
 *   <FadeUp>Item 2</FadeUp>
 * </StaggerContainer>
 */
export function StaggerContainer({
  children,
  className,
  delay = 0,
}: AnimationProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Typed motion passthroughs ────────────────────────────────────────────────

/** Typed Framer Motion div for custom one-off animations. */
export const MotionDiv = motion.div;
/** Typed Framer Motion section for custom one-off animations. */
export const MotionSection = motion.section;
/** Typed Framer Motion span for custom one-off animations. */
export const MotionSpan = motion.span;
