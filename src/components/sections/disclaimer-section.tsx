import { AlertCircle } from "lucide-react";
import { disclaimerBodyText, displayTitleText } from "@/content/display-copy";

type DisclaimerSectionProps = {
  title: string;
  body?: string;
  note?: string;
};

export function DisclaimerSection({ title, body }: DisclaimerSectionProps) {
  return (
    <section className="container pb-14">
      <div className="flex gap-4 rounded-md border-2 border-dashed bg-muted p-5 text-sm leading-7 text-muted-foreground">
        <AlertCircle className="mt-1 h-5 w-5 shrink-0 text-secondary" />
        <div className="w-full">
          <h2 className="font-semibold text-foreground">{displayTitleText(title)}</h2>
          <p className="mt-3">{disclaimerBodyText(body)}</p>
        </div>
      </div>
    </section>
  );
}
