export type Cta = {
  label: string;
  href: string;
  variant?: "default" | "secondary" | "accent" | "outline" | "ghost" | "link";
};

export type ContentCard = {
  title: string;
  body?: string;
  href?: string;
  note?: string;
  meta?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FormField = {
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  note?: string;
};

export type PageSection = {
  type:
    | "hero"
    | "copy"
    | "cards"
    | "rates"
    | "process"
    | "calculator"
    | "faq"
    | "cta"
    | "disclaimer"
    | "branches"
    | "articles"
    | "contact"
    | "compliance"
    | "social";
  id: string;
  title: string;
  eyebrow?: string;
  body?: string;
  note?: string;
  cta?: Cta;
  secondaryCta?: Cta;
  cards?: ContentCard[];
  items?: string[];
  faqs?: FaqItem[];
  fields?: FormField[];
  links?: Cta[];
};

export type PageMeta = {
  title: string;
  subtitle: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
};

export type PageContent = {
  meta: PageMeta;
  sections: PageSection[];
  sourceSheet: string;
  sourceNotes?: string[];
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};
