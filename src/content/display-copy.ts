import type { ContentCard, FaqItem } from "./types";

const placeholderFaqs: FaqItem[] = Array.from({ length: 7 }, (_, index) => ({
  question: `FAQ question placeholder ${String(index + 1).padStart(2, "0")}`,
  answer: "FAQ answer placeholder text. Replace this with approved final copy later.",
}));

export type FaqCategoryId =
  | "home-loan"
  | "construction-loan"
  | "smsf-loan"
  | "commercial-loan"
  | "asset-loan"
  | "first-home-buyer"
  | "refinance-investors"
  | "self-employed-borrowers"
  | "overseas-income-borrowers";

export const faqCategories: Array<{ id: FaqCategoryId; label: string; summary: string }> = [
  { id: "home-loan", label: "Home Loan", summary: "FAQ placeholder group." },
  { id: "construction-loan", label: "Construction Loan", summary: "FAQ placeholder group." },
  { id: "smsf-loan", label: "SMSF Loan", summary: "FAQ placeholder group." },
  { id: "commercial-loan", label: "Commercial Loan", summary: "FAQ placeholder group." },
  { id: "asset-loan", label: "Asset Loan", summary: "FAQ placeholder group." },
  { id: "first-home-buyer", label: "First Home Buyer / purchasing", summary: "FAQ placeholder group." },
  { id: "refinance-investors", label: "Refinance (investors)", summary: "FAQ placeholder group." },
  { id: "self-employed-borrowers", label: "Self-Employed Borrowers", summary: "FAQ placeholder group." },
  { id: "overseas-income-borrowers", label: "Overseas Income Borrowers", summary: "FAQ placeholder group." },
];

export function faqItemsForCategory(categoryId: FaqCategoryId) {
  const category = faqCategories.find((item) => item.id === categoryId);

  return placeholderFaqs.map((faq, index) => ({
    question: `${category?.label ?? "FAQ"} question placeholder ${String(index + 1).padStart(2, "0")}`,
    answer: faq.answer,
  }));
}

export function displayTitleText(title: string) {
  if (title === "contact form") return "Contact Form";
  if (title === "Contact us" || title === "Talk to us") return "Contact Us";
  if (title === "Testmonials") return "Testimonials";
  return title.replace("Testmonials", "Testimonials");
}

export function calculatorLabelText(item: string) {
  const normalized = item.toLowerCase();

  if (normalized.includes("repayment")) return "Repayment Calculator";
  if (normalized.includes("borrowing capacity")) return "Borrowing Capacity Calculator";
  if (normalized.includes("deposite") || normalized.includes("deposit") || normalized.includes("lmi") || normalized.includes("lvr")) {
    return "Deposit Requirement (LMI / LVR)";
  }

  return displayTitleText(item);
}

export function calculatorDisclaimerText() {
  return "Calculator disclaimer placeholder text. Replace this with approved compliance copy later.";
}

export function formFieldLabelText(label: string) {
  const normalized = label.toLowerCase();

  if (label.includes("瀛楁") || normalized.includes("name")) return "Full Name";
  if (normalized.includes("email")) return "Email";
  if (normalized.includes("phone") || normalized.includes("tel")) return "Phone";
  if (normalized.includes("loan") || label.includes("璐锋") || label.includes("璨告")) return "Loan Type";
  if (label.includes("鍜ㄨ") || label.includes("璜") || normalized.includes("message")) return "Enquiry Details";
  return displayTitleText(label);
}

export function cardBodyText(_card: ContentCard, _sectionTitle: string, index: number) {
  return `Card copy placeholder ${String(index + 1).padStart(2, "0")}. Replace this with approved final copy later.`;
}

export function expandedCardTitle(index: number, sectionId?: string, sectionTitle?: string) {
  if (sectionId === "testimonials" || sectionTitle?.includes("Testimonials") || sectionTitle?.includes("璇勪环") || sectionTitle?.includes("妗堜緥")) {
    return `Customer scenario ${index + 1}`;
  }

  if (sectionId === "why-ams" || sectionTitle?.includes("Why AMS")) {
    return `Service strength ${index + 1}`;
  }

  if (sectionId === "partners") {
    return `Partner logo ${index + 1}`;
  }

  return `Placeholder item ${index + 1}`;
}

export function cardTitleText(card: ContentCard, sectionId: string | undefined, sectionTitle: string, index: number) {
  const rawTitle = card.title.trim();
  const isInternalPlaceholder =
    rawTitle.includes("寰呯‘璁?") ||
    rawTitle.includes("寰呰ˉ鍏?") ||
    rawTitle.includes("鍗犱綅") ||
    rawTitle.toLowerCase().includes("placeholder");

  if (isInternalPlaceholder) return expandedCardTitle(index, sectionId, sectionTitle);
  return rawTitle;
}

export function processStepText(_item: string, index: number) {
  return `Process step placeholder ${String(index + 1).padStart(2, "0")}. Replace this with approved final copy later.`;
}

export function expandedFaq(index: number) {
  return placeholderFaqs[index % placeholderFaqs.length];
}

export function faqAnswerText(_faq: FaqItem, index: number) {
  return expandedFaq(index).answer;
}

export function faqQuestionText(_faq: FaqItem, index: number) {
  return expandedFaq(index).question;
}

export function listingBodyText(variant: "branches" | "articles" | "social", index: number) {
  if (variant === "branches") return `Branch copy placeholder ${String(index + 1).padStart(2, "0")}.`;
  if (variant === "articles") return `Article summary placeholder ${String(index + 1).padStart(2, "0")}.`;
  return `Social channel placeholder ${String(index + 1).padStart(2, "0")}.`;
}

export function listingTitleText(variant: "branches" | "articles" | "social", index: number, isFeatured = false) {
  if (variant === "branches") return `Branch location ${index + 1}`;
  if (variant === "articles") return isFeatured ? `Featured article ${index + 1}` : `Article topic ${index + 1}`;
  return `Social channel ${index + 1}`;
}

export function calculatorResultText(item: string) {
  return [`${item} result placeholder`, "Result explanation placeholder text.", "Assumption placeholder text."];
}

export function rateBodyText() {
  return "Rate copy placeholder text. Replace this with approved final copy later.";
}

export function ctaBodyText() {
  return "CTA supporting placeholder text.";
}

export function disclaimerBodyText(_body?: string) {
  return "Disclaimer placeholder text. Replace this with approved compliance copy later.";
}

export function copySectionText(_sectionId?: string, _title?: string) {
  return "Section body placeholder text. Replace this with approved final copy later.";
}

export function sectionIntroText(sectionId?: string, _title?: string) {
  if (sectionId === "faq-list") return "Category placeholder controls switch the FAQ placeholder list.";
  return "Intro placeholder text. Replace this with approved final copy later.";
}
