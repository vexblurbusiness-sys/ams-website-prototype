import type { ContentCard } from "@/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { displayTitleText, rateBodyText, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type RateSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  cards?: ContentCard[];
};

export function RateSection({ sectionId, title, note, cards = [] }: RateSectionProps) {
  return (
    <section className="section-shell">
      <div className="space-y-10">
        <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
        <div className="grid gap-5 min-[520px]:grid-cols-2">
          {cards.map((card) => (
            <Card key={card.title} className="border-2 shadow-none">
              <CardHeader className="border-b-2 bg-muted/60">
                <CardTitle className="text-2xl">{displayTitleText(card.title)}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-5">
                <div className="space-y-3">
                  <div className="grid grid-cols-[1fr_1.15fr] items-center gap-3">
                    <span className="text-sm font-semibold">Rate placeholder</span>
                    <div className="rounded-sm border-2 border-dashed border-border bg-muted px-4 py-3 text-sm font-semibold text-muted-foreground">
                      Value placeholder
                    </div>
                  </div>
                  <div className="grid grid-cols-[1fr_1.15fr] items-center gap-3">
                    <span className="text-sm font-semibold">Comparison placeholder</span>
                    <div className="rounded-sm border-2 border-dashed border-border bg-muted px-4 py-3 text-sm font-semibold text-muted-foreground">
                      Value placeholder
                    </div>
                  </div>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{rateBodyText()}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
