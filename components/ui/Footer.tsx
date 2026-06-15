import { navLinks, site } from "@/lib/site";

/** Site footer with navigation, contact, socials and copyright. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-light-taupe/30 bg-deep-blue text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-bold tracking-tight">{site.name}</p>
            <p className="eyebrow mt-1 text-light-taupe">{site.practice}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              {site.description}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-light-taupe">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/80 transition-colors hover:text-pure-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-light-taupe">Get in touch</p>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-pure-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-pure-white">
                  {site.phone}
                </a>
              </li>
              <li className="pt-1 text-cream/70">
                {site.address.line1}
                <br />
                {site.address.line2}
              </li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-4">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-xs font-medium uppercase tracking-wider text-cream/70 transition-colors hover:text-pure-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {year} {site.practice}. All rights reserved.
          </p>
          <p>
            If you are in crisis, call your local emergency number or a crisis
            line immediately. {/* PLACEHOLDER crisis note */}
          </p>
        </div>
      </div>
    </footer>
  );
}
