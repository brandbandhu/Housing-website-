import { useState } from "react";
import { Upload, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export default function Post() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: "Apartment",
    intent: "Sell",
    location: "",
    price: "",
    desc: "",
  });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setErr("Please enter your name");
    if (form.phone.replace(/\D/g, "").length !== 10) return setErr("Enter a valid 10-digit phone");
    if (!form.email.includes("@")) return setErr("Enter a valid email");
    if (!form.location.trim()) return setErr("Please enter location");
    setErr("");
    setSent(true);
  };

  if (sent)
    return (
      <PageShell>
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <CheckCircle2 className="h-16 w-16 mx-auto text-emerald-brand" />
          <h1 className="mt-4 font-display text-3xl font-bold">Property submitted!</h1>
          <p className="mt-2 text-muted-foreground">
            Our verification team will review your listing and reach out within 24 hours.
          </p>
        </div>
      </PageShell>
    );

  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-3xl font-bold">Post Your Property — FREE</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Zero brokerage · Reach 10L+ verified buyers
          </p>
        </div>
      </section>

      <form onSubmit={submit} className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" value={form.name} onChange={(v) => set("name", v)} />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(v) => set("phone", v.replace(/\D/g, "").slice(0, 10))}
          />
          <Input label="Email" value={form.email} onChange={(v) => set("email", v)} />
          <Select
            label="I want to"
            value={form.intent}
            onChange={(v) => set("intent", v)}
            options={["Sell", "Rent", "PG"]}
          />
          <Select
            label="Property type"
            value={form.type}
            onChange={(v) => set("type", v)}
            options={["Apartment", "Villa", "Plot", "Office", "Shop"]}
          />
          <Input
            label="Location / Locality"
            value={form.location}
            onChange={(v) => set("location", v)}
          />
          <Input label="Expected price" value={form.price} onChange={(v) => set("price", v)} />
        </div>
        <div>
          <label className="text-sm font-semibold">Description</label>
          <textarea
            value={form.desc}
            onChange={(e) => set("desc", e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            placeholder="Tell buyers what makes your property special…"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Upload photos</label>
          <div className="mt-1 rounded-xl border-2 border-dashed border-border p-8 text-center text-muted-foreground text-sm">
            <Upload className="h-6 w-6 mx-auto mb-2 text-primary" />
            Drag & drop images here or click to browse
          </div>
        </div>
        {err && <p className="text-sm text-destructive">{err}</p>}
        <button className="rounded-lg gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground">
          Post property
        </button>
      </form>
    </PageShell>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
      />
    </label>
  );
}
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
