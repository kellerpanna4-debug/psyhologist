"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, revealItemVariants } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Parallax } from "@/components/ui/Parallax";
import { credentials, site } from "@/lib/site";

/** About — two-column editorial bio with portrait, credentials and a quote. */
export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Portrait */}
        <Reveal direction="right" className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-50px_rgba(125,90,69,0.6)]">
            <Parallax amount={30} className="absolute inset-0 scale-110">
              <Image
                src="/portrait.svg"
                alt={`Portrait of ${site.name}, clinical psychologist`} /* PLACEHOLDER */
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </Parallax>
          </div>
          <div
            aria-hidden
            className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-[2rem] border border-light-taupe/50"
          />
        </Reveal>

        {/* Bio */}
        <div className="order-1 lg:order-2">
          <SectionLabel>About</SectionLabel>
          <Reveal
            as="h2"
            className="display mt-5 text-[clamp(2rem,4vw,3.25rem)] text-deep-blue"
          >
            Therapy that feels human, grounded in what works.
          </Reveal>

          <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal/75">
            <p>
              {/* PLACEHOLDER BIO */}
              Hi, I&rsquo;m {site.name}. For over a decade I&rsquo;ve helped
              people move through anxiety, low mood, burnout and the after-effects
              of difficult experiences. My work blends warmth with structure —
              you&rsquo;ll always feel heard, and you&rsquo;ll always leave with
              something practical to hold onto.
            </p>
            <p>
              I believe therapy shouldn&rsquo;t feel clinical or intimidating.
              Together we&rsquo;ll make sense of your story, gently challenge the
              patterns that keep you stuck, and build a steadier, kinder
              relationship with yourself.
            </p>
          </Reveal>

          {/* Credentials */}
          <Reveal
            as="ul"
            stagger
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {credentials.map((c) => (
              <motion.li
                key={c}
                variants={revealItemVariants}
                className="flex items-start gap-3 text-sm text-charcoal/80"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm-brown"
                />
                {c}
              </motion.li>
            ))}
          </Reveal>

          <Reveal className="mt-10 border-l-2 border-light-taupe pl-6">
            <p className="text-xl font-medium italic leading-relaxed text-deep-blue">
              &ldquo;You don&rsquo;t have to have it all figured out to take the
              first step.&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
