import type { Metadata } from "next";
import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import JsonLd from "@/components/JsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { brand, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About DeductMyRide",
  description:
    "Who runs DeductMyRide, how the VIN verdicts and deduction estimates are made, and the IRS and NHTSA sources behind them.",
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: `About | ${brand}`,
    description:
      "Who runs DeductMyRide and how its car loan interest deduction tools work.",
    url: `${siteUrl}/about`,
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
        About us
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
        About DeductMyRide
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
        DeductMyRide is a free tool site that answers one question in about 60
        seconds: <strong>does your car loan interest qualify for the US tax
        deduction?</strong> It pairs a VIN checker with a savings calculator
        for the car loan interest deduction created by OBBBA §70203 (tax years
        2025–2028, up to $10,000 per year).
      </p>

      <h2 className="mt-10 text-2xl font-bold text-neutral-900">Who runs it</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
        DeductMyRide is built and maintained by TechInfotics, the small web
        studio behind the site&apos;s design, tools and content. The site was
        founded by Muaz Manzoor, founder of TechInfotics, and its content is
        researched and maintained by the TechInfotics team. We are a
        software team, not a tax firm: there is no CPA on staff, and nothing
        on this site is personal tax advice. Every rule, cap and date we
        publish is checked against primary sources — the IRS and the NHTSA —
        and we correct pages when IRS guidance changes, as we did when the
        final regulations (T.D. 10054) took effect on 9 November 2026.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-neutral-900">How the tools work</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-600">
        <li>
          <strong>VIN checker:</strong> decodes your 17-character VIN with the
          official NHTSA vPIC database to find your vehicle&apos;s
          final-assembly country, then checks it against the deduction rules.
          Your VIN is not stored and no name or email is collected.
        </li>
        <li>
          <strong>Calculator:</strong> estimates year-one interest from a real
          amortization schedule, applies the $10,000 cap and the MAGI
          phase-out, and shows your actual tax saving at your marginal rate.
        </li>
        <li>
          <strong>Model verdicts:</strong> 63 popular 2025 and 2026 models,
          each with a pass, fail, or check-your-VIN verdict based on
          final-assembly data for that model year.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-neutral-900">Our sources</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-600">
        <li>IRS — One Big Beautiful Bill provisions, Newsroom releases (including IR-2026-66), and the final regulations in T.D. 10054.</li>
        <li>NHTSA — the vPIC vehicle database for VIN decoding and plant data.</li>
        <li>Form 1098-VLI and Schedule 1-A (Part IV) filing instructions as published by the IRS.</li>
      </ul>

      <p className="mt-8 text-[15px] leading-relaxed text-neutral-600">
        Questions or a correction? See our{" "}
        <Link href="/contact" className="font-semibold text-emerald-700 hover:text-emerald-800">
          contact page
        </Link>
        .
      </p>

      <div className="mt-10">
        <Disclaimer />
      </div>

      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: siteUrl },
          { name: "About DeductMyRide", item: `${siteUrl}/about` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${siteUrl}/about`,
          url: `${siteUrl}/about`,
          name: "About DeductMyRide",
          mainEntity: { "@id": `${siteUrl}/#organization` },
        }}
      />
    </article>
  );
}
