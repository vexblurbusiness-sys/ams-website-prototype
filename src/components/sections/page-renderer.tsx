import type { PageContent, PageSection } from "@/content";
import { HeroSection } from "./hero-section";
import { CardGridSection } from "./card-grid-section";
import { CopySection } from "./copy-section";
import { RateSection } from "./rate-section";
import { ProcessSection } from "./process-section";
import { CalculatorSection } from "./calculator-section";
import { FAQSection } from "./faq-section";
import { CTASection } from "./cta-section";
import { DisclaimerSection } from "./disclaimer-section";
import { ContactFormSection } from "./contact-form-section";
import { ListingSection } from "./listing-sections";
import { ComplianceSection } from "./compliance-section";

type PageRendererProps = {
  page: PageContent;
};

export function PageRenderer({ page }: PageRendererProps) {
  return (
    <main>
      {page.sections.map((section, index) => renderSection(section, page, index))}
    </main>
  );
}

function renderSection(section: PageSection, page: PageContent, index: number) {
  if (section.type === "hero" || index === 0) {
    return (
      <HeroSection
        key={section.id}
        meta={page.meta}
        sectionTitle={section.title}
        cta={section.cta}
        secondaryCta={section.secondaryCta}
      />
    );
  }

  switch (section.type) {
    case "cards":
      return <CardGridSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} cards={section.cards} cta={section.cta} />;
    case "rates":
      return <RateSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} cards={section.cards} />;
    case "process":
      return <ProcessSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} items={section.items} />;
    case "calculator":
      return <CalculatorSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} items={section.items} cta={section.cta} />;
    case "faq":
      return <FAQSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} faqs={section.faqs} />;
    case "cta":
      return <CTASection key={section.id} title={section.title} body={section.body} note={section.note} cta={section.cta} />;
    case "disclaimer":
      return <DisclaimerSection key={section.id} title={section.title} body={section.body} note={section.note} />;
    case "contact":
      return <ContactFormSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} fields={section.fields} />;
    case "branches":
      return <ListingSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} variant="branches" />;
    case "articles":
      return <ListingSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} variant="articles" />;
    case "social":
      return <ListingSection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} variant="social" />;
    case "compliance":
      return <ComplianceSection key={section.id} title={section.title} note={section.note} links={section.links} />;
    case "copy":
    default:
      return <CopySection key={section.id} sectionId={section.id} title={section.title} body={section.body} note={section.note} cta={section.cta} />;
  }
}
