import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Building2, LineChart, BarChart3 } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/insights")({
  head: () => ({ meta: [{ title: "Research & Insights — HomeVista Realty" }, { name: "description", content: "Data-backed reports on prices, demand and city insights." }] }),
  component: Insights,
});

const CARDS = [
  { I: TrendingUp, t: "Price Trends", d: "Track locality-level price movements across 50+ Indian cities with quarterly deltas." },
  { I: Building2, t: "City Insights", d: "Explore livability, connectivity, schools and social infra scored by our research team." },
  { I: LineChart, t: "Housing Research", d: "Quarterly reports on demand, supply, absorption and rental yields." },
  { I: BarChart3, t: "Investor Reports", d: "ROI potential, upcoming infra and micro-market forecasts for savvy investors." },
];

function Insights() {
  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-3xl font-bold">Research & Insights</h1>
          <p className="mt-1 text-sm text-muted-foreground">Make smarter property decisions with our data</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-6 sm:grid-cols-2">
        {CARDS.map(({ I, t, d }) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-6 card-hover">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><I className="h-6 w-6" /></div>
            <h2 className="mt-4 font-display text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
