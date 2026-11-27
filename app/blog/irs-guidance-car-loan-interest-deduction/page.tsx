import type { Metadata } from "next";
import Link from "next/link";
import { brand, siteUrl, DISCLAIMER } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Disclaimer from "@/components/Disclaimer";

export const metadata: Metadata = {
  title: "IRS Car Loan Deduction Guidance: Credit Unions Ask 10 Questions",
  description:
    "America's Credit Unions has asked the IRS to clarify 10 open questions on the car loan interest deduction, with answers due by the end of November 2026. What it means for your Form 1098-VLI statement and your claim.",
  alternates: { canonical: `${siteUrl}/blog/irs-guidance-car-loan-interest-deduction` },
  openGraph: {
    title: "Credit Unions Ask IRS 10 Questions on the Car Loan Deduction — Answers Due by 30 November",
    description:
      "The deduction rules are final, but lender reporting on Form 1098-VLI is not settled. What the guidance request means for borrowers.",
    url: `${siteUrl}/blog/irs-guidance-car-loan-interest-deduction`,
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: "What did America's Credit Unions ask the IRS?",
    a: "To clarify 10 open questions about the new car loan interest deduction — mainly how lender reporting on Form 1098-VLI should work — with answers requested by the end of November 2026.",
  },
  {
    q: "Does this change how much I can deduct?",
    a: "No. The deduction stays up to $10,000 a year in qualifying car loan interest for tax years 2025–2028, under the final regulations (T.D. 10054). The questions concern lender reporting, not the size of your deduction.",
  },
  {
    q: "When will I get my Form 1098-VLI statement?",
    a: "If your lender received $600 or more in interest on your qualifying loan, it must send you the statement by 31 January 2027.",
  },
  {
    q: "Has the IRS answered yet?",
    a: "Not as of publication. The answers were requested by the end of November 2026; we will update this article when the IRS responds.",
  },
];

const sections = [
  {
    h: "1. Why lenders are the ones asking",
    body: [
      "Under the final regulations (T.D. 10054, effective 9 November 2026), the deduction runs on lender paperwork. If a lender received $600 or more in interest on your qualifying car loan, it must report that interest on the new Form 1098-VLI — and it must send you, the borrower, a statement by 31 January 2027.",
      "That puts lenders on the hook for getting the details exactly right, for millions of loans, in the first year of a brand-new form. The credit unions' letter asks the IRS to clear up 10 open questions before that reporting begins in earnest — because once statements go out in January, errors are much harder to fix.",
    ],
  },
  {
    h: "2. What does not change for you",
    body: [
      "The deduction itself is settled law, and the guidance request does not reopen it. You may deduct up to $10,000 a year in interest on a qualifying car loan (OBBBA §70203), for tax years 2025–2028.",
      "Your vehicle must pass all 4 rules: new, final assembly in the United States, personal use, and a loan originated after 31 December 2024. The cap phases out by $200 for every $1,000 of income above $100,000 ($200,000 for joint filers) and disappears at $150,000 ($250,000 joint). It is an above-the-line deduction — no itemizing needed. Whatever the IRS answers, those numbers stay the same.",
    ],
  },
  {
    h: "3. What the answers will decide",
    body: [
      "The open questions are about reporting — exactly what your lender must put on your Form 1098-VLI statement, and how. That matters to you for one practical reason: the statement is what you claim from. If lenders report inconsistently, borrowers with identical loans could end up with very different paperwork.",
      "That is why the end-of-November deadline matters. Answers in November give lenders time to prepare accurate statements before the 31 January 2027 mailing deadline. Answers in January would not.",
    ],
  },
  {
    h: "4. This deduction is already big",
    body: [
      "The guidance fight is happening because the deduction is no small niche. In its first filing season, 1.4 million filers claimed it on their 2025 returns — $2.6 billion in total claimed, about $1,857 on average. And 62% of those filers earned under $100,000, which is exactly the borrower base credit unions serve. (The $2.6 billion is the total deduction claimed, not tax saved.)",
    ],
  },
  {
    h: "5. What to do now",
    body: [
      "You do not need to wait for the IRS reply to get ready. First, check your vehicle qualifies — final assembly in the USA is the rule most cars fail, so run your VIN through our free checker before you count on the deduction.",
      "Second, keep your loan records: your year-end interest total is the number that matters. Third, watch your mailbox in January 2027 — if your lender received $600 or more in interest on your loan, your Form 1098-VLI statement is due to you by 31 January 2027, and if it does not arrive, ask your lender for it. Finally, estimate your savings with our calculator, which uses the exact phase-out formula from the final regulations.",
      "We will update this page the moment the IRS replies.",
    ],
  },
];

export default function IrsGuidancePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
        Tax guides
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
        IRS Car Loan Deduction Guidance: Credit Unions Ask 10 Questions —
        Answers Due by 30 November
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
        <strong>Short answer: your deduction is not changing — the paperwork is being argued over.</strong>{" "}
        The rules for the new car loan interest deduction are final, but the
        reporting is not. America&apos;s Credit Unions, the trade association
        for US credit unions, has formally asked the IRS and the Treasury
        Department to clarify 10 open questions about how the deduction should
        work in practice, and it has asked for answers by the end of November
        2026. No IRS reply has been published yet. Here is what the request is
        about, what it does not change, and what you should do while everyone
        waits.
      </p>

      {sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-xl font-bold text-neutral-900">{s.h}</h2>
          {s.body.map((p, i) => (
            <p key={i} className="mt-3 text-[15px] leading-relaxed text-neutral-700">
              {p}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-10 rounded-lg border border-emerald-200 bg-emerald-50 p-5">
        <h2 className="text-lg font-bold text-emerald-900">
          Check your car before the IRS answers
        </h2>
        <p className="mt-2 text-sm text-emerald-800">
          The guidance fight is about lender paperwork — your eligibility is
          decided by the 4 rules today. Check your VIN and estimate your
          deduction now.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/vin-check"
            className="rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Check my VIN
          </Link>
          <Link
            href="/calculator"
            className="rounded-md border border-emerald-700 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            Run the calculator
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-neutral-900">
          Frequently asked questions
        </h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="card p-4">
              <p className="font-semibold text-neutral-900">{f.q}</p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-700">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-neutral-500">
        Sources: Wisevoter, “Credit Unions Seek IRS Car Loan Deduction
        Guidance” (2 Nov 2026); The Bonadio Group, “Form 1098-VLI: What Banks
        &amp; Credit Unions Need to Know”; IRS final regulations T.D. 10054.
        Figures on 2025 claims: IRS / House Ways and Means, reported 9 Nov
        2026.
      </p>

      <BreadcrumbJsonLd items={[{ name: "Home", item: siteUrl }, { name: "IRS Car Loan Deduction Guidance: Credit Unions Ask 10 Questions", item: `${siteUrl}/blog/irs-guidance-car-loan-interest-deduction` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "IRS Car Loan Deduction Guidance: Credit Unions Ask 10 Questions — Answers Due by 30 November",
          description: metadata.description,
          url: `${siteUrl}/blog/irs-guidance-car-loan-interest-deduction`,
          image: `${siteUrl}/og-image.png`,
          author: { "@type": "Organization", name: brand },
          datePublished: "2026-11-27",
          dateModified: "2026-11-27",
          mainEntityOfPage: `${siteUrl}/blog/irs-guidance-car-loan-interest-deduction`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <div className="mt-8">
        <Disclaimer />
      </div>
      <p className="mt-4 text-xs text-neutral-500">{DISCLAIMER}</p>
    </article>
  );
}
