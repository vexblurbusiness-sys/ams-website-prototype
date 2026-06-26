import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { clientScenarioPages, getClientScenarioBySlug } from "@/content";
import { PageRenderer } from "@/components/sections/page-renderer";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return clientScenarioPages.map((page) => ({ slug: page.meta.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getClientScenarioBySlug(slug);
  if (!page) return {};

  return {
    title: page.meta.seoTitle,
    description: page.meta.seoDescription,
    alternates: {
      canonical: page.meta.path,
    },
  };
}

export default async function ClientScenarioPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getClientScenarioBySlug(slug);
  if (!page) notFound();

  return <PageRenderer page={page} />;
}

