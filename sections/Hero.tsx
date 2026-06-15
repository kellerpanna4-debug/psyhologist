"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Parallax } from "@/components/ui/Parallax";
import { site } from "@/lib/site";

/**
 * Hero — oversized, word-by-word animated headline, supporting copy, primary
 * CTA and a parallaxing placeholder portrait with soft decorative shapes.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 lg:pt-48 lg:pb-28">
      {/* Soft decorative background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-20 h-[36rem] w-[36rem] rounded-full bg-soft-blue/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-[28rem] w-[28rem] rounded-full bg-light-taupe/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow inline-flex items-center gap-3 text-warm-brown">
              <span className="h-px w-8 bg-light-taupe" />
              Clinical Psychologist · Psychotherapy
            </span>
          </motion.div>

          <AnimatedText
            as="h1"
            text="Space to breathe, room to heal."
            className="display mt-6 text-[clamp(2.75rem,7vw,5.75rem)] text-deep-blue"
            delay={0.15}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/75"
          >
            Warm, evidence-based therapy for anxiety, depression, trauma and
            relationships. A calm, confidential space to understand yourself and
            move forward — at your own pace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#contact"
              className="rounded-full bg-deep-blue px-8 py-4 text-base font-semibold text-pure-white shadow-[0_18px_40px_-18px_rgba(30,58,95,0.7)] transition-colors hover:bg-soft-blue"
            >
              Book a Session
            </MagneticButton>
            <MagneticButton
              href="#approach"
              strength={14}
              className="rounded-full border border-deep-blue/20 px-8 py-4 text-base font-semibold text-deep-blue transition-colors hover:border-deep-blue/50"
            >
              How it works
            </MagneticButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-14 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              { value: "12+ yrs", label: "In practice" },
              { value: "In person", label: "& online" },
              { value: "Free", label: "15-min intro call" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-bold text-deep-blue">{stat.value}</dt>
                <dd className="eyebrow mt-1 text-charcoal/55">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait with parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(30,58,95,0.5)]">
            <Parallax amount={40} className="absolute inset-0 scale-110">
              <Image
                src="/hero.svg"
                alt="Calming abstract imagery in deep blue and warm taupe tones" /* PLACEHOLDER */
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </Parallax>
          </div>

          {/* Floating credential card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl border border-light-taupe/40 bg-cream/90 p-5 shadow-xl backdrop-blur-sm sm:-left-8"
          >
            <p className="text-sm font-semibold text-deep-blue">{site.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
              Licensed Clinical Psychologist. Compassionate, practical, and
              entirely confidential.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
