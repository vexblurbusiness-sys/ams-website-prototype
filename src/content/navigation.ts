import type { NavItem } from "./types";
import { clientScenarioPages } from "./client-scenarios";
import { productPages } from "./products";
import { primaryCta } from "./shared";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products/home-loan",
    children: productPages.map((page) => ({ label: page.meta.title, href: page.meta.path })),
  },
  {
    label: "Solution",
    href: "/our-clients/first-home-buyer-purchasing",
    children: clientScenarioPages.map((page) => ({ label: page.meta.title, href: page.meta.path })),
  },
  { label: "Branches", href: "/branches" },
  { label: "Articles", href: "/articles" },
  { label: "Calculators", href: "/calculators" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact-us" },
];

export const footerLinks: NavItem[] = [
  { label: "Credit Guide", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
];

export const footerSocialLinks: NavItem[] = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "WeChat", href: "#" },
  { label: "TikTok", href: "#" },
];

export const footerFriendLinks: NavItem[] = [
  { label: "Useful Link 01", href: "#" },
  { label: "Useful Link 02", href: "#" },
  { label: "Useful Link 03", href: "#" },
  { label: "Useful Link 04", href: "#" },
];

export const siteChrome = {
  brandShortName: "AMS",
  brandName: "Mortgage & Finance",
  descriptor: "",
  headerCta: primaryCta,
  footerSummary:
    "页脚内容来自统一内容配置。最终合规、隐私和条款文案需要确认后发布。",
  footerGroups: {
    pages: "Pages",
    support: "Support",
    compliance: "Compliance",
    social: "Social",
    friends: "Useful Links",
  },
};
