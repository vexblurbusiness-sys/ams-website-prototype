import Link from "next/link";
import { Search } from "lucide-react";
import type { Cta } from "@/content";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { copySectionText, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type CopySectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  cta?: Cta;
};

function DetailPreview({ sectionId }: { sectionId?: string }) {
  const isArticle = sectionId === "article-detail-template";

  return (
    <div className="space-y-5">
      <ImagePlaceholder ratio="banner" className="h-48 w-full" />
      <div className="grid gap-4 md:grid-cols-[0.7fr_1.3fr]">
        <div className="border-t-2 pt-4 text-sm leading-6 text-muted-foreground">
          <p className="font-semibold text-foreground">{isArticle ? "Article metadata" : "Branch details"}</p>
          <p className="mt-2">Metadata placeholder text.</p>
        </div>
        <div className="border-t-2 bg-muted/60 p-4 text-sm leading-6 text-muted-foreground">
          Content placeholder text.
        </div>
      </div>
    </div>
  );
}

function ContactDetailsPreview() {
  const items = [
    { label: "Phone", value: "Phone placeholder" },
    { label: "Email", value: "Email placeholder" },
    { label: "Address", value: "Address placeholder" },
    { label: "Hours", value: "Hours placeholder" },
  ];

  return (
    <dl className="divide-y-2 border-y-2">
      {items.map((item) => (
        <div key={item.label} className="grid gap-3 py-4 sm:grid-cols-[0.4fr_1fr]">
          <dt className="text-sm font-semibold">{item.label}</dt>
          <dd className="text-sm leading-6 text-muted-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function BranchSelectionPreview() {
  return (
    <div className="rounded-sm border-2 border-dashed border-border bg-white p-5">
      <div className="rounded-sm border border-border bg-muted px-4 py-3 text-sm font-semibold">
        Selection placeholder
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {["Option placeholder 1", "Option placeholder 2", "Option placeholder 3"].map((item) => (
          <div key={item} className="rounded-sm border border-dashed border-border bg-muted p-4 text-sm leading-6 text-muted-foreground">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function SuccessPreview() {
  return (
    <div className="mx-auto max-w-md rounded-sm border-2 border-dashed border-border bg-white p-6 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-border bg-muted text-sm font-semibold">
        OK
      </div>
      <div className="mx-auto mt-5 space-y-2">
        <p className="text-lg font-semibold">Thank you placeholder</p>
        <p className="text-sm leading-6 text-muted-foreground">Confirmation placeholder text.</p>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link href="/faq" className="rounded-sm border border-border bg-muted px-4 py-3 text-sm font-semibold transition hover:bg-foreground hover:text-background">
          Read FAQ
        </Link>
        <Link href="/calculators" className="rounded-sm border border-border bg-muted px-4 py-3 text-sm font-semibold transition hover:bg-foreground hover:text-background">
          Open Calculators
        </Link>
      </div>
    </div>
  );
}

function SectionBody({ sectionId }: { sectionId?: string }) {
  const isMap = sectionId === "map" || sectionId === "team-branch-network";
  const isDetail = sectionId === "branch-detail" || sectionId === "article-detail-template";
  const isContact = sectionId === "contact-details" || sectionId === "contact-info";
  const isBranchSelect = sectionId === "branch-selection";
  const isSuccess = sectionId === "success";
  const isSearch = sectionId === "search" || sectionId === "search-filter";
  const isCategories = sectionId === "categories";

  if (isMap) {
    return (
      <div className="space-y-4">
        <ImagePlaceholder ratio="map" className="min-h-64" />
        <p className="text-sm leading-6 text-muted-foreground">{copySectionText(sectionId)}</p>
      </div>
    );
  }

  if (isDetail) return <DetailPreview sectionId={sectionId} />;
  if (isContact) return <ContactDetailsPreview />;
  if (isBranchSelect) return <BranchSelectionPreview />;
  if (isSuccess) return <SuccessPreview />;

  if (isSearch || isCategories) {
    if (isSearch) {
      return (
        <div className="space-y-5 border-y-2 py-6">
          <p className="text-sm leading-6 text-muted-foreground">{copySectionText(sectionId)}</p>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="flex min-h-12 items-center gap-3 border-2 bg-card px-4">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                type="search"
                aria-label="Search FAQ"
                placeholder="Search by keyword"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
            <Button asChild variant="accent">
              <Link href="#faq-list">Search FAQ</Link>
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-sm border-2 border-dashed border-border bg-white p-5">
        <p className="text-sm leading-6 text-muted-foreground">{copySectionText(sectionId)}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {["Keyword", "Category", "Topic"].map((item) => (
            <span key={item} className="rounded-sm border border-border bg-muted px-4 py-2 text-sm font-semibold">
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <ImagePlaceholder ratio="wide" className="h-56 w-full lg:h-64" />
      <p className="text-sm leading-7 text-muted-foreground">{copySectionText(sectionId)}</p>
    </div>
  );
}

export function CopySection({ sectionId, title, note, cta }: CopySectionProps) {
  const isIntroLayout = sectionId === "what-is" || sectionId === "intro" || sectionId === "overview" || sectionId === "about-ams";

  if (isIntroLayout) {
    return (
      <section className="section-shell">
        <div className="grid gap-10 border-y-2 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
            <p className="max-w-2xl text-base leading-8 text-muted-foreground">{copySectionText(sectionId, title)}</p>
            {cta ? (
              <Button asChild variant={cta.variant ?? "default"}>
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            ) : null}
          </div>
          <ImagePlaceholder ratio="wide" className="h-72 w-full lg:h-80" />
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch">
        <div className="flex h-full items-center">
          <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
        </div>
        <div className="space-y-6">
          <SectionBody sectionId={sectionId} />
          {cta ? (
            <Button asChild variant={cta.variant ?? "default"}>
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
