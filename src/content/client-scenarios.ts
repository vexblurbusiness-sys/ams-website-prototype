import type { PageContent, PageSection } from "./types";
import { contactCtaSection, disclaimerSection, placeholderFaqs, primaryCta } from "./shared";

function scenarioCards(count = 4) {
  return Array.from({ length: count }, (_, index) => ({
    title: `Scenario placeholder ${String(index + 1).padStart(2, "0")}`,
    body: "Placeholder.",
  }));
}

function factorCards(count = 6) {
  return Array.from({ length: count }, (_, index) => ({
    title: `Factor placeholder ${String(index + 1).padStart(2, "0")}`,
    body: "Placeholder.",
  }));
}

function clientSections(config: {
  introTitle: string;
  includesSuitableCustomers?: boolean;
  factorsTitle: string;
  hasProcess?: boolean;
}): PageSection[] {
  const sections: PageSection[] = [
    {
      type: "hero",
      id: "hero",
      title: "Hero banner",
      body: "Hero placeholder.",
      cta: primaryCta,
    },
    {
      type: "copy",
      id: "intro",
      title: config.introTitle,
      body: "Section placeholder.",
    },
  ];

  if (config.includesSuitableCustomers) {
    sections.push({
      type: "cards",
      id: "suitable-customers",
      title: "Suitable Customers",
      body: "Section placeholder.",
      cards: scenarioCards(),
    });
  }

  sections.push({
    type: "cards",
    id: "borrowing-factors",
    title: config.factorsTitle,
    body: "Section placeholder.",
    cards: factorCards(),
  });

  if (config.hasProcess) {
    sections.push({
      type: "process",
      id: "process",
      title: "Application Process",
      body: "Process placeholder.",
      items: ["Step Placeholder 01", "Step Placeholder 02", "Step Placeholder 03", "Step Placeholder 04", "Step Placeholder 05", "Step Placeholder 06"],
    });
  }

  sections.push(
    {
      type: "faq",
      id: "faq",
      title: "FAQ",
      body: "FAQ placeholder.",
      faqs: placeholderFaqs,
    },
    contactCtaSection,
    disclaimerSection,
  );

  return sections;
}

export const clientScenarioPages: PageContent[] = [
  {
    sourceSheet: "First Home Buyer",
    meta: {
      title: "First Home Buyer / purchasing",
      subtitle: "Subtitle placeholder",
      path: "/our-clients/first-home-buyer-purchasing",
      seoTitle: "First Home Buyer / purchasing | AMS",
      seoDescription: "First Home Buyer page structure based on the provided website framework.",
    },
    sections: clientSections({
      introTitle: "First Home Buyer Overview",
      includesSuitableCustomers: true,
      factorsTitle: "Borrowing Factors",
      hasProcess: true,
    }),
  },
  {
    sourceSheet: "Refinance",
    meta: {
      title: "Refinance (investors)",
      subtitle: "Subtitle placeholder",
      path: "/our-clients/refinance-investors",
      seoTitle: "Refinance (investors) | AMS",
      seoDescription: "Refinance page structure based on the provided website framework.",
    },
    sections: clientSections({
      introTitle: "Refinance Overview",
      includesSuitableCustomers: true,
      factorsTitle: "Borrowing Factors",
      hasProcess: true,
    }),
  },
  {
    sourceSheet: "Self-Employed",
    meta: {
      title: "Self-Employed Borrowers",
      subtitle: "Subtitle placeholder",
      path: "/our-clients/self-employed-borrowers",
      seoTitle: "Self-Employed Borrowers | AMS",
      seoDescription: "Self-Employed Borrowers page structure based on the provided website framework.",
    },
    sections: clientSections({
      introTitle: "Self-Employed Borrower Overview",
      factorsTitle: "Borrowing Factors",
      hasProcess: true,
    }),
  },
  {
    sourceSheet: "Overseas Income",
    meta: {
      title: "Overseas Income Borrowers",
      subtitle: "Subtitle placeholder",
      path: "/our-clients/overseas-income-borrowers",
      seoTitle: "Overseas Income Borrowers | AMS",
      seoDescription: "Overseas Income Borrowers page structure based on the provided website framework.",
    },
    sections: clientSections({
      introTitle: "Overseas Income Borrower Overview",
      includesSuitableCustomers: true,
      factorsTitle: "Borrowing Factors",
      hasProcess: true,
    }),
  },
];

export function getClientScenarioBySlug(slug: string) {
  return clientScenarioPages.find((page) => page.meta.path.endsWith(`/${slug}`));
}
