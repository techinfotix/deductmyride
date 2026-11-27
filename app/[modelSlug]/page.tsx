import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Checklist, { ExtraChecks, type RuleState } from "@/components/Checklist";
import AdSlot from "@/components/AdSlot";
import Disclaimer from "@/components/Disclaimer";
import JsonLd from "@/components/JsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { brand, siteUrl } from "@/lib/site";
import {
  vehicles,
  MODEL_YEARS,
  modelPageSlug,
  modelPagePath,
  findVehicleBySlug,
  type Vehicle,
} from "@/lib/vehicles";
import { estimateDeduction, formatUSD } from "@/lib/tax";

/**
 * NOTE (Next.js 16): interpolated dynamic segments like
 * `does-[make]-[model]-[year]-qualify` are NOT matched by the router.
 * So model pages use a single root dynamic segment whose value is the
 * full pretty slug, e.g. /does-ford-f-150-2026-qualify
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return vehicles.flatMap((v) =>
    MODEL_YEARS.map((year) => ({ modelSlug: modelPageSlug(v, year) }))
  );
}

function verdictFor(v: Vehicle) {
  if (v.assembly === "USA") {
    return {
      tone: "pass",
      title: "Yes — likely qualifies",
      text: `The ${v.make} ${v.model} is finally assembled in the United States, so it clears the toughest rule. You still need the other three: it must be new, used more than 50% for personal use, with a loan from after 12/31/2024.`,
    };
  }
  if (v.assembly === "Mixed") {
    return {
      tone: "unknown",
      title: "It depends — check your VIN",
      text: `Some ${v.make} ${v.model} units are US-assembled and some are not. Your specific vehicle's plant country decides — run your VIN through the free checker below.`,
    };
  }
  return {
    tone: "fail",
    title: "No — does not qualify",
    text: `The ${v.make} ${v.model} is not finally assembled in the United States, so it fails one of the four hard rules and does not qualify for the deduction.`,
  };
}

const toneStyles: Record<string, string> = {
  pass: "border-emerald-300 bg-emerald-50 text-emerald-900",
  fail: "border-red-300 bg-red-50 text-red-900",
  unknown: "border-amber-300 bg-amber-50 text-amber-900",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ modelSlug: string }>;
}): Promise<Metadata> {
  const { modelSlug } = await params;
  const found = findVehicleBySlug(modelSlug);
  if (!found) return {};
  const { vehicle: v, year } = found;
  const title = `${year} ${v.make} ${v.model}: Car Loan Interest Deduction?`;
  const description = `Find out if a ${year} ${v.make} ${v.model} meets the 4 rules for the $10,000 car loan interest tax deduction. ${v.plantNote}`;
  const url = `${siteUrl}/${modelSlug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630 }] },
  };
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ modelSlug: string }>;
}) {
  const { modelSlug } = await params;
  const found = findVehicleBySlug(modelSlug);
  if (!found) notFound();
  const { vehicle: v, year: yearNum } = found;

  const verdict = verdictFor(v);
  const example = estimateDeduction({
    amount: 45000,
    apr: 7,
    termYears: 6,
    status: "single",
    magi: 80000,
    marginalRatePct: 22,
  });

  const ruleStates: RuleState[] = [
    {
      label: "The vehicle is NEW",
      detail: "Original use must begin with you — confirm yours is new, not pre-owned.",
      state: "todo",
    },
    {
      label: "Final assembly in the USA",
      detail: v.plantNote,
      state: v.assembly === "USA" ? "pass" : v.assembly === "Mixed" ? "unknown" : "fail",
    },
    {
      label: "Personal use",
      detail: "Must be used more than 50% for personal use, tested when the loan originates — fleet and for-hire vehicles do not qualify.",
      state: "todo",
    },
    {
      label: "Loan originated after 12/31/2024",
      detail: "Your auto loan must have started after December 31, 2024.",
      state: "todo",
    },
  ];

  const faqs = [
    {
      q: `Is a ${yearNum} ${v.make} ${v.model} eligible for the car loan interest deduction?`,
      a:
        v.assembly === "USA"
          ? `It clears the US-assembly rule: ${v.plantNote} It still must be new, used more than 50% for personal use, with a loan from after 12/31/2024.`
          : v.assembly === "Mixed"
            ? `It depends on your specific vehicle. ${v.plantNote} Run your VIN through our free checker to see your plant country.`
            : `No. ${v.plantNote} The deduction requires final assembly in the United States.`,
    },
    {
      q: `How much could I deduct with a ${yearNum} ${v.make} ${v.model}?`,
      a:
        v.assembly === "USA"
          ? `Up to $10,000 per year of interest paid. As an example, a $45,000 loan at 7% APR over 6 years generates about ${formatUSD(example.yearOneInterest)} of interest in year one — deductible in full, saving about ${formatUSD(example.taxSaved)} at a 22% marginal rate.`
          : v.assembly === "Mixed"
            ? `Only if your specific vehicle was finally assembled in the USA. If your VIN shows US assembly, the example math applies: a $45,000 loan at 7% APR over 6 years generates about ${formatUSD(example.yearOneInterest)} of interest in year one — deductible in full, saving about ${formatUSD(example.taxSaved)} at a 22% marginal rate. If your VIN shows assembly outside the USA, the deduction is $0.`
            : `$0. The ${v.make} ${v.model} does not qualify, so none of its loan interest is deductible under this law — the example savings figures on this page do not apply to this vehicle.`,
    },
    {
      q: `Does a used ${yearNum} ${v.make} ${v.model} qualify?`,
      a: "No. Only new vehicles — where the original use begins with you — qualify, regardless of assembly location. This includes certified pre-owned cars, which count as used for this rule. Leases fail the same way: you are not the original owner.",
    },
    {
      q: `What does my ${yearNum} ${v.make} ${v.model}'s VIN need to show?`,
      a: `Its plant country. ${v.plantNote} The VIN's plant code is decoded against the official NHTSA database; if it shows final assembly in the United States, this rule passes — if it shows any other country, the deduction is $0 for this vehicle no matter what else passes.`,
    },
    {
      q: `Does the ${yearNum} ${v.make} ${v.model} pass the weight and first-lien checks?`,
      a: `On weight, yes: the ${v.model} is a passenger vehicle well under the 14,000-lb GVWR limit. The first-lien check depends on your loan, not the car — the loan must be secured by the vehicle itself (a standard dealer or bank auto loan is; a personal loan or home-equity loan used to buy the car is not).`,
    },
    {
      q: "How do I verify my specific vehicle?",
      a: "Enter your 17-character VIN in our free VIN checker. It decodes the plant country from the official NHTSA database and checks all four rules. Your result also shows which of the 4 rules your vehicle passes.",
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
        <Link href="/" className="hover:text-neutral-900">Home</Link>
        <span className="mx-2">/</span>
        <span>Model lookup</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
        Does a {yearNum} {v.make} {v.model} qualify for the car loan interest deduction?
      </h1>
      <p className="mt-2 text-xs text-neutral-500">
        Last updated: 27 November 2026 · Verdict based on final-assembly data for the {yearNum} model year.
      </p>

      {/* IN SHORT — AEO direct-answer block */}
      <section aria-label="Summary" className="card mt-6 border-emerald-200 bg-emerald-50/50 p-6">
        <h2 className="text-lg font-bold text-neutral-900">In short</h2>
        <p className="mt-2 leading-relaxed text-neutral-800">
          {v.assembly === "USA" && (
            <>Yes — the {yearNum} {v.make} {v.model} is <strong>finally assembled in the USA</strong> ({v.plantNote.replace(/\.$/, "")}), so it clears the toughest of the 4 rules. It must still be <strong>new</strong>, used <strong>more than 50% for personal use</strong>, with a loan from <strong>after 12/31/2024</strong>.</>
          )}
          {v.assembly === "Mixed" && (
            <>It <strong>depends on your specific vehicle</strong>: {v.plantNote} Decode your VIN below to see your plant country and get a verdict.</>
          )}
          {v.assembly === "Non-USA" && (
            <><strong>No</strong> — the {yearNum} {v.make} {v.model} is <strong>not finally assembled in the USA</strong> ({v.plantNote.replace(/\.$/, "")}), so it fails one of the four hard rules.</>
          )}
        </p>
      </section>

      <div className={`mt-6 rounded-lg border p-5 ${toneStyles[verdict.tone]}`}>
        <p className="text-lg font-bold">{verdict.title}</p>
        <p className="mt-1 text-sm">{verdict.text}</p>
      </div>

      <section className="mt-8" aria-labelledby="rules-h">
        <h2 id="rules-h" className="text-xl font-bold text-neutral-900">
          The 4 rules for your {v.make} {v.model}
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          Your {yearNum} {v.make} {v.model} must pass all 4 rules. The checklist below shows each one.
        </p>
        <div className="mt-4">
          <Checklist rules={ruleStates} />
        </div>
        <h3 className="mt-6 text-lg font-bold text-neutral-900">Plus 4 more checks</h3>
        <p className="mt-2 text-sm text-neutral-600">
          Passing the 4 rules is not the whole test. Your loan and your income must also clear these:
        </p>
        <div className="mt-4">
          <ExtraChecks />
        </div>
      </section>

      <section className="card mt-8 p-6" aria-labelledby="worth-h">
        <h2 id="worth-h" className="text-xl font-bold text-neutral-900">What could it be worth?</h2>
        {v.assembly === "Non-USA" ? (
          <>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              <strong className="text-neutral-900">Deduction: $0.</strong> The {yearNum} {v.make} {v.model} does
              not qualify — it is not finally assembled in the United States — so none of its loan interest is
              deductible, whatever the loan looks like. The example below shows the math for a qualifying vehicle
              only, so you can see what the deduction is worth on a car that does pass.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Deduction for this vehicle</p>
                <p className="mt-1 text-2xl font-bold text-red-700">{formatUSD(0)}</p>
              </div>
              <div className="rounded-lg bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Tax saved for this vehicle</p>
                <p className="mt-1 text-2xl font-bold text-neutral-900">{formatUSD(0)}</p>
              </div>
              <div className="rounded-lg bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Example year-1 interest (qualifying vehicle)</p>
                <p className="mt-1 text-2xl font-bold text-neutral-900">{formatUSD(example.yearOneInterest)}</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm text-neutral-600">
              Example: $45,000 loan at 7% APR over 6 years.
              {v.assembly === "Mixed" &&
                " These figures apply only if your specific vehicle's VIN shows final assembly in the USA — if it does not, the deduction is $0."}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Year-1 interest</p>
                <p className="mt-1 text-2xl font-bold text-neutral-900">{formatUSD(example.yearOneInterest)}</p>
              </div>
              <div className="rounded-lg bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Deduction</p>
                <p className="mt-1 text-2xl font-bold text-emerald-700">{formatUSD(example.cappedDeduction)}</p>
              </div>
              <div className="rounded-lg bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Tax saved (22%)</p>
                <p className="mt-1 text-2xl font-bold text-neutral-900">{formatUSD(example.taxSaved)}</p>
              </div>
            </div>
          </>
        )}
        <Link href="/calculator" className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-800">
          Calculate with your own numbers →
        </Link>
      </section>

      <AdSlot slot="model-page-mid" label="In-article responsive ad" />

      <section className="mt-8" aria-labelledby="verify-h">
        <h2 id="verify-h" className="text-xl font-bold text-neutral-900">
          Verify your exact vehicle
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          Assembly can vary by trim and plant. Your 17-character VIN never lies — decode yours free:
        </p>
        <Link
          href="/vin-check"
          className="mt-4 inline-block rounded-md bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          Check my VIN →
        </Link>
      </section>

      <section className="mt-10" aria-labelledby="model-faq-h">
        <h2 id="model-faq-h" className="text-xl font-bold text-neutral-900">
          {v.make} {v.model} deduction FAQs
        </h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="card p-5">
              <h3 className="font-semibold text-neutral-900">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
              {f.q.startsWith("Does a used") && (
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  A "no" here is not always the end of the story: if you use the car for self-employed
                  work, a business-use share may still be deductible — see the{" "}
                  <Link href="/blog/car-loan-interest-deduction-self-employed" className="font-semibold text-emerald-700 hover:text-emerald-800">
                    self-employed guide
                  </Link>
                  {" "}— and if you are weighing a used EV instead, compare it with the{" "}
                  <Link href="/blog/car-loan-interest-deduction-vs-ev-tax-credit" className="font-semibold text-emerald-700 hover:text-emerald-800">
                    deduction vs EV tax credit guide
                  </Link>
                  .
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="about-model-h">
        <h2 id="about-model-h" className="text-xl font-bold text-neutral-900">
          About the {yearNum} {v.make} {v.model} and this deduction
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          {v.plantNote} That single fact drives the verdict on this page:{" "}
          {v.assembly === "USA"
            ? `because final assembly is in the United States, a new ${yearNum} ${v.model} bought for personal use with a qualifying first-lien loan from after 31 December 2024 can qualify.`
            : v.assembly === "Mixed"
              ? `because ${v.model} production is split across countries, two otherwise identical ${yearNum} ${v.model} vehicles can get opposite verdicts — the plant country in your VIN is the only reliable answer.`
              : `because final assembly is outside the United States, a ${yearNum} ${v.model} cannot qualify, even if it is new, bought for personal use, and financed after 31 December 2024.`}{" "}
          Assembly can also change between model years, so check the{" "}
          <Link href={modelPagePath(v, yearNum === 2025 ? 2026 : 2025)} className="font-semibold text-emerald-700 hover:text-emerald-800">
            {yearNum === 2025 ? 2026 : 2025} {v.make} {v.model} verdict
          </Link>{" "}
          if your vehicle is the other model year — or decode your VIN for the answer for your exact car.
        </p>
      </section>

      <section className="mt-10" aria-label="Other popular models">
        <h2 className="text-xl font-bold text-neutral-900">Check other popular models</h2>
        <p className="mt-2 text-sm text-neutral-600">12 more models below — 63 in total.</p>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
          {vehicles
            .filter((o) => o.make !== v.make || o.model !== v.model)
            .slice(0, 12)
            .map((o) => (
              <li key={`${o.make}-${o.model}`}>
                <Link
                  href={modelPagePath(o, yearNum)}
                  className="block rounded-md border border-neutral-200 px-3 py-2 text-neutral-700 hover:border-emerald-300 hover:text-emerald-800"
                >
                  {yearNum} {o.make} {o.model}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <div className="mt-8">
        <Disclaimer />
      </div>

      <BreadcrumbJsonLd items={[{ name: "Home", item: siteUrl }, { name: "Models", item: `${siteUrl}/models` }, { name: `${yearNum} ${v.make} ${v.model}`, item: `${siteUrl}/${modelSlug}` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}/${modelSlug}`,
          url: `${siteUrl}/${modelSlug}`,
          name: `Does a ${yearNum} ${v.make} ${v.model} qualify for the car loan interest deduction?`,
          mainEntity: {
            "@type": "Vehicle",
            "@id": `${siteUrl}/${modelSlug}#vehicle`,
            name: `${yearNum} ${v.make} ${v.model}`,
            brand: { "@type": "Brand", name: v.make },
            manufacturer: { "@type": "Organization", name: v.make },
            model: v.model,
            vehicleModelDate: `${yearNum}`,
            additionalProperty: [
              {
                "@type": "PropertyValue",
                name: "Final assembly",
                value: v.plantNote,
              },
              {
                "@type": "PropertyValue",
                name: "Car loan interest deduction verdict",
                value: verdict.title,
              },
            ],
          },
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
    </article>
  );
}
