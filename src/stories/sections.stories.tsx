import type { Meta, StoryObj } from "@storybook/react";
import { calculatorsPage, contactPage, homePage, rateSection } from "@/content";
import { HeroSection } from "@/components/sections/hero-section";
import { CardGridSection } from "@/components/sections/card-grid-section";
import { RateSection } from "@/components/sections/rate-section";
import { CalculatorSection } from "@/components/sections/calculator-section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { PageRenderer } from "@/components/sections/page-renderer";

const meta: Meta = {
  title: "Website Sections/Reusable Sections",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

const hero = homePage.sections[0];
const services = homePage.sections[1];
const calculator = calculatorsPage.sections[1];
const faq = homePage.sections.find((section) => section.type === "faq")!;
const cta = homePage.sections.find((section) => section.type === "cta")!;
const contact = contactPage.sections.find((section) => section.type === "contact")!;

export const Hero: StoryObj = {
  render: () => (
    <HeroSection
      meta={homePage.meta}
      sectionTitle={hero.title}
      cta={hero.cta}
    />
  ),
};

export const CardGrid: StoryObj = {
  render: () => <CardGridSection title={services.title} body={services.body} cards={services.cards} />,
};

export const Rates: StoryObj = {
  render: () => <RateSection title={rateSection.title} body={rateSection.body} note={rateSection.note} cards={rateSection.cards} />,
};

export const Calculator: StoryObj = {
  render: () => (
    <CalculatorSection
      title={calculator.title}
      body={calculator.body}
      note={calculator.note}
      items={calculator.items}
      cta={calculator.cta}
    />
  ),
};

export const FAQ: StoryObj = {
  render: () => <FAQSection title={faq.title} body={faq.body} note={faq.note} faqs={faq.faqs} />,
};

export const CTA: StoryObj = {
  render: () => <CTASection title={cta.title} body={cta.body} cta={cta.cta} />,
};

export const ContactForm: StoryObj = {
  render: () => <ContactFormSection title={contact.title} body={contact.body} fields={contact.fields} />,
};

export const FullHomePage: StoryObj = {
  render: () => <PageRenderer page={homePage} />,
};
