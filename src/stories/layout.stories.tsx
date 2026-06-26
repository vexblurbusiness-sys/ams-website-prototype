import type { Meta, StoryObj } from "@storybook/react";
import { footerFriendLinks, footerLinks, footerSocialLinks, navigation, siteChrome } from "@/content";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const meta: Meta = {
  title: "Layout/Site Chrome",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Header: StoryObj = {
  render: () => (
    <SiteHeader
      navigation={navigation}
      brandShortName={siteChrome.brandShortName}
      brandName={siteChrome.brandName}
      descriptor={siteChrome.descriptor}
      cta={siteChrome.headerCta}
    />
  ),
};

export const Footer: StoryObj = {
  render: () => (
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
  ),
};
