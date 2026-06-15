"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/lib/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

/**
 * Sticky navbar that condenses (shrinks padding, adds a frosted background and
 * shadow) once the user scrolls past the hero. Includes an animated mobile
 * menu and keyboard-accessible controls.
 */
export function Navbar() {
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        initial={false}
        animate={{
          paddingTop: condensed ? 10 : 22,
          paddingBottom: condensed ? 10 : 22,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 transition-colors duration-500",
          condensed
            ? "mt-3 w-[calc(100%-1.5rem)] rounded-full border border-light-taupe/40 bg-cream/80 shadow-[0_10px_40px_-20px_rgba(30,58,95,0.4)] backdrop-blur-md sm:mx-auto sm:w-[min(72rem,calc(100%-2rem))]"
            : "bg-transparent"
        )}
      >
        <a
          href="#main"
          className="group flex flex-col leading-none"
          aria-label={`${site.practice} — home`}
        >
          <span className="text-lg font-bold tracking-tight text-deep-blue">
            {site.name}
          </span>
          <span className="eyebrow text-[0.6rem] text-warm-brown/80">
            {site.practice}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-charcoal/80 transition-colors hover:text-deep-blue"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-soft-blue transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <MagneticButton
            href="#contact"
            className="hidden rounded-full bg-deep-blue px-6 py-2.5 text-sm font-semibold text-pure-white shadow-sm transition-colors hover:bg-soft-blue sm:inline-flex"
          >
            Book a Session
          </MagneticButton>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-light-taupe/50 bg-cream/60 lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col gap-[5px]">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-deep-blue"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-full bg-deep-blue"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-deep-blue"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-cream lg:hidden"
          >
            <div className="flex flex-1 flex-col justify-center gap-2 px-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5 }}
                  className="border-b border-light-taupe/30 py-4 text-3xl font-bold tracking-tight text-deep-blue"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * navLinks.length + 0.1, duration: 0.5 }}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-deep-blue px-6 py-4 text-base font-semibold text-pure-white"
              >
                Book a Session
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
