"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  preferred: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact / booking — validated form plus practice details, hours and location.
 * Submission is simulated client-side (no backend) and clearly marked so it's
 * easy to wire to a real endpoint or scheduling tool.
 */
export function Contact() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    preferred: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: Fields): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!emailRe.test(values.email)) next.email = "That email doesn't look right.";
    if (!values.message.trim() || values.message.trim().length < 10)
      next.message = "Please share a little more (at least 10 characters).";
    return next;
  };

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // PLACEHOLDER — replace with a real submission (API route, email service,
      // or scheduling provider like Calendly / Acuity).
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* Intro + practice info */}
        <div>
          <SectionLabel>Contact</SectionLabel>
          <Reveal
            as="h2"
            className="display mt-5 text-[clamp(2rem,4vw,3.25rem)] text-deep-blue"
          >
            Take the first step.
          </Reveal>
          <Reveal className="mt-5 max-w-md text-lg leading-relaxed text-charcoal/70">
            Send a message and I&rsquo;ll reply within two working days to arrange
            your free 15-minute intro call. Everything you share is confidential.
          </Reveal>

          <Reveal className="mt-10 space-y-7">
            <div>
              <p className="eyebrow text-warm-brown/80">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 block text-lg text-deep-blue hover:underline"
              >
                {site.email}
              </a>
            </div>
            <div>
              <p className="eyebrow text-warm-brown/80">Phone</p>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="mt-1 block text-lg text-deep-blue hover:underline"
              >
                {site.phone}
              </a>
            </div>
            <div>
              <p className="eyebrow text-warm-brown/80">Practice</p>
              <p className="mt-1 text-lg text-charcoal/80">
                {site.address.line1}
                <br />
                {site.address.line2}
              </p>
            </div>
            <div>
              <p className="eyebrow text-warm-brown/80">Hours</p>
              <ul className="mt-1 space-y-1 text-charcoal/80">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-6 text-sm sm:max-w-xs">
                    <span>{h.day}</span>
                    <span className="text-charcoal/60">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal direction="left">
          <div className="rounded-3xl border border-light-taupe/50 bg-pure-white p-7 shadow-[0_40px_80px_-50px_rgba(30,58,95,0.5)] sm:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                role="status"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-soft-blue/15 text-3xl text-deep-blue">
                  ✓
                </div>
                <h3 className="mt-5 text-2xl font-bold text-deep-blue">
                  Message sent
                </h3>
                <p className="mt-3 max-w-sm text-charcoal/70">
                  Thank you, {fields.name.split(" ")[0] || "there"}. I&rsquo;ll be
                  in touch within two working days. {/* PLACEHOLDER confirmation */}
                </p>
              </motion.div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-5">
                <Field
                  id="name"
                  label="Your name"
                  value={fields.name}
                  onChange={(v) => update("name", v)}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  id="email"
                  label="Email address"
                  type="email"
                  value={fields.email}
                  onChange={(v) => update("email", v)}
                  error={errors.email}
                  autoComplete="email"
                />

                <div>
                  <label htmlFor="preferred" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Preferred time{" "}
                    <span className="text-charcoal/50">(optional)</span>
                  </label>
                  <select
                    id="preferred"
                    value={fields.preferred}
                    onChange={(e) => update("preferred", e.target.value)}
                    className="w-full rounded-xl border border-light-taupe/60 bg-cream/50 px-4 py-3 text-charcoal outline-none transition focus:border-soft-blue focus:bg-pure-white"
                  >
                    <option value="">No preference</option>
                    <option>Weekday mornings</option>
                    <option>Weekday afternoons</option>
                    <option>Weekday evenings</option>
                    <option>Online session</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
                    What brings you here?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={fields.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="w-full resize-none rounded-xl border border-light-taupe/60 bg-cream/50 px-4 py-3 text-charcoal outline-none transition focus:border-soft-blue focus:bg-pure-white"
                    placeholder="A sentence or two is plenty — whatever you're comfortable sharing."
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-sm text-warm-brown">
                      {errors.message}
                    </p>
                  )}
                </div>

                <MagneticButton
                  type="submit"
                  strength={14}
                  className="w-full rounded-full bg-deep-blue px-8 py-4 text-base font-semibold text-pure-white transition-colors hover:bg-soft-blue"
                >
                  Send message
                </MagneticButton>
                <p className="text-center text-xs text-charcoal/50">
                  By sending this you agree to be contacted about your enquiry.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Reusable labelled text input with inline error messaging. */
function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-charcoal">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-xl border border-light-taupe/60 bg-cream/50 px-4 py-3 text-charcoal outline-none transition focus:border-soft-blue focus:bg-pure-white"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-warm-brown">
          {error}
        </p>
      )}
    </div>
  );
}
