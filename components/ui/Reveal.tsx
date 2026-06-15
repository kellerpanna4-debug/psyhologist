"use client";

import { ElementType, ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Direction the content slides in from. */
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  /** Stagger children that are themselves <Reveal.Item /> or motion elements. */
  stagger?: boolean;
  amount?: number;
};

const offset = 48;

/**
 * Scroll-triggered reveal using Framer Motion's `whileInView`. Content
 * fades and slides in once as it enters the viewport. Under reduced motion it
 * renders immediately with no transform.
 */
export function Reveal({
  children,
  className,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.7,
  stagger = false,
  amount = 0.25,
}: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  if (reducedMotion) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  const hidden = {
    opacity: 0,
    y: direction === "up" ? offset : direction === "down" ? -offset : 0,
    x: direction === "left" ? offset : direction === "right" ? -offset : 0,
  };

  const variants: Variants = {
    hidden,
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
        ...(stagger ? { staggerChildren: 0.12, delayChildren: delay } : {}),
      },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </MotionTag>
  );
}

/** Child item used inside a staggered <Reveal stagger>. */
export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: offset },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};
