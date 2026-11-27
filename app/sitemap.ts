import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { vehicles, MODEL_YEARS, modelPagePath } from "@/lib/vehicles";

// Real last-significant-change dates per route (content edits, not the
// generation date). Blog dates come from each post's publish/modify data;
// core and model pages were materially updated on 2026-11-27 (verdict-aware
// savings blocks, complete rules checklist, Vehicle schema).
const LASTMOD: Record<string, string> = {
  "": "2026-11-27",
  "/vin-check": "2026-11-27",
  "/calculator": "2026-11-27",
  "/is-car-loan-interest-tax-deductible": "2026-11-02",
  "/faq": "2026-11-02",
  "/models": "2026-11-27",
  "/privacy-policy": "2026-11-02",
  "/contact": "2026-11-02",
  "/about": "2026-11-27",
  "/blog": "2026-11-27",
  "/blog/obbba-new-tax-deductions-2026": "2026-11-02",
  "/blog/car-loan-interest-deduction-vs-ev-tax-credit": "2026-11-02",
  "/blog/can-you-write-off-car-loan-interest": "2026-11-02",
  "/blog/irs-final-rules-car-loan-interest-deduction": "2026-11-02",
  "/blog/irs-guidance-car-loan-interest-deduction": "2026-11-27",
  "/blog/how-to-claim-car-loan-interest-deduction": "2026-11-02",
  "/blog/car-loan-interest-deduction-self-employed": "2026-11-02",
  "/blog/which-cars-qualify-for-car-loan-interest-deduction": "2026-11-02",
  "/blog/does-leasing-a-car-qualify-for-tax-deduction": "2026-11-02",
  "/blog/car-loan-interest-deduction-income-limits": "2026-11-02",
  "/glossary": "2026-11-02",
  "/terms-of-use": "2026-11-02",
};
const MODEL_LASTMOD = "2026-11-27";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/vin-check",
    "/calculator",
    "/is-car-loan-interest-tax-deductible",
    "/faq",
    "/models",
    "/privacy-policy",
    "/contact",
    "/about",
    "/blog",
    "/blog/obbba-new-tax-deductions-2026",
    "/blog/car-loan-interest-deduction-vs-ev-tax-credit",
    "/blog/can-you-write-off-car-loan-interest",
    "/blog/irs-final-rules-car-loan-interest-deduction",
    "/blog/irs-guidance-car-loan-interest-deduction",
    "/blog/how-to-claim-car-loan-interest-deduction",
    "/blog/car-loan-interest-deduction-self-employed",
    "/blog/which-cars-qualify-for-car-loan-interest-deduction",
    "/blog/does-leasing-a-car-qualify-for-tax-deduction",
    "/blog/car-loan-interest-deduction-income-limits",
    "/glossary",
    "/terms-of-use",
  ];

  const entries: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: LASTMOD[p] ? new Date(LASTMOD[p]) : undefined,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority:
      p === ""
        ? 1
        : p === "/privacy-policy" || p === "/contact" || p === "/terms-of-use"
          ? 0.5
          : p.startsWith("/blog/")
            ? 0.9
            : 0.8,
  }));

  for (const v of vehicles) {
    for (const year of MODEL_YEARS) {
      entries.push({
        url: `${siteUrl}${modelPagePath(v, year)}`,
        lastModified: new Date(MODEL_LASTMOD),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
