"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Newspaper, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { listingBodyText, listingTitleText, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type ListingSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  variant: "branches" | "articles" | "social";
};

const articleTags = ["All", "Tag 01", "Tag 02", "Tag 03", "Tag 04"];
const socialChannels = [
  { name: "Facebook", mark: "f" },
  { name: "Instagram", mark: "IG" },
  { name: "LinkedIn", mark: "in" },
  { name: "YouTube", mark: "YT" },
  { name: "WeChat", mark: "WX" },
  { name: "TikTok", mark: "TT" },
];

function BranchMapList({ title }: { title: string }) {
  const branches = Array.from({ length: 6 }, (_, index) => ({
    name: listingTitleText("branches", index),
    phone: `Phone placeholder ${String(index + 1).padStart(2, "0")}`,
    bm: `BM placeholder ${index + 1}`,
  }));
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? selectedIndex;
  const activeBranch = branches[activeIndex];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-stretch">
      <div className="h-full">
        <div className="relative h-full min-h-[34rem] overflow-hidden border-2 bg-muted">
          <ImagePlaceholder ratio="map" className="absolute inset-0 h-full w-full rounded-none border-0" />
          <div className="absolute left-6 top-6 max-w-xs border-2 bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Map placeholder</p>
            <h3 className="mt-2 text-2xl font-semibold">{activeBranch.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Map state updates on branch click or hover.</p>
          </div>
        </div>
      </div>
      <div className="divide-y-2 border-y-2">
        {branches.map((branch, index) => (
          <button
            key={`${title}-${branch.name}`}
            type="button"
            data-testid={`branch-option-${index + 1}`}
            onClick={() => setSelectedIndex(index)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`relative block min-h-32 w-full overflow-hidden text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              activeIndex === index ? "bg-muted" : "hover:bg-muted/60"
            }`}
          >
            <div className={`grid min-h-32 gap-4 px-4 py-5 transition sm:grid-cols-[1fr_auto] sm:items-center ${activeIndex === index ? "opacity-0" : "opacity-100"}`}>
              <div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">{branch.name}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{listingBodyText("branches", index)}</p>
              </div>
              <div className="min-w-48 border-2 border-dashed bg-card p-3 text-sm font-semibold text-muted-foreground">
                Hover for BM placeholder
              </div>
            </div>
            {activeIndex === index ? (
              <div className="absolute inset-0 z-10 flex items-center border-2 border-foreground bg-card px-4 py-4">
                <div className="grid w-full grid-cols-[4.5rem_1fr] items-center gap-4">
                  <ImagePlaceholder ratio="square" className="h-16 w-16" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{branch.name}</p>
                    <p className="mt-1 text-lg font-semibold">{branch.bm}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{branch.phone}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}

function ArticleList({ sectionId, title, isFeatured }: { sectionId?: string; title: string; isFeatured: boolean }) {
  const [activeTag, setActiveTag] = useState("All");
  const articles = useMemo(
    () =>
      Array.from({ length: isFeatured ? 3 : 9 }, (_, index) => ({
        title: listingTitleText("articles", index, isFeatured),
        tag: articleTags[(index % (articleTags.length - 1)) + 1],
      })),
    [isFeatured],
  );
  const displayArticles = activeTag === "All" ? articles : articles.filter((article) => article.tag === activeTag);

  return (
    <div className="space-y-6">
      {!isFeatured ? (
        <div className="flex flex-wrap gap-3 border-y-2 py-4">
          {articleTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`border-2 px-4 py-2 text-sm font-semibold ${activeTag === tag ? "bg-foreground text-background" : "bg-card hover:bg-muted"}`}
            >
              {tag}
            </button>
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3">
        {displayArticles.map((article, index) => (
          <Card key={`${sectionId}-${article.title}-${index}`} className="overflow-hidden border-2 shadow-none">
            <CardHeader className="space-y-4 p-0">
              <ImagePlaceholder ratio="wide" className="h-44 w-full rounded-none border-x-0 border-t-0" />
            </CardHeader>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{article.tag}</p>
                  <CardTitle className="mt-2 text-xl">{article.title}</CardTitle>
                </div>
                <Newspaper className="h-5 w-5 text-foreground" />
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{listingBodyText("articles", index)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SocialLinks({ title }: { title: string }) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3">
      {socialChannels.map((channel) => (
        <Link key={`${title}-${channel.name}`} href="#" className="flex items-center gap-4 border-2 bg-card p-5 transition hover:-translate-y-1 hover:border-foreground">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 bg-muted text-lg font-bold">{channel.mark}</span>
          <span>
            <span className="block text-xl font-semibold">{channel.name}</span>
            <span className="mt-1 block text-sm text-muted-foreground">Social link placeholder</span>
          </span>
          <Share2 className="ml-auto h-5 w-5" />
        </Link>
      ))}
    </div>
  );
}

export function ListingSection({ sectionId, title, note, variant }: ListingSectionProps) {
  const isFeatured = sectionId === "featured" || title.includes("Featured");

  return (
    <section className="section-shell">
      <div className="space-y-10">
        <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
        {variant === "branches" ? <BranchMapList title={title} /> : null}
        {variant === "articles" ? <ArticleList sectionId={sectionId} title={title} isFeatured={isFeatured} /> : null}
        {variant === "social" ? <SocialLinks title={title} /> : null}
      </div>
    </section>
  );
}
