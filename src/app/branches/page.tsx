import type { Metadata } from "next";
import { branchesPage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: branchesPage.meta.seoTitle,
  description: branchesPage.meta.seoDescription,
  alternates: { canonical: branchesPage.meta.path },
};

export default function BranchesPage() {
  return <PageRenderer page={branchesPage} />;
}

