"use client";

import { motion } from "framer-motion";
import { Reveal, revealItemVariants } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/lib/site";

/** Services / specialties — grid of cards with hover micro-interactions. */
export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-pure-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionLabel>Services</SectionLabel>
          <Reveal
            as="h2"
            className="display mt-5 text-[clamp(2rem,4vw,3.25rem)] text-deep-blue"
          >
            Specialised support for life&rsquo;s harder chapters.
          </Reveal>
          <Reveal className="mt-5 text-lg leading-relaxed text-charcoal/70">
            Whatever you&rsquo;re carrying, you don&rsquo;t have to carry it
            alone. These are the areas I work with most — always tailored to you.
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger
          amount={0.1}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, i) => (
            <motion.li
              key={service.title}
              variants={revealItemVariants}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-2xl border border-light-taupe/40 bg-cream p-7 transition-colors duration-300 hover:border-soft-blue/40"
            >
              {/* hover wash */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-soft-blue/0 to-soft-blue/0 transition-all duration-500 group-hover:from-soft-blue/[0.06] group-hover:to-deep-blue/[0.06]"
              />
              <span className="text-sm font-semibold text-warm-brown/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-bold text-deep-blue">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {service.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-full bg-pure-white px-3 py-1 text-xs font-medium text-charcoal/70 ring-1 ring-light-taupe/50"
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <span
                aria-hidden
                className="mt-6 inline-flex translate-x-0 items-center gap-1 text-sm font-semibold text-soft-blue opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              >
                Learn more →
              </span>
            </motion.li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
