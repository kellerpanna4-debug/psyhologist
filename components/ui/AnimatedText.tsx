"use client";

import { motion, type Variants } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

type AnimatedTextProps = {
  text: string;
  className?: string;
  /** Delay before the whole line starts animating in. */
  delay?: number;
  /** Animate on load (hero) vs. when scrolled into view. */
  trigger?: "load" | "inView";
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

const container = (delay: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: delay },
  },
});

const word: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Reveals a headline word-by-word with a masked slide-up. Each word sits in an
 * overflow-hidden wrapper so it rises into view. Reduced motion renders the
 * text plainly.
 */
export function AnimatedText({
  text,
  className,
  delay = 0.1,
  trigger = "load",
  as = "h1",
}: AnimatedTextProps) {
  const reducedMotion = usePrefersReducedMotion();
  const Tag = as;
  const words = text.split(" ");

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const animationProps =
    trigger === "load"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, amount: 0.4 },
        };

  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={container(delay)}
        {...animationProps}
      >
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="inline-block overflow-hidden align-bottom"
            style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
          >
            <motion.span
              variants={word}
              className={cn("inline-block", i < words.length - 1 && "mr-[0.25em]")}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
