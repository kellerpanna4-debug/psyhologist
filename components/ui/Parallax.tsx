"use client";

import { ElementType, ReactNode, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Total vertical travel in px across the scroll range (sign sets direction). */
  amount?: number;
};

/**
 * GSAP + ScrollTrigger parallax: translates its content vertically as the
 * element scrolls through the viewport. No-op under reduced motion.
 */
export function Parallax({
  children,
  className,
  as = "div",
  amount = 80,
}: ParallaxProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const Tag = as as ElementType;

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: -amount },
        {
          y: amount,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, amount]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
