import type { Metadata } from "next";
import { homePage } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

export const metadata: Metadata = {
  title: homePage.meta.seoTitle,
  description: homePage.meta.seoDescription,
};

export default function Home() {
  return <PageRenderer page={homePage} />;
}

