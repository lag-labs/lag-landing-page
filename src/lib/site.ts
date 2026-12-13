// Site-wide facts used by metadata, structured data, robots, sitemap and llms.txt.
export const site = {
  name: "laglabs",
  url: "https://laglabs.ai",
  email: "hello@laglabs.ai",
  locale: "en_US",
  language: "en",
  title: "laglabs | License your data to AI labs.",
  shortTitle: "laglabs",
  tagline: "License your data to AI labs.",
  description:
    "laglabs helps companies license operational records and proprietary datasets to AI labs for training and evaluation. You choose the data, buyers and terms.",
  ogDescription:
    "License your operational records and proprietary datasets to AI labs. You choose what to share and how the buyer can use it.",
  summary:
    "laglabs helps companies earn revenue by licensing operational and proprietary data to AI labs. Examples include resolved support tickets, inspection images and expert annotations. We help assess fit, prepare the dataset and negotiate permitted uses and payment.",
  keywords: [
    "AI training data",
    "license company data",
    "monetize business data",
    "operational data for AI",
    "proprietary datasets",
    "data licensing for AI",
    "enterprise data monetization",
    "de-identified data",
    "real-world business data",
    "AI training data provider",
    "data for frontier AI labs",
  ],
  themeColor: "#f8f7f3",
} as const;

export function mailto(subject?: string) {
  return subject
    ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${site.email}`;
}

export function bookingUrl() {
  const booking = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  return booking &&
    URL.canParse(booking) &&
    new URL(booking).protocol === "https:"
    ? booking
    : mailto("Book a call");
}
