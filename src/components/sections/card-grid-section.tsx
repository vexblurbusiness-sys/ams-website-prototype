import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ContentCard, Cta } from "@/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { cardBodyText, cardTitleText, expandedCardTitle, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type CardGridSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  cards?: ContentCard[];
  cta?: Cta;
};

function expandCards(cards: ContentCard[], count: number, sectionId?: string, sectionTitle?: string): ContentCard[] {
  if (cards.length >= count) return cards;
  const placeholders: ContentCard[] = Array.from({ length: count - cards.length }, (_, index) => ({
    title: expandedCardTitle(cards.length + index, sectionId, sectionTitle),
  }));
  return [...cards, ...placeholders];
}

function balancedCards(cards: ContentCard[], sectionId?: string, sectionTitle?: string) {
  if (sectionId === "borrowing-factors") return expandCards(cards, cards.length > 1 ? cards.length : 6, sectionId, sectionTitle);
  if (sectionId === "documents") return expandCards(cards, 4, sectionId, sectionTitle);
  if (sectionId === "suitable-customers" || sectionId === "support-directions") {
    const target = cards.length > 6 ? 8 : 4;
    return expandCards(cards, target, sectionId, sectionTitle);
  }
  if (sectionId === "core-services" || sectionId === "service-range" || sectionId === "related-services" || sectionId === "what-we-do") return cards;
  if (sectionId === "partners") return expandCards(cards, 30, sectionId, sectionTitle);
  if (cards.length === 0) return cards;
  return expandCards(cards, cards.length > 9 ? 12 : 9, sectionId, sectionTitle);
}

function ScenarioList({ cards, sectionId, title }: { cards: ContentCard[]; sectionId?: string; title: string }) {
  return (
    <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
      {cards.map((card, index) => (
        <div key={`${title}-${card.title}-${index}`} className="grid grid-cols-[3rem_1fr] gap-4 border-t-2 pt-5">
          <span className="text-xl font-semibold text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">{cardTitleText(card, sectionId, title, index)}</h3>
            <p className="text-sm leading-6 text-muted-foreground">{cardBodyText(card, title, index)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function FactorMatrix({ cards, sectionId, title }: { cards: ContentCard[]; sectionId?: string; title: string }) {
  return (
    <div className="grid overflow-hidden border-y-2 md:grid-cols-2">
      {cards.map((card, index) => (
        <div key={`${title}-${card.title}-${index}`} className="border-b-2 p-5 md:border-r-2 md:[&:nth-child(even)]:border-r-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Factor {index + 1}</p>
          <h3 className="mt-3 text-lg font-semibold">{cardTitleText(card, sectionId, title, index)}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{cardBodyText(card, title, index)}</p>
        </div>
      ))}
    </div>
  );
}

function DocumentChecklist({ cards, sectionId, title, cta }: { cards: ContentCard[]; sectionId?: string; title: string; cta?: Cta }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-stretch">
      <div className="divide-y-2 border-y-2">
        {cards.map((card, index) => (
          <div key={`${title}-${card.title}-${index}`} className="flex gap-4 py-5">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2">
              <Check className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-semibold">{cardTitleText(card, sectionId, title, index)}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{cardBodyText(card, title, index)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex h-full flex-col justify-center border-2 p-6">
        <p className="text-lg font-semibold">Guidance placeholder</p>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Supporting copy placeholder text.</p>
        {cta ? (
          <Button asChild className="mt-6" variant={cta.variant ?? "default"}>
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function PartnerLogoGrid({ cards, sectionId, title }: { cards: ContentCard[]; sectionId?: string; title: string }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6">
      {cards.map((card, index) => (
        <div key={`${title}-${card.title}-${index}`} className="flex aspect-[3/2] items-center justify-center border-2 bg-card p-4">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">{cardTitleText(card, sectionId, title, index)}</span>
        </div>
      ))}
    </div>
  );
}

function ServiceLinks({ cards, sectionId, title }: { cards: ContentCard[]; sectionId?: string; title: string }) {
  return (
    <div className="grid gap-3 min-[520px]:grid-cols-2 lg:grid-cols-5">
      {cards.map((card, index) => {
        const label = cardTitleText(card, sectionId, title, index);
        const content = (
          <div className="flex min-h-28 flex-col justify-between border-2 bg-card p-4 transition hover:-translate-y-1 hover:border-foreground">
            <h3 className="font-semibold leading-6">{label}</h3>
            <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <span>{card.href ? "Open" : "Discuss"}</span>
              {card.href ? <ArrowUpRight className="h-4 w-4" /> : null}
            </div>
          </div>
        );

        if (!card.href) return <div key={`${title}-${card.title}-${index}`}>{content}</div>;

        return (
          <Link key={`${title}-${card.title}-${index}`} href={card.href} aria-label={label} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
            {content}
          </Link>
        );
      })}
    </div>
  );
}

export function CardGridSection({ sectionId, title, note, cards = [], cta }: CardGridSectionProps) {
  const displayCards = balancedCards(cards, sectionId, title);
  const isCaseRail = sectionId === "testimonials" || title.includes("评价") || title.includes("案例") || title.includes("Testmonials");
  const isScenarioList = sectionId === "suitable-customers" || sectionId === "support-directions";
  const isFactorMatrix = sectionId === "borrowing-factors";
  const isDocumentList = sectionId === "documents";
  const isServiceLinks = sectionId === "service-range" || sectionId === "related-services" || sectionId === "what-we-do";
  const isPartnerGrid = sectionId === "partners";

  if (isCaseRail) {
    const railCards = [...displayCards, ...displayCards];

    return (
      <section className="section-shell">
        <div className="space-y-10">
          <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
          <div className="overflow-hidden">
            <div className="auto-scroll-track flex w-max gap-5 pb-3">
              {railCards.map((card, index) => (
              <Card key={`${title}-${card.title}-${index}`} className="w-[18rem] shrink-0 border-2 shadow-none sm:w-[22rem]">
                <CardContent className="space-y-5 p-5">
                  <div className="flex items-center gap-4">
                    <ImagePlaceholder ratio="square" className="h-16 w-16 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Scenario {index + 1}</p>
                      <CardTitle className="mt-1 text-xl">{cardTitleText(card, sectionId, title, index)}</CardTitle>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">{cardBodyText(card, title, index)}</p>
                </CardContent>
              </Card>
              ))}
            </div>
          </div>
          {cta ? (
            <Button asChild variant={cta.variant ?? "default"}>
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell" id={sectionId === "core-services" ? "page-sections" : undefined}>
      <div className="space-y-10">
        <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />

        {isScenarioList ? <ScenarioList cards={displayCards} sectionId={sectionId} title={title} /> : null}
        {isFactorMatrix ? <FactorMatrix cards={displayCards} sectionId={sectionId} title={title} /> : null}
        {isDocumentList ? <DocumentChecklist cards={displayCards} sectionId={sectionId} title={title} cta={cta} /> : null}
        {isServiceLinks ? <ServiceLinks cards={displayCards} sectionId={sectionId} title={title} /> : null}
        {isPartnerGrid ? <PartnerLogoGrid cards={displayCards} sectionId={sectionId} title={title} /> : null}

        {!isScenarioList && !isFactorMatrix && !isDocumentList && !isServiceLinks && !isPartnerGrid ? (
          <div className="grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3">
            {displayCards.map((card, index) => {
              const cardKey = `${title}-${card.title}-${index}`;
              const displayTitle = cardTitleText(card, sectionId, title, index);
              const cardMarkup = (
                <Card className="group h-full overflow-hidden border-2 shadow-none transition duration-200 hover:-translate-y-1 hover:shadow-card">
                  <CardHeader className="p-0">
                    <ImagePlaceholder ratio="wide" className="h-40 w-full rounded-none border-x-0 border-t-0" />
                  </CardHeader>
                  <CardContent className="space-y-4 p-5">
                    <CardTitle className="flex items-start justify-between gap-4 text-xl">
                      <span>{displayTitle}</span>
                      {card.href ? <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-foreground" /> : null}
                    </CardTitle>
                    <p className="text-sm leading-6 text-muted-foreground">{cardBodyText(card, title, index)}</p>
                  </CardContent>
                </Card>
              );

              if (!card.href) {
                return (
                  <div key={cardKey}>
                    {cardMarkup}
                  </div>
                );
              }

              return (
                <Link
                  key={cardKey}
                  href={card.href}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                  aria-label={displayTitle}
                >
                  {cardMarkup}
                </Link>
              );
            })}
          </div>
        ) : null}

        {cta && !isDocumentList ? (
          <Button asChild variant={cta.variant ?? "default"}>
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        ) : null}
      </div>
    </section>
  );
}
