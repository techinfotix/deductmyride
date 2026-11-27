import { LOAN_CUTOFF_DATE, MIN_MODEL_YEAR } from "@/lib/tax";

export interface RuleState {
  label: string;
  detail: string;
  state: "pass" | "fail" | "unknown" | "todo";
}

/** The 4 qualification rules of the OBBBA auto loan interest deduction. */
export const FOUR_RULES: { label: string; detail: string }[] = [
  {
    label: "The vehicle is NEW",
    detail: "Original use must begin with you — used or pre-owned vehicles do not qualify.",
  },
  {
    label: "Final assembly in the USA",
    detail: `The vehicle's final assembly point must be in the United States. Your VIN's plant country tells you this.`,
  },
  {
    label: "Personal use",
    detail: "The vehicle must be used more than 50% for personal use, tested when the loan originates — fleet and for-hire vehicles do not qualify. A business-use portion is treated separately.",
  },
  {
    label: `Loan originated after ${LOAN_CUTOFF_DATE}`,
    detail: "The auto loan must have been originated after December 31, 2024.",
  },
];

const stateStyles: Record<RuleState["state"], string> = {
  pass: "border-emerald-300 bg-emerald-50",
  fail: "border-red-300 bg-red-50",
  unknown: "border-amber-300 bg-amber-50",
  todo: "border-neutral-200 bg-white",
};

const badgeStyles: Record<RuleState["state"], string> = {
  pass: "bg-emerald-700 text-white",
  fail: "bg-red-600 text-white",
  unknown: "bg-amber-500 text-white",
  todo: "bg-neutral-200 text-neutral-700",
};

const badgeText: Record<RuleState["state"], string> = {
  pass: "✓ Pass",
  fail: "✗ Fail",
  unknown: "? Check",
  todo: "To check",
};

export default function Checklist({ rules }: { rules?: RuleState[] }) {
  const items: RuleState[] =
    rules ?? FOUR_RULES.map((r) => ({ ...r, state: "todo" as const }));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((rule, i) => (
        <div
          key={rule.label}
          className={`rounded-lg border p-4 ${stateStyles[rule.state]}`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-neutral-900">
              <span className="mr-2 text-neutral-400">{i + 1}.</span>
              {rule.label}
            </p>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${badgeStyles[rule.state]}`}
            >
              {badgeText[rule.state]}
            </span>
          </div>
          <p className="mt-2 text-sm text-neutral-600">{rule.detail}</p>
        </div>
      ))}
    </div>
  );
}

export { MIN_MODEL_YEAR };

/** The checks beyond the 4 vehicle/loan rules that still catch people out:
 *  first lien, the 14,000-lb weight limit, the MAGI income phase-out, and
 *  the mandatory VIN on the return (Schedule 1-A, Part IV). */
export const EXTRA_CHECKS: { label: string; detail: string }[] = [
  {
    label: "First lien on the vehicle",
    detail:
      "The loan must be secured by a first lien on the vehicle. Unsecured personal loans and home-equity borrowing used to buy a car do not qualify.",
  },
  {
    label: "Weight limit: under 14,000 lbs",
    detail:
      "The vehicle must have a gross vehicle weight rating under 14,000 pounds. Cars, minivans, vans, SUVs and pickup trucks are the eligible types.",
  },
  {
    label: "Income limit (MAGI phase-out)",
    detail:
      "The $10,000 cap drops by $200 for every $1,000 of modified adjusted gross income over $100,000 single / $200,000 joint, and disappears at $150,000 / $250,000.",
  },
  {
    label: "VIN required on your return",
    detail:
      "You must enter the vehicle's 17-character VIN on Schedule 1-A, Part IV. No VIN on the return, no deduction.",
  },
];

export function ExtraChecks() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {EXTRA_CHECKS.map((c) => (
        <div key={c.label} className="rounded-lg border border-neutral-200 bg-white p-4">
          <p className="font-semibold text-neutral-900">{c.label}</p>
          <p className="mt-2 text-sm text-neutral-600">{c.detail}</p>
        </div>
      ))}
    </div>
  );
}
