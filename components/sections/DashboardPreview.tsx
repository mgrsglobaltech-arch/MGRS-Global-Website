"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Users, PhoneOutgoing, PhoneCall, BadgeCheck, CalendarCheck } from "lucide-react";
import { Eyebrow, Diamond } from "@/components/brand/Diamond";
import { Reveal, CountUp } from "@/components/motion/Reveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buildDashboard, campaigns, dashboardRanges, tableLeads } from "@/content/demo-data";
import { cn } from "@/lib/utils";

const ChartSkeleton = () => <div className="size-full animate-pulse rounded-xl bg-ink-3/50" />;
const LeadsChart = dynamic(() => import("./DashboardCharts").then((m) => m.LeadsChart), { ssr: false, loading: ChartSkeleton });
const SimpleBars = dynamic(() => import("./DashboardCharts").then((m) => m.SimpleBars), { ssr: false, loading: ChartSkeleton });

type Range = keyof typeof dashboardRanges;

const statusStyle: Record<string, string> = {
  "Ready for sales call": "bg-signal text-ink",
  Qualified: "bg-white text-ink",
  "WhatsApp sent": "bg-ink-3 text-white",
  Calling: "bg-ink-3 text-white",
  "Call back Tue": "bg-ink-3 text-muted-dark",
  "Not interested": "bg-transparent text-muted-dark-2 border border-line-dark",
};

/** Live dashboard preview (CLAUDE.md §6.5). All numbers are illustrative sample data. */
export function DashboardPreview() {
  const [range, setRange] = useState<Range>("30d");
  const [campaign, setCampaign] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px" });

  const { series, kpis } = useMemo(() => buildDashboard(dashboardRanges[range].days, campaign), [range, campaign]);

  const funnel = [
    { label: "Leads", value: kpis.leads },
    { label: "Called", value: kpis.calls },
    { label: "Connected", value: kpis.connected },
    { label: "Qualified", value: kpis.qualified },
    { label: "Booked", value: kpis.booked },
  ];

  const tiles = [
    { label: "Leads", value: kpis.leads, icon: Users },
    { label: "Calls made", value: kpis.calls, icon: PhoneOutgoing },
    { label: "Connected", value: kpis.connected, icon: PhoneCall },
    { label: "Qualified", value: kpis.qualified, icon: BadgeCheck, hot: true },
    { label: "Booked", value: kpis.booked, icon: CalendarCheck },
  ];

  const callsByHour = ["9a", "11a", "1p", "3p", "5p", "7p"].map((label, i) => ({
    label,
    value: Math.round((kpis.calls / 6) * [0.7, 1.1, 0.8, 1.0, 1.3, 1.1][i]),
  }));
  const rows = campaign === 0 ? tableLeads : tableLeads.filter((l) => l.campaign === campaigns[campaign]);

  return (
    <section id="dashboard" aria-labelledby="dash-title" className="section relative scroll-mt-20 overflow-hidden border-t border-line-dark">
      <div aria-hidden className="glow absolute left-1/2 top-40 h-[700px] w-[900px] -translate-x-1/2 opacity-70" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Client dashboard</Eyebrow>
          <h2 id="dash-title" className="h2 mt-5">
            See exactly who&apos;s ready to buy.
          </h2>
          <p className="lead mx-auto mt-5 max-w-2xl">
            Every lead, call and follow-up in one place — so you know what your ad spend is actually producing.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div ref={ref} className="glass mt-12 rounded-3xl p-3 md:p-5">
            <Tabs defaultValue="overview">
              {/* Filters + tabs in one row */}
              <div className="flex flex-col gap-3 border-b border-line-dark px-1 pb-4 md:flex-row md:items-center md:justify-between">
                <TabsList aria-label="Dashboard view">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="calls">Calls</TabsTrigger>
                  <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
                </TabsList>
                <div className="flex flex-wrap items-center gap-2">
                  <div role="radiogroup" aria-label="Date range" className="inline-flex rounded-full border border-line-dark p-1">
                    {(Object.keys(dashboardRanges) as Range[]).map((r) => (
                      <button
                        key={r}
                        role="radio"
                        aria-checked={range === r}
                        onClick={() => setRange(r)}
                        className={cn("rounded-full px-3 py-1.5 text-[13px] font-semibold", range === r ? "bg-ink-3 text-white" : "text-muted-dark-2 hover:text-white")}
                      >
                        {dashboardRanges[r].label}
                      </button>
                    ))}
                  </div>
                  <label className="sr-only" htmlFor="dash-campaign">Campaign</label>
                  <select
                    id="dash-campaign"
                    value={campaign}
                    onChange={(e) => setCampaign(Number(e.target.value))}
                    className="h-10 rounded-full border border-line-dark bg-ink-2 px-4 text-[13px] font-semibold text-white"
                  >
                    {campaigns.map((c, i) => (
                      <option key={c} value={i}>{c}</option>
                    ))}
                  </select>
                  <span className="illustrative ml-1">Illustrative</span>
                </div>
              </div>

              {/* KPI tiles */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {tiles.map((t) => (
                  <div key={t.label} className={cn("rounded-2xl border p-4", t.hot ? "border-signal/40 bg-signal-soft" : "border-line-dark bg-ink/50")}>
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-muted-dark-2">
                      <t.icon className={cn("size-4", t.hot && "text-signal")} aria-hidden /> {t.label}
                    </p>
                    <p className="mt-2 font-mono text-3xl font-medium tabular-nums text-white">
                      <CountUp value={t.value} />
                    </p>
                  </div>
                ))}
              </div>

              <TabsContent value="overview" className="mt-2 grid gap-2 lg:grid-cols-[1.6fr_1fr]">
                <div className="rounded-2xl border border-line-dark bg-ink/50 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-white">Leads per day</h3>
                    <div className="flex items-center gap-4 text-[12px] text-muted-dark">
                      <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-muted-dark-2" /> Leads</span>
                      <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-signal" /> Qualified</span>
                    </div>
                  </div>
                  <div className="h-[240px]">{inView ? <LeadsChart data={series} /> : <ChartSkeleton />}</div>
                </div>
                <div className="rounded-2xl border border-line-dark bg-ink/50 p-4">
                  <h3 className="mb-4 text-[15px] font-bold text-white">Funnel</h3>
                  <ul className="space-y-3">
                    {funnel.map((f) => {
                      const pct = Math.round((f.value / funnel[0].value) * 100);
                      return (
                        <li key={f.label} className="group" title={`${f.label}: ${f.value} (${pct}% of leads)`}>
                          <div className="mb-1 flex justify-between text-[13px]">
                            <span className="text-muted-dark">{f.label}</span>
                            <span className="font-mono text-white">
                              {f.value.toLocaleString("en-IN")} <span className="text-muted-dark-2">· {pct}%</span>
                            </span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-ink-3">
                            <div className="h-full rounded-full bg-signal transition-[width] duration-700 ease-[var(--ease-brand)] group-hover:brightness-110" style={{ width: `${pct}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <LeadTable rows={rows} />
              </TabsContent>

              <TabsContent value="calls" className="mt-2 grid gap-2 lg:grid-cols-[1.6fr_1fr]">
                <div className="rounded-2xl border border-line-dark bg-ink/50 p-4">
                  <h3 className="mb-3 text-[15px] font-bold text-white">Calls by time of day</h3>
                  <div className="h-[260px]">{inView ? <SimpleBars data={callsByHour} name="Calls" /> : <ChartSkeleton />}</div>
                </div>
                <div className="rounded-2xl border border-line-dark bg-ink/50 p-4">
                  <h3 className="mb-4 text-[15px] font-bold text-white">Call outcomes</h3>
                  <dl className="space-y-3 text-[14px]">
                    {[
                      ["Connected", kpis.connected],
                      ["No answer → WhatsApp sent", kpis.calls - kpis.connected],
                      ["Qualified", kpis.qualified],
                      ["Asked for call-back", Math.round(kpis.connected * 0.12)],
                    ].map(([k, v]) => (
                      <div key={k as string} className="flex justify-between border-b border-line-dark pb-3 last:border-0">
                        <dt className="text-muted-dark">{k}</dt>
                        <dd className="font-mono text-white">{(v as number).toLocaleString("en-IN")}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </TabsContent>

              <TabsContent value="campaigns" className="mt-2">
                <div className="overflow-x-auto rounded-2xl border border-line-dark bg-ink/50">
                  <table className="w-full min-w-[560px] text-left text-[14px]">
                    <caption className="sr-only">Campaign performance (illustrative)</caption>
                    <thead className="text-[12px] uppercase tracking-[0.12em] text-muted-dark-2">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Campaign</th>
                        <th className="px-4 py-3 text-right font-semibold">Leads</th>
                        <th className="px-4 py-3 text-right font-semibold">Qualified</th>
                        <th className="px-4 py-3 text-right font-semibold">Qualified rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {campaigns.slice(1).map((c, i) => {
                        const d = buildDashboard(dashboardRanges[range].days, i + 1).kpis;
                        return (
                          <tr key={c} className="border-t border-line-dark">
                            <td className="px-4 py-3 font-semibold text-white">{c}</td>
                            <td className="px-4 py-3 text-right font-mono">{d.leads.toLocaleString("en-IN")}</td>
                            <td className="px-4 py-3 text-right font-mono text-white">{d.qualified.toLocaleString("en-IN")}</td>
                            <td className="px-4 py-3 text-right font-mono">{Math.round((d.qualified / d.leads) * 100)}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LeadTable({ rows }: { rows: typeof tableLeads }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line-dark bg-ink/50 lg:col-span-2">
      <table className="w-full min-w-[620px] text-left text-[14px]">
        <caption className="sr-only">Latest leads (illustrative)</caption>
        <thead className="text-[12px] uppercase tracking-[0.12em] text-muted-dark-2">
          <tr>
            <th className="px-4 py-3 font-semibold">Lead</th>
            <th className="px-4 py-3 font-semibold">Campaign</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 text-right font-semibold">Score</th>
            <th className="px-4 py-3 text-right font-semibold">Updated</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((l) => (
            <tr key={l.name} className="border-t border-line-dark transition-colors hover:bg-white/[0.03]">
              <td className="px-4 py-3 font-semibold text-white">
                <span className="flex items-center gap-2">
                  {l.status === "Ready for sales call" && <Diamond size={6} />}
                  {l.name}
                </span>
              </td>
              <td className="px-4 py-3 text-muted-dark">{l.campaign}</td>
              <td className="px-4 py-3">
                <span className={cn("inline-block rounded-full px-2.5 py-1 text-[12px] font-semibold", statusStyle[l.status])}>{l.status}</span>
              </td>
              <td className="px-4 py-3 text-right font-mono text-white">{l.score || "—"}</td>
              <td className="px-4 py-3 text-right text-muted-dark-2">{l.time}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-muted-dark-2">No leads for this campaign yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
