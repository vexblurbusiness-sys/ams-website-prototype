"use client";

import { useMemo, useState } from "react";
import type { FaqItem } from "@/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  expandedFaq,
  faqAnswerText,
  faqCategories,
  faqItemsForCategory,
  faqQuestionText,
  sectionIntroText,
  type FaqCategoryId,
} from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type FAQSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  faqs?: FaqItem[];
};

function expandFaqs(faqs: FaqItem[], count = 8) {
  if (faqs.length >= count) return faqs;
  return [
    ...faqs,
    ...Array.from({ length: count - faqs.length }, (_, index) => expandedFaq(faqs.length + index)),
  ];
}

export function FAQSection({ sectionId, title, note, faqs = [] }: FAQSectionProps) {
  const isPopular = sectionId === "popular";
  const isCategoryList = sectionId === "faq-list";
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("home-loan");
  const generalFaqs = useMemo(() => expandFaqs(faqs), [faqs]);
  const displayFaqs = useMemo(
    () => (isCategoryList ? faqItemsForCategory(activeCategory) : generalFaqs.slice(0, 7)),
    [activeCategory, generalFaqs, isCategoryList],
  );
  const activeCategoryLabel = faqCategories.find((category) => category.id === activeCategory)?.label ?? "Home Loan";

  if (!isCategoryList) {
    return (
      <section className="section-shell" id={sectionId}>
        <div className="grid gap-8 border-y-2 py-10 lg:grid-cols-[0.62fr_1.38fr] lg:items-stretch">
          <div className="flex h-full items-center">
            <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
          </div>
          <Accordion type="single" collapsible className="divide-y-2">
            {displayFaqs.map((faq, index) => (
              <AccordionItem value={`top-${index}`} key={`top-${faq.question}-${index}`} className="border-b-0">
                <AccordionTrigger className="py-5 text-lg">{faqQuestionText(faq, index)}</AccordionTrigger>
                <AccordionContent>
                  <p className="py-2 text-sm leading-7 text-muted-foreground">{faqAnswerText(faq, index)}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell" id={sectionId}>
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="space-y-6">
          <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {faqCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={activeCategory === category.id}
                aria-controls={`${sectionId ?? "faq"}-panel`}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-sm border px-4 py-3 text-left text-sm font-semibold transition ${
                  activeCategory === category.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-dashed border-border bg-card hover:border-foreground"
                }`}
              >
                <span className="block">{category.label}</span>
                <span className={`mt-1 block text-xs font-normal leading-5 ${activeCategory === category.id ? "text-background/80" : "text-muted-foreground"}`}>
                  {category.summary}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div id={`${sectionId ?? "faq"}-panel`} className="rounded-md border-2 bg-card px-6 shadow-none" aria-live="polite">
          <div className="border-b py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{activeCategoryLabel} FAQ</p>
          </div>
          <Accordion key={activeCategory} type="single" collapsible>
            {displayFaqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={`${activeCategory}-${faq.question}-${index}`}>
                <AccordionTrigger>{faqQuestionText(faq, index)}</AccordionTrigger>
                <AccordionContent>
                  <p className="py-2 text-sm leading-7 text-muted-foreground">{faqAnswerText(faq, index)}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
