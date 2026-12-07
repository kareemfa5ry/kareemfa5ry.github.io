// Kareem's headline text: tagline, profile paragraph and the stats, availability. The one home for the page header
// and profile section; collection entries (src/content/) hold the rest of the CV.
export interface Stat {
  /** The number as displayed, e.g. "68M". */
  value: string;
  /** What the number counts. */
  label: string;
}

export const TAGLINE =
  "Senior Data Analyst and Revenue Manager · 15 years in airlines, almost 9 of them in revenue management and pricing";

export const PROFILE_SUMMARY =
  "Data analyst in the travel industry, with 15 years in airlines, almost 9 of them in revenue management and " +
  "pricing. I build the full path from raw system files to a business decision: SQL and Python data pipelines, " +
  "Power BI dashboards, forecasts, customer segmentation and statistical tests. I find money that is being lost, " +
  "such as uncollected penalties, unbilled extra baggage and partners breaking contract rules, and I train " +
  "commercial teams to use AI in their daily work.";

export const STATS: readonly Stat[] = [
  { value: "3×", label: "January revenue, year on year, USD 1.6M → 5.0M" },
  { value: "USD 1.5M", label: "refund backlog cleared, ~60% without cash" },
  { value: "95%", label: "of audit breach cases accepted by Finance" },
  { value: "68.46M", label: "unique raw operational log records normalized" },
];

/** The first three STATS, the outcome numbers the hero shows. */
export const HERO_STATS = STATS.slice(0, 3);

/** Short labels of facts the hero shows as badges. Pages show these plus AVAILABILITY_DETAILS. */
export const AVAILABILITY_BADGES: readonly string[] = [
  "Open to work",
  "Onsite, hybrid or remote",
  "Open to relocation",
];

/** The availability sentences the badges do not already say; pages show these beside the badges. */
export const AVAILABILITY_DETAILS: readonly string[] = [
  "Open to full-time, part-time, contract and consulting roles.",
  "Roles: revenue or analytics management, senior analyst, AI enablement, consultant.",
];

/** The full availability list for machine-readable outputs (llms.txt, the chatbot). */
export const AVAILABILITY: readonly string[] = [
  ...AVAILABILITY_DETAILS,
  "Onsite, hybrid or remote. Based in Cairo, Egypt and open to relocation.",
];
