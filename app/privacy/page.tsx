import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & Confidentiality",
  description:
    "How your personal information is handled and protected at the practice.",
};

// PLACEHOLDER LEGAL CONTENT — replace with a policy reviewed for your
// jurisdiction (e.g. HIPAA / GDPR / local professional body requirements).
const sections = [
  {
    heading: "Confidentiality",
    body: "Everything you share in therapy is treated as confidential. Information is only disclosed with your consent, or where required by law to prevent serious harm.",
  },
  {
    heading: "Information we collect",
    body: "We collect the details you provide through the contact form (name, email, your message and any preferred time) solely to respond to your enquiry and arrange sessions.",
  },
  {
    heading: "How your data is stored",
    body: "Records are kept securely and retained only for as long as professionally and legally required, after which they are safely destroyed.",
  },
  {
    heading: "Your rights",
    body: "You may request access to, correction of, or deletion of your personal information at any time by contacting the practice.",
  },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <Link
        href="/"
        className="eyebrow text-warm-brown transition-colors hover:text-deep-blue"
      >
        ← Back to home
      </Link>
      <h1 className="display mt-6 text-[clamp(2.25rem,5vw,3.5rem)] text-deep-blue">
        Privacy &amp; Confidentiality
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-charcoal/70">
        Your trust matters. This page explains, in plain language, how {site.practice}{" "}
        handles your information.{" "}
        <span className="text-warm-brown">(Placeholder — replace before launch.)</span>
      </p>

      <div className="mt-12 space-y-10">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-bold text-deep-blue">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-charcoal/75">{s.body}</p>
          </section>
        ))}
      </div>

      <p className="mt-12 text-sm text-charcoal/55">
        Questions about your data? Email{" "}
        <a href={`mailto:${site.email}`} className="text-deep-blue underline">
          {site.email}
        </a>
        .
      </p>
    </article>
  );
}
