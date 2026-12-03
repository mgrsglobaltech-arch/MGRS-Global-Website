"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import { Eyebrow } from "@/components/brand/Diamond";
import { Reveal, CountUp } from "@/components/motion/Reveal";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type Currency = "INR" | "USD";

/** Default for "% of leads reached with AI calling". [TBC — confirm a defensible default] */
const DEFAULT_AI_REACH = 90;

const defaults = {
  INR: { spend: 100000, leads: 400, deal: 50000 },
  USD: { spend: 2000, leads: 300, deal: 1500 },
};

/** ROI calculator (CLAUDE.md §6.6). Pure arithmetic on user input — no claimed results. */
export function RoiCalculator() {
  const [cur, setCur] = useState<Currency>("INR");
  const [spend, setSpend] = useState(defaults.INR.spend);
  const [leads, setLeads] = useState(defaults.INR.leads);
  const [reachToday, setReachToday] = useState(40);
  const [convert, setConvert] = useState(10);
  const [deal, setDeal] = useState(defaults.INR.deal);
  const [aiReach, setAiReach] = useState(DEFAULT_AI_REACH);

  const switchCurrency = (c: Currency) => {
    if (c === cur) return;
    setCur(c);
    setSpend(defaults[c].spend);
    setLeads(defaults[c].leads);
    setDeal(defaults[c].deal);
  };

  const money = useMemo(
    () => (n: number) =>
      new Intl.NumberFormat(cur === "INR" ? "en-IN" : "en-US", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(
        Math.max(0, n),
      ),
    [cur],
  );

  const r = useMemo(() => {
    const reachedNow = leads * (reachToday / 100);
    const reachedAi = leads * (Math.max(aiReach, reachToday) / 100);
    const extraReached = reachedAi - reachedNow;
    const customersNow = reachedNow * (convert / 100);
    const customersAi = reachedAi * (convert / 100);
    const extraCustomers = customersAi - customersNow;
    return {
      extraReached,
      extraCustomers,
      extraRevenue: extraCustomers * deal,
      cpcNow: customersNow > 0 ? spend / customersNow : 0,
      cpcAi: customersAi > 0 ? spend / customersAi : 0,
    };
  }, [leads, reachToday, aiReach, convert, deal, spend]);

  const sym = cur === "INR" ? "₹" : "$";
  const planHref = `/contact?${new URLSearchParams({
    interest: "AI Lead Automation",
    adSpend: `${sym}${spend}`,
    leads: String(leads),
    reachToday: `${reachToday}%`,
    conversion: `${convert}%`,
    dealValue: `${sym}${deal}`,
  }).toString()}`;

  return (
    <section id="roi" aria-labelledby="roi-title" className="section relative scroll-mt-20 border-t border-line-dark">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <Eyebrow>ROI calculator</Eyebrow>
            <h2 id="roi-title" className="h2 mt-5">
              What are unreached leads costing you?
            </h2>
            <p className="lead mt-5">Enter your own numbers. We&apos;ll show what reaching more of the leads you already pay for could be worth.</p>
          </Reveal>
          <div role="radiogroup" aria-label="Currency" className="inline-flex self-start rounded-full border border-line-dark bg-ink-2 p-1 md:self-auto">
            {(["INR", "USD"] as Currency[]).map((c) => (
              <button
                key={c}
                role="radio"
                aria-checked={cur === c}
                onClick={() => switchCurrency(c)}
                className={cn("rounded-full px-4 py-1.5 text-[14px] font-semibold", cur === c ? "bg-white text-ink" : "text-muted-dark-2 hover:text-white")}
              >
                {c === "INR" ? "₹ INR" : "$ USD"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="card space-y-7 p-6 md:p-8">
            <Field label="Monthly ad spend" value={spend} onChange={setSpend} min={0} max={cur === "INR" ? 2000000 : 50000} step={cur === "INR" ? 5000 : 100} prefix={sym} />
            <Field label="Leads per month" value={leads} onChange={setLeads} min={0} max={5000} step={10} />
            <Field label="% of leads your team reaches today" value={reachToday} onChange={setReachToday} min={0} max={100} step={1} suffix="%" />
            <Field label="% of reached leads that convert" value={convert} onChange={setConvert} min={0} max={100} step={0.5} suffix="%" />
            <Field label="Average deal value" value={deal} onChange={setDeal} min={0} max={cur === "INR" ? 5000000 : 100000} step={cur === "INR" ? 1000 : 50} prefix={sym} />
            <div className="rounded-2xl border border-dashed border-line-dark p-4">
              <Field
                label="Assumption: % of leads reached with AI calling"
                hint="Editable assumption, not a guarantee. [TBC — default to be confirmed]"
                value={aiReach}
                onChange={setAiReach}
                min={0}
                max={100}
                step={1}
                suffix="%"
              />
            </div>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-[20px] border border-signal/30 bg-ink-2 p-6 md:p-8">
            <div aria-hidden className="glow absolute -right-20 -top-20 h-80 w-80" />
            <div className="relative grid gap-3 sm:grid-cols-2">
              <Output label="Extra leads reached / month" formula="Leads × (AI reach % − today's reach %)">
                <CountUp value={r.extraReached} format={(n) => Math.round(n).toLocaleString(cur === "INR" ? "en-IN" : "en-US")} duration={0.6} />
              </Output>
              <Output label="Extra customers / month" formula="Extra leads reached × conversion %">
                <CountUp value={r.extraCustomers} format={(n) => (Math.round(n * 10) / 10).toLocaleString()} duration={0.6} />
              </Output>
              <Output label="Extra revenue / month" formula="Extra customers × average deal value" big>
                <CountUp value={r.extraRevenue} format={money} duration={0.6} />
              </Output>
              <Output label="Cost per customer" formula="Ad spend ÷ customers (reached leads × conversion %), before vs. after" wide>
                <span className="flex flex-wrap items-baseline gap-x-2 text-2xl">
                  <span className="text-muted-dark-2 line-through decoration-1">{money(r.cpcNow)}</span>
                  <ArrowRight className="size-4 self-center text-signal" aria-label="becomes" />
                  <span>{money(r.cpcAi)}</span>
                </span>
              </Output>
            </div>
            <p className="relative mt-6 text-[13px] text-muted-dark-2">Estimates based on the numbers you enter. Actual results vary.</p>
            <div className="relative mt-auto pt-8">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={planHref}>
                  Get a personalised plan <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
}) {
  const id = label.replace(/\W+/g, "-").toLowerCase();
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-semibold text-white">
          {label}
          {hint && <span className="mt-0.5 block text-[12px] font-normal text-muted-dark-2">{hint}</span>}
        </label>
        <div className="flex h-10 flex-none items-center rounded-lg border border-line-dark bg-ink px-3 font-mono text-[15px] text-white focus-within:border-signal">
          {prefix && <span className="mr-1 text-muted-dark-2">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={min}
            step={step}
            value={Number.isFinite(value) ? value : 0}
            onChange={(e) => onChange(Math.max(min, Number(e.target.value) || 0))}
            className="w-24 bg-transparent text-right outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          {suffix && <span className="ml-1 text-muted-dark-2">{suffix}</span>}
        </div>
      </div>
      <Slider aria-label={label} value={[Math.min(value, max)]} min={min} max={max} step={step} onValueChange={([v]) => onChange(v)} />
    </div>
  );
}

function Output({ label, formula, children, big, wide }: { label: string; formula: string; children: React.ReactNode; big?: boolean; wide?: boolean }) {
  return (
    <div className={cn("rounded-2xl border border-line-dark bg-ink/60 p-4", (big || wide) && "sm:col-span-2", big && "border-signal/40 bg-signal-soft")}>
      <p className="flex items-center gap-1.5 text-[13px] font-semibold text-muted-dark">
        {label}
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button" aria-label={`How "${label}" is calculated`} className="text-muted-dark-2 hover:text-white">
              <Info className="size-3.5" aria-hidden />
            </button>
          </TooltipTrigger>
          <TooltipContent>{formula}</TooltipContent>
        </Tooltip>
      </p>
      <div className={cn("mt-2 font-mono font-medium tabular-nums text-white", big ? "text-4xl md:text-5xl" : "text-3xl")}>{children}</div>
    </div>
  );
}
