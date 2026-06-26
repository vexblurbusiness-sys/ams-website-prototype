import { displayTitleText } from "@/content/display-copy";

type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  body?: string;
  note?: string;
};

export function SectionIntro({ eyebrow, title, description }: SectionIntroProps) {
  return (
    <div className="section-heading">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="text-3xl font-semibold tracking-normal text-foreground md:text-4xl">{displayTitleText(title)}</h2>
      {description ? <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{description}</p> : null}
    </div>
  );
}
