import { processStepText, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type ProcessSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  items?: string[];
};

function expandProcess(items: string[], count = 6) {
  const total = Math.max(items.length || count, count);
  return Array.from({ length: total }, (_, index) => `Step Placeholder ${String(index + 1).padStart(2, "0")}`);
}

export function ProcessSection({ sectionId, title, note, items = [] }: ProcessSectionProps) {
  const displayItems = expandProcess(items);
  const gridClass = displayItems.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <section className="section-shell">
      <div className="space-y-10">
        <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
        <ol className={`grid gap-x-6 gap-y-10 md:grid-cols-2 ${gridClass}`}>
          {displayItems.map((item, index) => (
            <li key={`${item}-${index}`} className="relative border-t-2 pt-8">
              <div className="absolute -top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background text-sm font-semibold">
                {index + 1}
              </div>
              <p className="text-lg font-semibold leading-6">{item}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{processStepText(item, index)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
