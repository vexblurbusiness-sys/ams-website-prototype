import type { ContentCard, Cta, FaqItem, PageSection } from "./types";

export const primaryCta: Cta = {
  label: "Contact Us",
  href: "/contact-us",
  variant: "accent",
};

export const bookConsultationCta: Cta = {
  label: "Contact Us",
  href: "/contact-us",
  variant: "default",
};

export const disclaimerText = "Disclaimer placeholder text. Replace this with approved compliance copy later.";

export const complianceReminder = "Compliance placeholder text. Replace this with approved compliance copy later.";

export const standardProcess = [
  "Step Placeholder 01",
  "Step Placeholder 02",
  "Step Placeholder 03",
  "Step Placeholder 04",
  "Step Placeholder 05",
  "Step Placeholder 06",
  "Step Placeholder 07",
  "Step Placeholder 08",
];

export const coreServices: ContentCard[] = [
  {
    title: "Home Loan",
    body: "Card placeholder.",
    href: "/products/home-loan",
  },
  {
    title: "Construction Loan",
    body: "Card placeholder.",
    href: "/products/construction-loan",
  },
  {
    title: "SMSF Loan",
    body: "Card placeholder.",
    href: "/products/smsf-loan",
  },
  {
    title: "Commercial Loan",
    body: "Card placeholder.",
    href: "/products/commercial-loan",
  },
  {
    title: "Asset Loan",
    body: "Card placeholder.",
    href: "/products/asset-loan",
  },
];

export const whyAmsCards: ContentCard[] = [
  { title: "Service strength 1", body: "Card placeholder." },
  { title: "Service strength 2", body: "Card placeholder." },
  { title: "Service strength 3", body: "Card placeholder." },
  { title: "Service strength 4", body: "Card placeholder." },
  { title: "Service strength 5", body: "Card placeholder." },
];

export const placeholderFaqs: FaqItem[] = Array.from({ length: 7 }, (_, index) => ({
  question: `FAQ question placeholder ${String(index + 1).padStart(2, "0")}`,
  answer: "FAQ answer placeholder text.",
}));

export const rateSection: PageSection = {
  type: "rates",
  id: "rates",
  title: "Rates",
  body: "Rate placeholder.",
  note: "Rate note placeholder.",
  cards: [
    {
      title: "Local Income",
      body: "Rate placeholder.",
    },
    {
      title: "Overseas Income",
      body: "Rate placeholder.",
    },
  ],
};

export const disclaimerSection: PageSection = {
  type: "disclaimer",
  id: "disclaimer",
  title: "Disclaimer",
  body: disclaimerText,
};

export const contactCtaSection: PageSection = {
  type: "cta",
  id: "contact-cta",
  title: "Contact Us",
  body: "CTA placeholder.",
  cta: primaryCta,
};
