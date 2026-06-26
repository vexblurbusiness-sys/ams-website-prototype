import type { Metadata } from "next";
import { articlesPage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: articlesPage.meta.seoTitle,
  description: articlesPage.meta.seoDescription,
  alternates: { canonical: articlesPage.meta.path },
};

export default function ArticlesPage() {
  return <PageRenderer page={articlesPage} />;
}

