import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { footerFriendLinks, footerLinks, footerSocialLinks, navigation, siteChrome } from "@/content";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: {
    default: "AMS Website",
    template: "%s | AMS Website",
  },
  description: "AMS website structure.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader
          navigation={navigation}
          brandShortName={siteChrome.brandShortName}
          brandName={siteChrome.brandName}
          descriptor={siteChrome.descriptor}
          cta={siteChrome.headerCta}
        />
        {children}
        <SiteFooter
          navigation={navigation}
          footerLinks={footerLinks}
          socialLinks={footerSocialLinks}
          friendLinks={footerFriendLinks}
          brandShortName={siteChrome.brandShortName}
          brandName={siteChrome.brandName}
          descriptor={siteChrome.descriptor}
          footerSummary={siteChrome.footerSummary}
          footerGroups={siteChrome.footerGroups}
        />
      </body>
    </html>
  );
}
