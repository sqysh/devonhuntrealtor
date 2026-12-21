"use client";

import { useId, useState } from "react";
import { deedExcise } from "@/lib/utils/deed-excise.utils";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Ignores commas and dollar signs; anything unparseable is 0. */
const parse = (value: string) => {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

type Field = {
  key: "price" | "commission" | "attorney" | "payoff" | "other";
  label: string;
  hint: string;
  suffix?: string;
};

const FIELDS: Field[] = [
  { key: "price", label: "Sale price", hint: "e.g. 700,000" },
  {
    key: "commission",
    label: "Commission",
    hint: "Total percent you agreed to pay, e.g. 5",
    suffix: "%",
  },
  { key: "attorney", label: "Attorney fee", hint: "Quote from your attorney" },
  { key: "payoff", label: "Mortgage payoff", hint: "From your lender" },
  {
    key: "other",
    label: "Other costs",
    hint: "Smoke certificate, Title 5, repairs, credits",
  },
];

const inputClass =
  "h-11 w-full border-b-2 border-border bg-transparent px-0 text-base text-foreground placeholder-subtle-foreground transition-colors duration-200 focus:border-rule focus:outline-none";

export default function SellerCalculator() {
  const id = useId();
  const [values, setValues] = useState<Record<Field["key"], string>>({
    price: "",
    commission: "",
    attorney: "",
    payoff: "",
    other: "",
  });

  const price = parse(values.price);
  const excise = deedExcise(price);
  const commission = (price * parse(values.commission)) / 100;
  const attorney = parse(values.attorney);
  const payoff = parse(values.payoff);
  const other = parse(values.other);
  const net = price - excise - commission - attorney - payoff - other;

  const rows = [
    { label: "Sale price", amount: price },
    { label: "Deed excise tax", amount: -excise },
    { label: "Commission", amount: -commission },
    { label: "Attorney fee", amount: -attorney },
    { label: "Mortgage payoff", amount: -payoff },
    { label: "Other costs", amount: -other },
  ];

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
      <form
        className="flex flex-col gap-7 md:col-span-6"
        onSubmit={(e) => e.preventDefault()}
      >
        {FIELDS.map((field) => (
          <div key={field.key} className="flex flex-col gap-1.5">
            <label
              htmlFor={`${id}-${field.key}`}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
            >
              {field.label}
            </label>
            <div className="flex items-center gap-2">
              {!field.suffix && (
                <span aria-hidden="true" className="text-muted-foreground">
                  $
                </span>
              )}
              <input
                id={`${id}-${field.key}`}
                inputMode="decimal"
                autoComplete="off"
                placeholder={field.hint}
                value={values[field.key]}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [field.key]: e.target.value }))
                }
                className={inputClass}
              />
              {field.suffix && (
                <span aria-hidden="true" className="text-muted-foreground">
                  {field.suffix}
                </span>
              )}
            </div>
          </div>
        ))}
      </form>

      <div className="md:col-span-6">
        <div className="border-t-2 border-rule pt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-subtle-foreground">
            Deed excise tax
          </p>
          <p
            className="mt-3 text-4xl font-medium tracking-tight text-foreground tabular-nums"
            aria-live="polite"
          >
            {usd.format(excise)}
          </p>

          <dl className="mt-8 border-b border-border">
            {rows.map(({ label, amount }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-t border-border py-3 text-sm"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-foreground tabular-nums">
                  {amount < 0 ? `− ${usd.format(-amount)}` : usd.format(amount)}
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-foreground py-4">
              <dt className="font-semibold text-foreground">
                Estimated proceeds
              </dt>
              <dd
                className="text-xl font-semibold text-foreground tabular-nums"
                aria-live="polite"
              >
                {usd.format(net)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
