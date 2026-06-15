import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 text-center sm:px-8">
      <p className="eyebrow text-warm-brown">404</p>
      <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5rem)] text-deep-blue">
        This page wandered off.
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-charcoal/70">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s
        get you back to a calmer place.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex rounded-full bg-deep-blue px-8 py-4 text-base font-semibold text-pure-white transition-colors hover:bg-soft-blue"
      >
        Return home
      </Link>
    </section>
  );
}
