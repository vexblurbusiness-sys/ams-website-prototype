import type { PageContent, PageSection } from "./types";
import { complianceReminder, contactCtaSection, disclaimerSection, placeholderFaqs, primaryCta, rateSection } from "./shared";

const loanInfluenceExamples = [
  "Factor placeholder 01",
  "Factor placeholder 02",
  "Factor placeholder 03",
  "Factor placeholder 04",
  "Factor placeholder 05",
  "Factor placeholder 06",
];

const scenarioExamples = [
  "Scenario placeholder 01",
  "Scenario placeholder 02",
  "Scenario placeholder 03",
  "Scenario placeholder 04",
  "Scenario placeholder 05",
  "Scenario placeholder 06",
];

function productSections(serviceName: string, includeScenarioExamples = false): PageSection[] {
  return [
    {
      type: "hero",
      id: "hero",
      title: "Hero banner",
      body: "Hero placeholder.",
      cta: primaryCta,
    },
    rateSection,
    {
      type: "copy",
      id: "what-is",
      title: `${serviceName} Overview`,
      body: "Section placeholder.",
    },
    {
      type: "cards",
      id: "suitable-customers",
      title: "Suitable Customers",
      body: "Section placeholder.",
      cards: (includeScenarioExamples ? scenarioExamples : scenarioExamples.slice(0, 4)).map((title) => ({ title, body: "Placeholder." })),
    },
    {
      type: "cards",
      id: "borrowing-factors",
      title: "Borrowing Factors",
      body: "Section placeholder.",
      cards: loanInfluenceExamples.map((title) => ({ title, body: "Placeholder." })),
    },
    {
      type: "cards",
      id: "documents",
      title: "Documents",
      body: "Section placeholder.",
      cards: Array.from({ length: 4 }, (_, index) => ({ title: `Document placeholder ${index + 1}`, body: "Placeholder." })),
      cta: primaryCta,
    },
    {
      type: "process",
      id: "application-process",
      title: "Application Process",
      body: "Process placeholder.",
      items: ["Step Placeholder 01", "Step Placeholder 02", "Step Placeholder 03", "Step Placeholder 04", "Step Placeholder 05", "Step Placeholder 06"],
    },
    {
      type: "faq",
      id: "faq",
      title: "FAQ",
      body: "FAQ placeholder.",
      faqs: placeholderFaqs,
    },
    contactCtaSection,
    {
      type: "disclaimer",
      id: "compliance-reminder",
      title: "Compliance Reminder",
      body: complianceReminder,
    },
  ];
}

export const productPages: PageContent[] = [
  {
    sourceSheet: "Home Loan",
    sourceNotes: ["Products note placeholder."],
    meta: {
      title: "Home Loan",
      subtitle: "Subtitle placeholder",
      path: "/products/home-loan",
      seoTitle: "Home Loan | AMS",
      seoDescription: "Home Loan page structure based on the provided website framework.",
    },
    sections: productSections("Home Loan", true),
  },
  {
    sourceSheet: "Construction Loan",
    sourceNotes: ["Products note placeholder."],
    meta: {
      title: "Construction Loan",
      subtitle: "Subtitle placeholder",
      path: "/products/construction-loan",
      seoTitle: "Construction Loan | AMS",
      seoDescription: "Construction Loan page structure based on the provided website framework.",
    },
    sections: productSections("Construction Loan"),
  },
  {
    sourceSheet: "SMSF Loan",
    sourceNotes: ["Products note placeholder."],
    meta: {
      title: "SMSF Loan",
      subtitle: "Subtitle placeholder",
      path: "/products/smsf-loan",
      seoTitle: "SMSF Loan | AMS",
      seoDescription: "SMSF Loan page structure based on the provided website framework.",
    },
    sections: productSections("SMSF Loan"),
  },
  {
    sourceSheet: "Commercial Loan",
    sourceNotes: ["Products note placeholder."],
    meta: {
      title: "Commercial Loan",
      subtitle: "Subtitle placeholder",
      path: "/products/commercial-loan",
      seoTitle: "Commercial Loan | AMS",
      seoDescription: "Commercial Loan page structure based on the provided website framework.",
    },
    sections: productSections("Commercial Loan"),
  },
  {
    sourceSheet: "Asset Loan",
    sourceNotes: ["Products note placeholder."],
    meta: {
      title: "Asset Loan",
      subtitle: "Subtitle placeholder",
      path: "/products/asset-loan",
      seoTitle: "Asset Loan | AMS",
      seoDescription: "Asset Loan page structure based on the provided website framework.",
    },
    sections: productSections("Asset Loan"),
  },
];

export function getProductBySlug(slug: string) {
  return productPages.find((page) => page.meta.path.endsWith(`/${slug}`));
}
