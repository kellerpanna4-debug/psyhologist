"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { approachSteps } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/**
 * Approach — a sticky/pinned process section. The intro column stays pinned
 * while the numbered steps scroll past, and a GSAP-scrubbed progress line
 * fills to reflect scroll position through the section.
 */
export function Approach() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current || !progressRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="scroll-mt-24 bg-deep-blue py-24 text-cream sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Pinned intro */}
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <SectionLabel className="text-light-taupe">Approach</SectionLabel>
          <Reveal
            as="h2"
            className="display mt-5 text-[clamp(2rem,4vw,3.25rem)] text-cream"
          >
            A clear path, walked together.
          </Reveal>
          <Reveal className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">
            There&rsquo;s no one-size-fits-all in therapy. Here&rsquo;s how we
            move from that first nervous email to feeling genuinely better —
            steady, transparent, and entirely at your pace.
          </Reveal>
        </div>

        {/* Steps with progress rail */}
        <div className="relative">
          {/* track */}
          <div
            aria-hidden
            className="absolute left-[1.35rem] top-2 bottom-2 w-px bg-cream/15 sm:left-[1.6rem]"
          />
          {/* scrubbed fill */}
          <div
            aria-hidden
            ref={progressRef}
            className="absolute left-[1.35rem] top-2 bottom-2 w-px origin-top bg-light-taupe sm:left-[1.6rem]"
            style={{ transform: "scaleY(0)" }}
          />

          <ol className="space-y-12">
            {approachSteps.map((step) => (
              <li key={step.number}>
                <Reveal direction="left" className="flex gap-6 sm:gap-8">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-sm font-bold text-deep-blue sm:h-13 sm:w-13">
                    {step.number}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-xl font-bold text-cream sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md leading-relaxed text-cream/70">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
