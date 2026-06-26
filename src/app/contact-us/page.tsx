import type { Metadata } from "next";
import { contactPage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: contactPage.meta.seoTitle,
  description: contactPage.meta.seoDescription,
  alternates: { canonical: contactPage.meta.path },
};

export default function ContactPage() {
  return <PageRenderer page={contactPage} />;
}

