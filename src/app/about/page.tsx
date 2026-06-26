import type { Metadata } from "next";
import { aboutPage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: aboutPage.meta.seoTitle,
  description: aboutPage.meta.seoDescription,
  alternates: { canonical: aboutPage.meta.path },
};

export default function AboutPage() {
  return <PageRenderer page={aboutPage} />;
}

