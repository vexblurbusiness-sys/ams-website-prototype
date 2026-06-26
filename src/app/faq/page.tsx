import type { Metadata } from "next";
import { faqPage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: faqPage.meta.seoTitle,
  description: faqPage.meta.seoDescription,
  alternates: { canonical: faqPage.meta.path },
};

export default function FAQPage() {
  return <PageRenderer page={faqPage} />;
}

