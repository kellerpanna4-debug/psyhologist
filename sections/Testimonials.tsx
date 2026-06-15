"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { testimonials } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/** Testimonials — accessible animated carousel of anonymised client quotes. */
export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const count = testimonials.length;

  const paginate = useCallback(
    (step: number) => {
      setState(([prev]) => [(prev + step + count) % count, step]);
    },
    [count]
  );

  // Auto-advance unless paused / reduced motion.
  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paused, reducedMotion, paginate]);

  const active = testimonials[index];

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-cream py-24 sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal className="flex justify-center">
          <SectionLabel>Testimonials</SectionLabel>
        </Reveal>
        <Reveal
          as="h2"
          className="display mx-auto mt-5 max-w-2xl text-[clamp(2rem,4vw,3.25rem)] text-deep-blue"
        >
          Quiet progress, in their words.
        </Reveal>

        <div
          className="relative mt-14 min-h-[18rem] sm:min-h-[15rem]"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <span aria-hidden className="text-6xl leading-none text-light-taupe">
                &ldquo;
              </span>
              <blockquote className="mt-2 text-2xl font-medium leading-relaxed text-charcoal sm:text-3xl">
                {active.quote}
              </blockquote>
              <figcaption className="mt-7">
                <span className="block font-semibold text-deep-blue">
                  {active.author}
                </span>
                <span className="eyebrow mt-1 block text-warm-brown/80">
                  {active.context}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-deep-blue/20 text-deep-blue transition-colors hover:border-deep-blue/50 hover:bg-pure-white"
          >
            ←
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setState([i, i > index ? 1 : -1])}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-7 bg-deep-blue"
                    : "w-2 bg-light-taupe hover:bg-warm-brown/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-deep-blue/20 text-deep-blue transition-colors hover:border-deep-blue/50 hover:bg-pure-white"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
