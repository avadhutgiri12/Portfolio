// Pricing for /business/pricing.
//
// NOTE: every price below is a PLACEHOLDER. Change `price` (and anything else)
// here and the cards and the "View more" popups update together.
//
// Each row has a `short` line (shown on the card) and a `full` line (shown in
// the popup, labelled with `label`). Keep the rows in the same order for every
// plan so the popups read the same way.

export type PricingRow = {
  /** Label used in the popup, e.g. "Pages". */
  label: string;
  /** Short line for the card checklist. */
  short: string;
  /** Full wording for the popup. */
  full: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  /** Starting price, shown as-is. PLACEHOLDER. */
  price: string;
  /** Shown before the price. */
  priceNote: string;
  rows: PricingRow[];
};

export const PRICING_HEAD = {
  eyebrow: "Pricing",
  title: "Simple plans for",
  mark: "real businesses",
  lead: "Three starting points. Every project is scoped with you first, so the final quote fits what you actually need.",
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "landing",
    name: "Landing Pages & Portfolios",
    price: "₹4,999", // placeholder
    priceNote: "Starting at",
    rows: [
      { label: "Price", short: "From ₹4,999", full: "₹4,999 (starting at)" },
      { label: "Pages", short: "1 to 3 pages", full: "1 to 3 pages" },
      { label: "UI/UX", short: "Custom, mobile-first design", full: "Custom design, mobile-first" },
      { label: "Animations", short: "Subtle scroll and hover", full: "Subtle scroll and hover animations" },
      { label: "Contact section", short: "Basic contact form", full: "Basic contact form" },
      { label: "SEO", short: "Basic SEO", full: "Basic SEO" },
      { label: "Revisions", short: "2 revisions", full: "2 rounds of revisions" },
      { label: "Maintenance", short: "1 month free maintenance", full: "1 month of free maintenance" },
    ],
  },
  {
    id: "business",
    name: "Business Websites",
    price: "₹14,999", // placeholder
    priceNote: "Starting at",
    rows: [
      { label: "Price", short: "From ₹14,999", full: "₹14,999 (starting at)" },
      { label: "Pages", short: "Up to 8 pages", full: "Up to 8 pages" },
      { label: "UI/UX", short: "Custom design system", full: "Custom design system" },
      { label: "Animations", short: "Smooth page and section transitions", full: "Smooth page and section transitions" },
      { label: "Contact section", short: "Forms with email delivery", full: "Functional forms with email delivery" },
      { label: "SEO", short: "Advanced SEO", full: "Advanced SEO" },
      { label: "Revisions", short: "3 revisions", full: "3 rounds of revisions" },
      { label: "Maintenance", short: "3 months free maintenance", full: "3 months of free maintenance" },
    ],
  },
  {
    id: "systems",
    name: "Management Systems",
    price: "₹39,999", // placeholder
    priceNote: "Starting at",
    rows: [
      { label: "Price", short: "From ₹39,999", full: "₹39,999 (starting at)" },
      { label: "Pages", short: "Custom: dashboard, admin, modules", full: "Custom (dashboard, admin, modules)" },
      { label: "UI/UX", short: "Workflow-focused app design", full: "Workflow-focused app design" },
      { label: "Animations", short: "Functional micro-interactions", full: "Functional micro-interactions" },
      { label: "Contact section", short: "Forms saved to a database", full: "Functional forms saved to a database" },
      { label: "SEO", short: "Advanced SEO on public pages", full: "Advanced SEO on public pages" },
      { label: "Revisions", short: "4 revisions", full: "4 rounds of revisions" },
      { label: "Maintenance", short: "6 months free maintenance", full: "6 months of free maintenance" },
    ],
  },
];
