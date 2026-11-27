import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import JsonLd from "@/components/JsonLd";
import { brand, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Car Loan Interest Deduction Guides & News",
  description:
    "Guides and IRS news on the car loan interest tax deduction: how to claim it, income limits, final rules, which cars qualify, and leasing and self-employed rules.",
  alternates: { canonical: `${siteUrl}/blog` },
  openGraph: {
    title: `Guides & news | ${brand}`,
    description:
      "Guides and IRS news on the car loan interest tax deduction (OBBBA §70203).",
    url: `${siteUrl}/blog`,
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630 }],
  },
};

const posts = [
  {
    slug: "irs-guidance-car-loan-interest-deduction",
    title: "IRS Car Loan Deduction Guidance: Credit Unions Ask 10 Questions",
    date: "2026-11-27",
    blurb:
      "America's Credit Unions asked the IRS to clear up 10 open questions about the deduction, with answers requested by 30 November 2026.",
  },
  {
    slug: "car-loan-interest-deduction-income-limits",
    title: "Car Loan Interest Deduction Income Limits (2026)",
    date: "2026-10-26",
    blurb:
      "The MAGI phase-out explained: $100,000 / $200,000 thresholds, the $200-per-$1,000 reduction, and where the deduction disappears.",
  },
  {
    slug: "does-leasing-a-car-qualify-for-tax-deduction",
    title: "Does Leasing a Car Qualify for the Tax Deduction?",
    date: "2026-10-26",
    blurb: "Leases fail the ownership rule — here is why, and what lessees can and cannot claim instead.",
  },
  {
    slug: "car-loan-interest-deduction-self-employed",
    title: "Car Loan Interest Deduction for the Self-Employed",
    date: "2026-10-20",
    blurb:
      "How the new deduction interacts with business-use vehicle deductions when you work for yourself.",
  },
  {
    slug: "how-to-claim-car-loan-interest-deduction",
    title: "How to Claim the Car Loan Interest Deduction",
    date: "2026-10-20",
    blurb:
      "Step by step on Schedule 1-A, Part IV: the interest figure, the mandatory VIN, and Form 1098-VLI.",
  },
  {
    slug: "which-cars-qualify-for-car-loan-interest-deduction",
    title: "Which Cars Qualify for the Car Loan Interest Deduction?",
    date: "2026-10-20",
    blurb: "The qualifying, failing, and check-your-VIN model lists for 2025 and 2026, with the assembly rule explained.",
  },
  {
    slug: "irs-final-rules-car-loan-interest-deduction",
    title: "Car Loan Interest Deduction: IRS Final Rules (2026)",
    date: "2026-10-18",
    blurb:
      "What T.D. 10054 settled: negative equity, refinances, first liens, and the rest of the final regulations.",
  },
  {
    slug: "can-you-write-off-car-loan-interest",
    title: "Can You Write Off Car Loan Interest? (2026 Rules)",
    date: "2026-10-10",
    blurb: "Yes — within limits. The write-off rules, the cap, and the mistakes that get it denied.",
  },
  {
    slug: "car-loan-interest-deduction-vs-ev-tax-credit",
    title: "Car Loan Interest Deduction vs EV Tax Credit (2026)",
    date: "2026-10-10",
    blurb: "The EV credit is gone and the loan-interest deduction is here. Compare the two and see which saved more.",
  },
  {
    slug: "obbba-new-tax-deductions-2026",
    title: "The 4 New OBBBA Tax Deductions for 2026",
    date: "2026-10-10",
    blurb:
      "Car loan interest is one of four new OBBBA deductions. A plain-English tour of all four and who each one helps.",
  },
];

export default function BlogIndexPage() {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
        Guides &amp; news
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
        Car loan interest deduction guides
      </h1>
      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-neutral-600">
        Plain-English guides and IRS news on the car loan interest tax
        deduction — how to claim it, who qualifies, and what changed in the
        final regulations.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug} className="card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              {new Date(`${p.date}T00:00:00`).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h2 className="mt-2 font-semibold leading-snug text-neutral-900">
              <Link href={`/blog/${p.slug}`} className="hover:text-emerald-800">
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.blurb}</p>
            <Link
              href={`/blog/${p.slug}`}
              className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Read the guide →
            </Link>
          </li>
        ))}
      </ul>

      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: siteUrl },
          { name: "Guides & news", item: `${siteUrl}/blog` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${siteUrl}/blog`,
          url: `${siteUrl}/blog`,
          name: "Car Loan Interest Deduction Guides & News",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: posts.length,
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: `${siteUrl}/blog/${p.slug}`,
            })),
          },
        }}
      />
    </article>
  );
}
