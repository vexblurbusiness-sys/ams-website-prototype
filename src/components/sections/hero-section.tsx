import Link from "next/link";
import type { Cta, PageMeta } from "@/content";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

type HeroSectionProps = {
  meta: PageMeta;
  sectionTitle: string;
  cta?: Cta;
  secondaryCta?: Cta;
};

export function HeroSection({ meta, cta }: HeroSectionProps) {
  const fallbackCta: Cta | undefined =
    meta.path === "/contact-us" ? { label: "Contact form", href: "#contact-form", variant: "default" } : undefined;
  const primaryCta = cta ?? fallbackCta;

  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden border-b bg-muted">
      <div className="absolute inset-0" aria-hidden="true">
        <ImagePlaceholder ratio="banner" className="h-full w-full rounded-none border-0" />
        <div className="absolute inset-0 bg-background/42" />
        {meta.path === "/branches" ? (
          <div className="absolute right-6 top-6 border-2 bg-background/90 px-4 py-2 text-sm font-semibold">
            此处使用原网站 branches 示意图片
          </div>
        ) : null}
      </div>

      <div className="container relative flex min-h-[calc(100vh-5rem)] items-center py-12">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl font-semibold tracking-normal text-foreground md:text-7xl">{meta.title}</h1>
          <p className="max-w-2xl text-xl leading-8 text-foreground/72">{meta.subtitle}</p>
          <div className="pt-2">
            {primaryCta ? (
              <Button asChild variant={primaryCta.variant ?? "default"} size="lg">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
