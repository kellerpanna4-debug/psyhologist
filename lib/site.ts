/**
 * Central site configuration and content.
 *
 * ⚠️ PLACEHOLDER CONTENT — everything in this file is sample copy/data for a
 * fictional practice. Swap names, credentials, copy, contact details and the
 * domain (`siteUrl`) with the real practice information before going live.
 */

export const site = {
  name: "Dr. Elena Hart", // PLACEHOLDER — practitioner name
  practice: "Hart Psychology", // PLACEHOLDER — practice name
  title: "Dr. Elena Hart — Clinical Psychologist & Psychotherapy",
  description:
    "A calm, evidence-based private psychology practice. Therapy for anxiety, depression, trauma, relationships, stress and burnout — in person and online.",
  // PLACEHOLDER — used for canonical URL & Open Graph. Replace with real domain.
  siteUrl: "https://example-practice.com",
  email: "hello@example-practice.com", // PLACEHOLDER
  phone: "+1 (555) 123-4567", // PLACEHOLDER
  address: {
    line1: "128 Linden Avenue, Suite 4", // PLACEHOLDER
    line2: "Riverside, CA 92501", // PLACEHOLDER
  },
  hours: [
    { day: "Monday – Thursday", time: "9:00 — 18:00" },
    { day: "Friday", time: "9:00 — 14:00" },
    { day: "Saturday – Sunday", time: "Closed" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Psychology Today", href: "#" },
  ],
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export type Service = {
  title: string;
  description: string;
  // simple inline SVG path data keeps the bundle light and avoids icon deps
  points: string[];
};

export const services: Service[] = [
  {
    title: "Anxiety & Panic",
    description:
      "Quiet a racing mind and reduce panic with practical, proven tools you can use in daily life.",
    points: ["Generalised anxiety", "Panic attacks", "Social anxiety"],
  },
  {
    title: "Depression & Low Mood",
    description:
      "Rebuild energy, motivation and meaning through warm, structured, evidence-based support.",
    points: ["Persistent low mood", "Loss of motivation", "Life transitions"],
  },
  {
    title: "Couples Therapy",
    description:
      "Reconnect, communicate, and rebuild trust with guided conversations in a safe space.",
    points: ["Communication", "Conflict repair", "Rebuilding intimacy"],
  },
  {
    title: "Stress & Burnout",
    description:
      "Recover from chronic overwhelm and design a sustainable relationship with work and rest.",
    points: ["Work overwhelm", "Boundaries", "Nervous-system regulation"],
  },
  {
    title: "Trauma & PTSD",
    description:
      "Process difficult experiences gently and at your own pace using trauma-informed methods.",
    points: ["EMDR-informed care", "Safety & stabilisation", "Post-traumatic growth"],
  },
  {
    title: "Self-Esteem & Identity",
    description:
      "Develop a kinder inner voice and a steadier sense of who you are and what you value.",
    points: ["Self-worth", "Inner critic", "Values & direction"],
  },
];

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
};

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Reach out",
    description:
      "We begin with a free, no-pressure 15-minute call to understand what brings you here and answer your questions.",
  },
  {
    number: "02",
    title: "First session",
    description:
      "Your initial session maps out your history, your goals, and what a good outcome looks like for you.",
  },
  {
    number: "03",
    title: "A tailored plan",
    description:
      "Together we shape an approach drawn from CBT, ACT, EMDR and schema therapy — matched to you, not a formula.",
  },
  {
    number: "04",
    title: "Ongoing growth",
    description:
      "We meet regularly, review progress openly, and adjust as you grow — until you feel ready to continue on your own.",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  context: string;
};

// PLACEHOLDER — anonymised sample testimonials.
export const testimonials: Testimonial[] = [
  {
    quote:
      "For the first time in years I feel like I have tools that actually work. Sessions felt calm, never clinical.",
    author: "Client, 34",
    context: "Anxiety & burnout",
  },
  {
    quote:
      "Warm, sharp and genuinely kind. I always left feeling understood and a little lighter than when I arrived.",
    author: "Client, 41",
    context: "Depression",
  },
  {
    quote:
      "We learned to actually hear each other again. It honestly saved our relationship.",
    author: "Couple, together 9 years",
    context: "Couples therapy",
  },
  {
    quote:
      "I was nervous about therapy, but I never felt judged. The pace was always mine to set.",
    author: "Client, 28",
    context: "Trauma",
  },
  {
    quote:
      "Practical without ever feeling like a checklist. I finally understand my own patterns.",
    author: "Client, 37",
    context: "Self-esteem",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How long does each session last?",
    answer:
      "Standard individual sessions are 50 minutes. Couples sessions run for 75 minutes. We'll agree a rhythm that suits you — most clients start weekly.",
  },
  {
    question: "Do you offer online sessions?",
    answer:
      "Yes. Sessions are available both in person at the practice and securely online via video, so you can choose whatever feels most comfortable.",
  },
  {
    question: "Is everything I share confidential?",
    answer:
      "Absolutely. Everything you share is private and protected, with the only exceptions being the narrow legal limits around risk of serious harm, which we'll explain clearly in your first session.",
  },
  {
    question: "How much does therapy cost?",
    answer:
      "Individual sessions are $150 and couples sessions are $200. A limited number of reduced-fee spaces are available — please ask. Many insurance plans offer partial reimbursement.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "It depends entirely on your goals. Some people find a focused course of 6–12 sessions is enough, while others value longer-term support. We review progress together regularly.",
  },
  {
    question: "What if I'm not sure therapy is right for me?",
    answer:
      "That's completely normal. The free 15-minute intro call exists for exactly this — to help you decide, with no obligation to book anything further.",
  },
];

export const credentials = [
  "Ph.D. in Clinical Psychology", // PLACEHOLDER
  "Licensed Clinical Psychologist (PSY #00000)", // PLACEHOLDER
  "Certified in EMDR & Schema Therapy", // PLACEHOLDER
  "12+ years in private practice", // PLACEHOLDER
];
