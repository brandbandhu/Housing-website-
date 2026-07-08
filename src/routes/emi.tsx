import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export default function EMI() {
  const [amount, setAmount] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = tenure * 12;
    const e = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = e * n;
    return {
      emi: Math.round(e),
      totalInterest: Math.round(total - amount),
      totalPayment: Math.round(total),
    };
  }, [amount, rate, tenure]);

  const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl gradient-brand text-primary-foreground">
              <Calculator className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Home Loan EMI Calculator</h1>
              <p className="text-sm text-muted-foreground">Plan your monthly outgo in seconds</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8 rounded-2xl border border-border bg-card p-6">
          <Slider
            label="Loan Amount"
            value={amount}
            min={100000}
            max={100000000}
            step={100000}
            onChange={setAmount}
            format={fmt}
          />
          <Slider
            label="Interest Rate (% p.a.)"
            value={rate}
            min={5}
            max={15}
            step={0.1}
            onChange={setRate}
            format={(v) => v.toFixed(2) + "%"}
          />
          <Slider
            label="Tenure (years)"
            value={tenure}
            min={1}
            max={30}
            step={1}
            onChange={setTenure}
            format={(v) => v + " yrs"}
          />
        </div>

        <aside className="rounded-2xl gradient-brand text-primary-foreground p-6 shadow-elevated">
          <p className="text-xs uppercase opacity-80">Monthly EMI</p>
          <p className="mt-1 font-display text-4xl font-bold">{fmt(emi)}</p>
          <div className="mt-6 space-y-3 text-sm">
            <Row label="Principal" value={fmt(amount)} />
            <Row label="Total Interest" value={fmt(totalInterest)} />
            <Row label="Total Payment" value={fmt(totalPayment)} />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  format: (n: number) => string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold">{label}</label>
        <span className="text-sm font-semibold text-primary">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="w-full accent-primary"
      />
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-white/15 pb-2">
      <span className="opacity-80">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
