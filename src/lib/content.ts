// All landing copy, headlines included. Sections render from here, and so do
// the JSON-LD (FAQPage, Service catalog) and /llms.txt: edit once, every
// surface updates.
import type { IconName } from "@/components/brand/icon";

/** A headline: lines split with <br>, plus one optional phrase to accent. */
export type Heading = { lines: readonly string[]; accent?: string };

export const nav = [
  { label: "What qualifies", href: "#possibilities" },
  { label: "How it works", href: "#approach" },
  { label: "For AI labs", href: "#labs" },
] as const;

export const hero = {
  eyebrow: "Company data for frontier AI",
  heading: { lines: ["License your data", "to AI labs."], accent: "AI labs" },
  description: {
    before: "We help companies earn revenue from their ",
    strong: "operational and proprietary data",
    after:
      ". We find interested AI labs and help you agree on what they can use and what they pay.",
  },
  primaryCta: "Discuss your dataset",
  secondaryCta: "See what qualifies",
  note: "You approve every dataset. You keep ownership.",
  visualLabel:
    "Example: records from your systems are scoped by you, de-identified by laglabs and approved by your team before being licensed to an AI lab.",
  bottomLead: { before: "Licensed on", strong: "your terms." },
  bottom: ["Your scope", "Sensitive details removed", "Your approval"],
  managed: "Handled by laglabs",
  visual: {
    topline: "YOUR DATA. YOUR TERMS.",
    request: { label: "DEMAND", title: "AI labs need real work" },
    context: { title: "Your records.", detail: "Tickets, docs, orders." },
    tools: { title: "Your systems", detail: "Scoped by you." },
    core: "Safe to share.",
    result: {
      heading: "Ready to license",
      rows: ["Details de-identified", "Scope approved", "License signed"],
    },
    human: { before: "Your approval.", strong: "Before anything moves." },
  },
};

export const intro = {
  index: "01 /",
  eyebrow: "The opportunity",
  heading: {
    lines: ["A ticket shows the fix.", "An inspection shows the fault."],
    accent: "An inspection shows the fault.",
  },
  paragraphs: [
    "A support ticket can show which fix resolved a complaint. An inspection image paired with an engineer’s finding can help a lab test whether a model spots the same defect. In both cases, the outcome gives the record its value.",
    "We start with a description of the records or collections you have the rights to license. Together we identify what a lab could learn from them, what needs to stay private and which uses you would consider.",
  ],
};

export type WorkflowStep = {
  icon: IconName;
  title: string;
  detail: string;
  tag?: { label: string; tone: "neutral" | "green" };
};

export type DataSource = {
  id: string;
  tab: string;
  badge: string;
  headline: [string, string];
  description: string;
  examples: string[];
  cta: { label: string; subject: string };
  workflow: {
    icon: IconName;
    title: string;
    steps: WorkflowStep[];
    outcome: string;
  };
};

export const dataSources: DataSource[] = [
  {
    id: "operations",
    tab: "Operational data",
    badge: "OPERATIONS AND BACK OFFICE DATA",
    headline: [
      "Orders, invoices, exceptions.",
      "The real shape of a business.",
    ],
    description:
      "The everyday paperwork of a company shows AI how processes run end to end, across documents, systems and the people who keep them moving.",
    examples: [
      "Orders, invoice corrections and fulfillment outcomes",
      "Scheduling, dispatch and project trails",
      "Support tickets, incident reports and resolution notes",
    ],
    cta: {
      label: "License your operations data",
      subject: "Licensing our operations data",
    },
    workflow: {
      icon: "grid",
      title: "From records to a training set",
      steps: [
        {
          icon: "file",
          title: "You point us to the records",
          detail: "An export or limited access you approve",
          tag: { label: "Scope", tone: "neutral" },
        },
        {
          icon: "spark",
          title: "laglabs removes what’s sensitive",
          detail: "Names, accounts and identifiers replaced",
        },
        {
          icon: "person",
          title: "You sign off on the result",
          detail: "Samples first, delivery only after approval",
          tag: { label: "Approval", tone: "green" },
        },
      ],
      outcome: "Revenue from work you’ve already done.",
    },
  },
  {
    id: "proprietary",
    tab: "Proprietary datasets",
    badge: "RESEARCH AND SPECIALIST COLLECTIONS",
    headline: ["What your team measured,", "labeled or collected."],
    description:
      "A collection built for your industry can help a lab train or test a model on a specialist task. How you gathered the data and what each label means are part of its value.",
    examples: [
      "Inspection images paired with expert findings",
      "Instrument readings linked to test results",
      "Curated industry catalogs with specialist annotations",
    ],
    cta: {
      label: "Discuss your proprietary dataset",
      subject: "Licensing our proprietary dataset",
    },
    workflow: {
      icon: "file",
      title: "From collection to license",
      steps: [
        {
          icon: "grid",
          title: "Describe the collection",
          detail: "Subject, format, coverage and how you collected it",
        },
        {
          icon: "sliders",
          title: "Define permitted uses",
          detail: "Choose the subsets, buyers and uses you can authorize",
        },
        {
          icon: "person",
          title: "Review the offer",
          detail: "Agree on price, access and delivery before release",
        },
      ],
      outcome: "Your collection, licensed for an agreed use.",
    },
  },
];

export const possibilities = {
  index: "02 /",
  eyebrow: "What qualifies",
  heading: { lines: ["Which data can you license?"] },
  aside: [
    "Explore records from daily operations",
    "and collections built by specialists.",
  ],
  tabsLabel: "Explore the kinds of company data AI labs license",
  foot: "Examples, not a checklist. Every dataset is scoped with you.",
  footCta: "Not sure what you have?",
};

export const approach = {
  index: "03 /",
  eyebrow: "From first call to first payment",
  heading: { lines: ["You know your data.", "We take it to market."] },
  aside: ["One partner, from the first conversation", "to the license."],
  steps: [
    {
      title: "Map what you have.",
      text: "On a short call, we discuss what your data could be worth. Our desktop app for macOS can read storage totals and record counts from supported tools.",
      deliverable: "A clear picture, no commitment",
      icon: "diagonal",
    },
    {
      title: "Agree the scope.",
      text: "You decide which systems, time ranges and record types are in, and what stays out. Nothing is shared without your written approval.",
      deliverable: "Your rules, in writing",
      icon: "diagonal",
    },
    {
      title: "Prepare and protect.",
      text: "We extract, de-identify and structure the data. You review samples before any lab sees a single record.",
      deliverable: "A dataset you’ve signed off",
      icon: "diagonal",
    },
    {
      title: "License and get paid.",
      text: "We match your dataset with the right AI labs, negotiate the terms and handle delivery. You get paid as agreed.",
      deliverable: "New revenue from past work",
      icon: "loop",
    },
  ] satisfies {
    title: string;
    text: string;
    deliverable: string;
    icon: IconName;
  }[],
};

export const difference = {
  index: "04 /",
  eyebrow: "Your data, your terms",
  heading: {
    lines: ["New revenue.", "You set the terms."],
    accent: "You set the terms.",
  },
  text: "Licensing your data shouldn’t mean losing control of it. We built laglabs around the questions every owner asks first.",
  principles: [
    {
      icon: "sliders",
      title: "You decide what’s shared.",
      text: "Systems, time ranges, record types and buyers. If it’s not in the agreed scope, it doesn’t leave.",
    },
    {
      icon: "shield",
      title: "Sensitive details removed.",
      text: "Names, contact details and other identifiers for customers and employees are removed or replaced before any lab sees the data.",
    },
    {
      icon: "file",
      title: "You keep ownership.",
      text: "You keep ownership. Labs get defined rights for defined uses, for an agreed period, written down before anything moves.",
    },
    {
      icon: "loop",
      title: "We do the heavy lifting.",
      text: "No engineering project for your team. We handle preparation, documentation, negotiation and delivery.",
    },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

export const labs = {
  index: "05 /",
  eyebrow: "For AI labs",
  heading: {
    lines: ["Data you can’t scrape.", "Rights you can rely on."],
  },
  aside: [
    "Real records of real companies at work,",
    "licensed directly and ready to use.",
  ],
  points: [
    {
      icon: "grid",
      title: "Records with context.",
      text: "Trace a request through to its resolution, or evaluate a prediction against a measured result or an expert label.",
      label: "Beyond the public web",
    },
    {
      icon: "file",
      title: "Clean provenance.",
      text: "Every dataset is licensed directly from the company that created it, with documented scope and permitted uses.",
      label: "Consent on record",
    },
    {
      icon: "shield",
      title: "De-identified.",
      text: "Personal and confidential details are removed or replaced before delivery, and every dataset comes documented.",
      label: "Privacy built in",
    },
    {
      icon: "sliders",
      title: "Sourced to your spec.",
      text: "Tell us the industry, systems, time range and volume you need. We find the companies that have it.",
      label: "Training, evals and environments",
    },
  ] satisfies { icon: IconName; title: string; text: string; label: string }[],
  foot: "Industries the public web doesn’t reach, from logistics to field services.",
  cta: {
    label: "Request a dataset",
    subject: "Dataset request from an AI lab",
  },
};

export const faq = {
  eyebrow: "A little more clarity",
  heading: { lines: ["Good questions.", "Straight answers."] },
  cta: "Ask us something else",
  items: [
    {
      q: "Why do AI labs pay for company data?",
      a: "Labs need examples with known outcomes to train and evaluate models. A resolved incident, a labeled image or a series of field measurements can supply evidence that is hard to find in public sources.",
    },
    {
      q: "What kinds of company data qualify?",
      a: "Operational records such as orders and support histories can qualify, as can proprietary collections such as annotated images, test results and industry catalogs. We look at coverage, quality, buyer demand and the rights you hold for the proposed use.",
    },
    {
      q: "Do we keep ownership of our data?",
      a: "Yes. You license defined rights for defined uses, such as training or evaluating AI models, for an agreed period. You don’t sell or transfer ownership. The scope, permitted uses and any exclusivity are written into the agreement before anything is shared.",
    },
    {
      q: "How is sensitive information protected?",
      a: "Personal and confidential details are removed or replaced before any lab sees the data. Names, contact details, account numbers and other identifiers are de-identified, and you can exclude whole systems, record types or time ranges. You review samples and approve the final dataset before it’s delivered.",
    },
    {
      q: "Will anyone know the data came from us?",
      a: "Only if you agree to it. We don’t publish the names of the companies we work with, and buyers are introduced under confidentiality. We review identifying details with you and agree on exclusions before delivery.",
    },
    {
      q: "Could a lab use our data to compete with us?",
      a: "Labs license data to train and evaluate general AI models, not to enter your market. The agreement limits how the data can be used, and you can leave anything strategically sensitive, such as pricing, key accounts or product plans, out of the scope entirely.",
    },
    {
      q: "How much work is this for our team?",
      a: "Very little. After a short call, we agree the scope with you and handle extraction, de-identification, documentation, negotiation and delivery. Your team’s time goes into deciding what’s included and reviewing samples, not building pipelines. Any access we need is limited to what you approve.",
    },
    {
      q: "How much could we earn, and when are we paid?",
      a: "It depends on your industry, systems, years of history and how many labs want that kind of data. We give you an estimate after the first conversation, and the price, payment terms and schedule are agreed in writing before anything is shared. Finding out costs nothing.",
    },
    {
      q: "We’re an AI lab. Can you source data to a spec?",
      a: "Yes. Tell us the industry, systems, time range, volume and intended use, whether that’s training, fine-tuning, evaluation or agent environments. We find companies that have the data, agree the license with them, and deliver de-identified, documented datasets.",
    },
  ],
};

export const contact = {
  bookingLabel: "Book a call",
  eyebrow: "Let’s see what your data is worth",
  heading: {
    lines: ["What could your work", "teach the next model?"],
    accent: "teach the next model?",
  },
  note: "NO COMMITMENT. NOTHING SHARED TO FIND OUT.",
  subject: "Licensing our company data",
  arrowLabel: "Email laglabs about licensing your company data",
  body: [
    "Tell us what you collect and how you collect it.",
    "A description is enough for the first conversation.",
  ],
};

export const footer = {
  tagline: "Real work. Better AI.",
  closing: "Your data, licensed on your terms.",
};
