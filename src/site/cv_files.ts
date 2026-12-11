// The published CV PDFs (public/assets/cv/) and how each is generated (cv/*.tex): the one home for their titles,
// descriptions, paths, headlines and the ordered project and skill ids each CV shows.
import type { CvId } from "./bullets";

export interface CvFile {
  id: CvId;
  /** Name at the top of the CV; FULL_NAME (src/site/contact.ts) when unset. LEGAL_NAME stays in contact.ts. */
  name?: string;
  title: string;
  blurb: string;
  href: string;
  /** Second line of the CV header. */
  headline: string;
  /** Replaces PROFILE_SUMMARY in this CV when set. */
  summary?: string;
  /** Project ids (file names in src/content/projects/), in the order shown. */
  projects: readonly string[];
  /** Skill group ids (file names in src/content/skills/), in the order shown. */
  skills: readonly string[];
  /** Title of the skills table; "Core skills & technical stack" when unset. */
  skillsTitle?: string;
  /** Exact phrases of the summary, role notes and bullets the PDF shows in bold dark gold; each must match. */
  highlights: readonly string[];
}

export const CV_FILES: readonly CvFile[] = [
  {
    id: "sda",
    title: "Senior Data Analyst",
    blurb: "Data pipelines, BI, forecasting and statistical analysis.",
    href: "/assets/cv/Kareem_Fakhry_CV_Senior_Data_Analyst.pdf",
    headline: "Senior Data Analyst | Revenue, Pricing and Operations Analytics | SQL · Python · Power BI",
    projects: [
      "daily-revenue-pipeline",
      "operational-log-parser",
      "customer-route-analytics-power-bi",
      "revenue-audit-engine",
      "competitor-price-tracker",
    ],
    skills: ["sql-and-databases", "bi-and-reporting", "statistics-and-analysis", "programming", "ai", "source-systems"],
    highlights: [
      // summary, consultant role
      "15 years in airlines",
      "SQL and Python data pipelines",
      "Power BI dashboards",
      "daily forecasting pipeline",
      // Nesma Airlines
      "from one person to five",
      "automated daily report",
      "136-field transaction table",
      "within 1.8% of actual monthly revenue",
      "revenue tripled from USD 1.6 million to USD 5.0 million",
      // Nile Air
      "Amadeus Altéa implementation",
      "hybrid (Q) forecasts",
      "Segment RM dashboards",
      "fix its data-quality problems",
      "network and revenue data warehouse in SQL and Excel",
      // Air Arabia
      "16 revenue streams",
      "8.4 million passengers",
      // projects
      "17 stages",
      "about 9 minutes",
      "every flight departing in the next 14 days",
      "68 million raw airline operational log records",
      "11 million ticket events",
      "Matched 99% of 939,000 checked bags",
      "about 660 times faster",
      "193 automated tests",
      "significance tests on sampled routes",
      "38 standard breach categories",
      "1,305 breaches across 170 sales partners",
      "USD 108,000 in avoidable GDS fees",
      "emailed automatically every day",
    ],
  },
  {
    id: "rpm",
    title: "Revenue and Pricing Manager",
    blurb: "Pricing, capacity, distribution and revenue assurance.",
    href: "/assets/cv/Kareem_Fakhry_CV_Revenue_Pricing_Manager.pdf",
    headline: "Revenue and Pricing Manager | Pricing · Capacity · Demand Forecasting · Revenue Assurance",
    summary:
      "Revenue manager with 15 years in airlines, almost 9 of them in revenue management and pricing. Covers pricing, capacity, distribution and network planning, with the data skills to build the tools behind each decision. Restarted the commercial side of a grounded airline, cleared a USD 1.5 million refund backlog before sales reopened, and built the team, reports, forecasts and audits from nothing. Works closely with sales, finance, operations and technology partners.",
    projects: ["competitor-price-tracker", "revenue-audit-engine", "operational-log-parser"],
    skills: [
      "revenue-management",
      "revenue-assurance",
      "commercial",
      "sql-and-databases",
      "bi-and-reporting",
      "statistics-and-analysis",
      "source-systems",
      "leadership",
    ],
    skillsTitle: "Core skills & revenue optimization stack",
    highlights: [
      // summary, consultant role
      "15 years in airlines",
      "Restarted the commercial side of a grounded airline",
      "USD 1.5 million refund backlog",
      "paid AI programme for the commercial department",
      // Nesma Airlines
      "from one person to five",
      "Restarted the revenue department in two to three months",
      "USD 1.5 million customer refund backlog",
      "within 1.8% of actual monthly revenue",
      "from about 60% to about 20%",
      "revenue tripled from USD 1.6 million to USD 5.0 million",
      "average fare up 37%",
      "from 71% to 81%",
      // Nile Air
      "Led six route controllers and yield executives",
      "repriced the full route network",
      "Brought fare filing in-house",
      "interline agreements",
      "codeshare agreements",
      "Amadeus Altéa implementation",
      "Displacement-Adjusted Virtual Nesting (DAVN)",
      "Revenue Opportunity Monitoring",
      "cutting seat spoilage",
      "three-year outsourced revenue audit",
      // Air Arabia
      "Jordan base launch",
      "all contracted Umrah group bookings",
      // projects
      "90 days ahead",
      "1,305 breaches across 170 sales partners",
      "about 95% of the cases submitted",
      "USD 108,000 in avoidable GDS fees",
      "Matched 99% of 939,000 checked bags",
      "40,981 paid extra-baggage records",
    ],
  },
];
