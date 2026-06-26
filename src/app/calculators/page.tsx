import type { Metadata } from "next";
import { calculatorsPage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: calculatorsPage.meta.seoTitle,
  description: calculatorsPage.meta.seoDescription,
  alternates: { canonical: calculatorsPage.meta.path },
};

export default function CalculatorsPage() {
  return <PageRenderer page={calculatorsPage} />;
}

