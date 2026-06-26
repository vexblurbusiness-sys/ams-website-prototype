import Link from "next/link";
import type { Cta } from "@/content";
import { Button } from "@/components/ui/button";
import { ctaBodyText, displayTitleText } from "@/content/display-copy";

type CTASectionProps = {
  title: string;
  body?: string;
  note?: string;
  cta?: Cta;
};

export function CTASection({ title, cta }: CTASectionProps) {
  return (
    <section className="section-shell">
      <div className="mx-auto max-w-6xl border border-foreground bg-card px-6 py-7 shadow-sm md:px-8 md:py-8 lg:px-10">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold leading-tight md:text-3xl">{displayTitleText(title)}</h2>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">{ctaBodyText()}</p>
          </div>
          {cta ? (
            <div className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <Button asChild variant={cta.variant ?? "accent"} size="lg" className="w-full min-w-40 md:w-auto">
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
