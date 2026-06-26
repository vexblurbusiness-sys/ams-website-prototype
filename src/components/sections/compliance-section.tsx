import Link from "next/link";
import type { Cta } from "@/content";
import { Button } from "@/components/ui/button";
import { SectionIntro } from "./section-intro";

type ComplianceSectionProps = {
  title: string;
  body?: string;
  note?: string;
  links?: Cta[];
};

export function ComplianceSection({ title, note, links = [] }: ComplianceSectionProps) {
  return (
    <section className="section-shell">
      <div className="space-y-8 border-y-2 py-8">
        <SectionIntro title={title} note={note} />
        <div className="flex flex-wrap gap-3">
          {links.map((link) =>
            link.href === "#" ? (
              <Button key={link.label} type="button" variant={link.variant ?? "outline"} disabled>
                {link.label}
              </Button>
            ) : (
              <Button key={link.label} asChild variant={link.variant ?? "outline"}>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
