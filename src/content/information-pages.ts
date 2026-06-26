import type { ContentCard, PageContent } from "./types";
import {
  contactCtaSection,
  coreServices,
  disclaimerSection,
  placeholderFaqs,
  primaryCta,
  standardProcess,
  whyAmsCards,
} from "./shared";

const partnerLogoCards: ContentCard[] = Array.from({ length: 30 }, (_, index) => ({
  title: `Partner logo ${index + 1}`,
  body: "Logo placeholder.",
}));

export const branchesPage: PageContent = {
  sourceSheet: "Branches",
  meta: {
    title: "Branches",
    subtitle: "Subtitle placeholder",
    path: "/branches",
    seoTitle: "Branches | AMS",
    seoDescription: "Branches page structure based on the provided website framework.",
  },
  sections: [
    { type: "hero", id: "hero", title: "Hero banner", body: "Hero placeholder.", cta: primaryCta },
    { type: "copy", id: "overview", title: "Branches Overview", body: "Section placeholder." },
    { type: "branches", id: "branch-list", title: "Branches", body: "Branch map and list placeholder." },
    { type: "cards", id: "service-range", title: "Service Range", body: "Section placeholder.", cards: coreServices },
    { type: "copy", id: "contact-info", title: "Contact Details", body: "Section placeholder." },
    { type: "faq", id: "faq", title: "FAQ", body: "FAQ placeholder.", faqs: placeholderFaqs },
    contactCtaSection,
    disclaimerSection,
  ],
};

export const articlesPage: PageContent = {
  sourceSheet: "Articles",
  meta: {
    title: "Articles",
    subtitle: "Subtitle placeholder",
    path: "/articles",
    seoTitle: "Articles | AMS",
    seoDescription: "Articles page structure based on the provided website framework.",
  },
  sections: [
    { type: "hero", id: "hero", title: "Hero banner", body: "Hero placeholder.", cta: primaryCta },
    { type: "copy", id: "overview", title: "Articles Overview", body: "Section placeholder." },
    { type: "social", id: "social-links", title: "Social Links", body: "Social placeholder." },
    { type: "articles", id: "featured", title: "Featured Articles", body: "Article placeholder." },
    { type: "articles", id: "article-list", title: "Articles", body: "Article list and category filter placeholder." },
    { type: "copy", id: "article-detail-template", title: "Article Detail Template", body: "Section placeholder." },
    contactCtaSection,
    disclaimerSection,
  ],
};

export const calculatorsPage: PageContent = {
  sourceSheet: "Calculators",
  sourceNotes: ["Repayment calculator", "Borrowing capacity calculator", "Deposit requirement calculator", "Calculator disclaimer"],
  meta: {
    title: "Calculators",
    subtitle: "Subtitle placeholder",
    path: "/calculators",
    seoTitle: "Calculators | AMS",
    seoDescription: "Calculators page structure based on the provided website framework.",
  },
  sections: [
    { type: "hero", id: "hero", title: "Hero banner", body: "Hero placeholder.", cta: primaryCta },
    {
      type: "calculator",
      id: "calculator-list",
      title: "Calculators",
      body: "Calculator placeholder.",
      items: ["Repayment Calculator", "Borrowing Capacity Calculator", "Deposit Requirement (LMI / LVR)"],
    },
    { type: "disclaimer", id: "disclaimer", title: "Disclaimer", body: "Disclaimer placeholder." },
  ],
};

export const faqPage: PageContent = {
  sourceSheet: "FAQ",
  meta: {
    title: "FAQ",
    subtitle: "Subtitle placeholder",
    path: "/faq",
    seoTitle: "FAQ | AMS",
    seoDescription: "FAQ page structure based on the provided website framework.",
  },
  sections: [
    { type: "hero", id: "hero", title: "Hero banner", body: "Hero placeholder.", cta: primaryCta },
    { type: "copy", id: "search", title: "Search", body: "Search placeholder." },
    { type: "faq", id: "popular", title: "Top 7 FAQ", body: "FAQ placeholder.", faqs: placeholderFaqs },
    { type: "faq", id: "faq-list", title: "FAQ List", body: "FAQ placeholder.", faqs: placeholderFaqs },
    { type: "cards", id: "related-services", title: "Related Services", body: "Section placeholder.", cards: coreServices },
    contactCtaSection,
    disclaimerSection,
  ],
};

export const aboutPage: PageContent = {
  sourceSheet: "About",
  meta: {
    title: "About",
    subtitle: "Subtitle placeholder",
    path: "/about",
    seoTitle: "About | AMS",
    seoDescription: "About page structure based on the provided website framework.",
  },
  sections: [
    { type: "hero", id: "hero", title: "Hero banner", body: "Hero placeholder.", cta: primaryCta },
    { type: "copy", id: "about-ams", title: "About AMS", body: "Section placeholder." },
    { type: "cards", id: "what-we-do", title: "What We Do", body: "Section placeholder.", cards: coreServices },
    { type: "cards", id: "why-ams", title: "Why AMS", body: "Section placeholder.", cards: whyAmsCards },
    { type: "process", id: "our-process", title: "Our Process", body: "Process placeholder.", items: standardProcess },
    { type: "copy", id: "team-branch-network", title: "Team or Branch Network", body: "Section placeholder." },
    { type: "cards", id: "partners", title: "Our Partners", body: "Partner logo placeholder.", cards: partnerLogoCards },
    { type: "cards", id: "testimonials", title: "Testimonials", body: "Testimonial placeholder.", cards: [{ title: "Customer scenario placeholder", body: "Placeholder." }] },
    contactCtaSection,
    {
      type: "compliance",
      id: "compliance-credit-guide",
      title: "Compliance and Credit Guide",
      body: "Compliance placeholder.",
      links: [
        { label: "Credit Guide", href: "#", variant: "outline" },
        { label: "Privacy Policy", href: "#", variant: "outline" },
        { label: "Terms of Use", href: "#", variant: "outline" },
      ],
    },
  ],
};

export const contactPage: PageContent = {
  sourceSheet: "Contact Us",
  meta: {
    title: "Contact Us",
    subtitle: "Subtitle placeholder",
    path: "/contact-us",
    seoTitle: "Contact Us | AMS",
    seoDescription: "Contact page structure based on the provided website framework.",
  },
  sections: [
    { type: "hero", id: "hero", title: "Hero banner", body: "Hero placeholder." },
    { type: "copy", id: "overview", title: "Contact Us Overview", body: "Section placeholder." },
    {
      type: "contact",
      id: "contact-form",
      title: "Contact Form",
      body: "Form placeholder.",
      fields: [
        { label: "Full Name", type: "text", required: true },
        { label: "Email", type: "email", required: true },
        { label: "Phone", type: "tel" },
        { label: "Loan Type", type: "select", options: ["Home Loan", "Construction Loan", "SMSF Loan", "Commercial Loan", "Asset Loan", "Refinance", "First Home Buyer", "Other"] },
        { label: "Enquiry Details", type: "textarea" },
      ],
    },
    { type: "copy", id: "contact-details", title: "Contact Details", body: "Section placeholder." },
    { type: "copy", id: "map", title: "Map", body: "Map placeholder." },
    { type: "disclaimer", id: "privacy", title: "Privacy Notice", body: "Privacy placeholder." },
  ],
};

export const informationPages = [branchesPage, articlesPage, calculatorsPage, faqPage, aboutPage, contactPage];
