"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger index — later elements in a sequence reveal slightly after earlier ones. */
  order?: number;
  /** Visual weight of the reveal. "major" is reserved for hero/section headings. */
  weight?: "major" | "standard" | "minor";
  /** Optional explicit delay override in seconds. */
  delay?: number;
  /** Optional explicit Y offset override in pixels. */
  y?: number;
  /** Optional initial scale for subtle zoom-in reveals. */
  scale?: number;
  /** Optional explicit duration override in seconds. */
  duration?: number;
  className?: string;
  as?: "div" | "section" | "span";
};

const distanceByWeight: Record<NonNullable<RevealProps["weight"]>, number> = {
  major: 26,
  standard: 18,
  minor: 10,
};

/**
 * Scroll-triggered reveal used across the site to create an intentional
 * animation hierarchy (hero -> major headings -> supporting content).
 * Falls back to an instant, motion-free appearance for reduced-motion users.
 */
export function Reveal({
  children,
  order = 0,
  weight = "standard",
  delay,
  y,
  scale = 1,
  duration,
  className,
  as = "div",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const distance = y ?? distanceByWeight[weight];
  const computedDelay = delay ?? order * 0.08;
  const computedDuration = duration ?? (weight === "major" ? 0.8 : 0.6);

  const variants: Variants = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      y: prefersReducedMotion ? 0 : distance,
      scale: prefersReducedMotion ? 1 : scale,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0.01 : computedDuration,
        delay: prefersReducedMotion ? 0 : computedDelay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
