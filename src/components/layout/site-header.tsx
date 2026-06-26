"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import type { NavItem } from "@/content";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  navigation: NavItem[];
  brandShortName: string;
  brandName: string;
  descriptor: string;
  cta: {
    label: string;
    href: string;
    variant?: "default" | "secondary" | "accent" | "outline" | "ghost" | "link";
  };
};

export function SiteHeader({ navigation, brandShortName, brandName, descriptor, cta }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/92 backdrop-blur">
      <div className="container flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="AMS home">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-base font-bold text-primary-foreground">
            {brandShortName}
          </span>
          <span className="hidden text-sm font-semibold leading-tight text-foreground sm:block">
            {brandName}
            {descriptor ? <span className="block text-xs font-medium text-muted-foreground">{descriptor}</span> : null}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className={cn(
                  "inline-flex h-10 items-center rounded-md px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  item.children && "pr-4",
                )}
              >
                {item.label}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-0 top-full min-w-64 translate-y-2 rounded-lg border bg-card p-2 opacity-0 shadow-soft transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant={cta.variant ?? "accent"}>
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button className="lg:hidden" variant="outline" size="icon" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>AMS navigation</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 space-y-5" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <div key={item.href}>
                  <Link href={item.href} className="block text-base font-semibold">
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="mt-3 space-y-2 border-l pl-4">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="block text-sm text-muted-foreground">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <Button asChild className="w-full" variant={cta.variant ?? "accent"}>
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
