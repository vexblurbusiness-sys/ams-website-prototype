import Link from "next/link";
import type { NavItem } from "@/content";

type SiteFooterProps = {
  navigation: NavItem[];
  footerLinks: NavItem[];
  socialLinks: NavItem[];
  friendLinks: NavItem[];
  brandShortName: string;
  brandName: string;
  descriptor: string;
  footerSummary: string;
  footerGroups: {
    pages: string;
    support: string;
    compliance: string;
    social: string;
    friends: string;
  };
};

export function SiteFooter({
  navigation,
  footerLinks,
  socialLinks,
  friendLinks,
  brandShortName,
  brandName,
  descriptor,
  footerSummary,
  footerGroups,
}: SiteFooterProps) {
  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container grid gap-10 py-12 md:grid-cols-[1fr_2.2fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-base font-bold text-accent-foreground">
              {brandShortName}
            </span>
            <div>
              <p className="font-semibold">{brandName}</p>
              {descriptor ? <p className="text-sm text-primary-foreground/72">{descriptor}</p> : null}
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-primary-foreground/72">{footerSummary}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">{footerGroups.pages}</h2>
            <div className="mt-4 grid gap-2">
              {navigation.slice(0, 6).map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-primary-foreground/78 hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">{footerGroups.support}</h2>
            <div className="mt-4 grid gap-2">
              {navigation.slice(6).map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-primary-foreground/78 hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">{footerGroups.compliance}</h2>
            <div className="mt-4 grid gap-2">
              {footerLinks.map((item) =>
                item.href === "#" ? (
                  <span key={item.label} className="text-sm text-primary-foreground/60">
                    {item.label}
                  </span>
                ) : (
                  <Link key={item.label} href={item.href} className="text-sm text-primary-foreground/78 hover:text-white">
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">{footerGroups.social}</h2>
            <div className="mt-4 grid gap-2">
              {socialLinks.map((item) => (
                <Link key={item.label} href={item.href} className="text-sm text-primary-foreground/78 hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">{footerGroups.friends}</h2>
            <div className="mt-4 grid gap-2">
              {friendLinks.map((item) =>
                item.href === "#" ? (
                  <span key={item.label} className="text-sm text-primary-foreground/60">
                    {item.label}
                  </span>
                ) : (
                  <Link key={item.label} href={item.href} className="text-sm text-primary-foreground/78 hover:text-white">
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
