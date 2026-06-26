import type { PageContent } from "./types";
import {
  contactCtaSection,
  coreServices,
  disclaimerSection,
  placeholderFaqs,
  primaryCta,
  rateSection,
  standardProcess,
  whyAmsCards,
} from "./shared";

export const homePage: PageContent = {
  sourceSheet: "Home",
  sourceNotes: [
    "Home sheet includes embedded layout examples for rates, why choose us, calculators, and customer review cards.",
  ],
  meta: {
    title: "Home",
    subtitle: "Subtitle placeholder",
    path: "/",
    seoTitle: "Home | AMS",
    seoDescription: "Home page structure based on the provided website framework.",
  },
  sections: [
    {
      type: "hero",
      id: "banner",
      title: "Hero banner",
      body: "Hero placeholder.",
      cta: primaryCta,
    },
    {
      type: "cards",
      id: "core-services",
      title: "Core Services",
      body: "Service card placeholder.",
      cards: coreServices,
    },
    rateSection,
    {
      type: "cards",
      id: "why-ams",
      title: "Why AMS",
      body: "Section placeholder.",
      cards: whyAmsCards,
    },
    {
      type: "process",
      id: "process",
      title: "Service Process",
      body: "Process placeholder.",
      items: standardProcess,
    },
    {
      type: "calculator",
      id: "calculators-tools",
      title: "Calculators and Tools",
      body: "Calculator placeholder.",
      items: ["Borrowing Capacity Calculator", "Repayment Calculator", "Deposit Requirement (LMI / LVR)"],
    },
    {
      type: "cards",
      id: "testimonials",
      title: "Testimonials",
      body: "Testimonial placeholder.",
      cards: [
        { title: "Customer scenario 1", body: "Placeholder." },
        { title: "Customer scenario 2", body: "Placeholder." },
        { title: "Customer scenario 3", body: "Placeholder." },
        { title: "Customer scenario 4", body: "Placeholder." },
      ],
    },
    {
      type: "faq",
      id: "faq",
      title: "FAQ",
      body: "FAQ placeholder.",
      faqs: placeholderFaqs,
    },
    contactCtaSection,
    disclaimerSection,
  ],
};
