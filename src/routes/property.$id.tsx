import { useState } from "react";
import { MapPin, Home, CheckCircle2, Phone, Mail, User, MessageCircle } from "lucide-react";
import { Link } from "@/components/AppLink";
import { PageShell } from "@/components/PageShell";
import { PropertyCard } from "@/components/PropertyCard";
import { PROPERTIES } from "@/data/properties";

export default function Detail({ id }: { id: string }) {
  const p = PROPERTIES.find((x) => x.id === id);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [sent, setSent] = useState(false);

  if (!p) {
    return (
      <PageShell>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-2xl font-bold">Property not found</h1>
          <Link to="/buy" className="mt-4 inline-block text-primary font-semibold">
            Back to listings
          </Link>
        </div>
      </PageShell>
    );
  }

  const similar = PROPERTIES.filter((x) => x.id !== p.id && x.city === p.city).slice(0, 3);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || form.phone.length < 10 || !form.email.includes("@")) return;
    setSent(true);
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="md:col-span-3 overflow-hidden rounded-2xl">
            <img
              src={p.image}
              alt={p.title}
              width={1200}
              height={720}
              className="h-72 sm:h-96 w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 md:grid-cols-1 gap-3">
            {[p.image, p.image, p.image].map((s, i) => (
              <img
                key={i}
                src={s}
                alt=""
                loading="lazy"
                className="h-24 md:h-[7.6rem] w-full object-cover rounded-xl"
              />
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{p.builder}</p>
            <h1 className="mt-1 font-display text-3xl font-bold">{p.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {p.location}, {p.city}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <Stat label="Price" value={p.price} />
              <Stat label="Configuration" value={p.bhk} />
              <Stat label="Area" value={p.area} />
              <Stat label="Possession" value={p.possession} />
            </div>

            <Block title="Overview">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {p.title} by {p.builder} is a thoughtfully designed {p.propertyType.toLowerCase()}{" "}
                project in {p.location}, {p.city}. The community brings together modern
                architecture, curated amenities and premium finishes across {p.bhk} configurations
                spanning {p.area}. Ideal for families and professionals seeking a well-connected
                address.
              </p>
            </Block>

            <Block title="Amenities">
              <div className="grid gap-2 sm:grid-cols-2">
                {p.amenities.map((a: string) => (
                  <div key={a} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-brand" /> {a}
                  </div>
                ))}
              </div>
            </Block>

            <Block title="Floor Plans">
              <div className="grid gap-3 sm:grid-cols-3">
                {["2 BHK", "3 BHK", "4 BHK"].map((t) => (
                  <div key={t} className="rounded-xl border border-border bg-card p-4 text-center">
                    <div className="grid h-24 place-items-center rounded-lg bg-secondary text-primary">
                      <Home className="h-8 w-8" />
                    </div>
                    <p className="mt-2 font-semibold text-sm">{t}</p>
                    <p className="text-xs text-muted-foreground">On request</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block title="About Builder">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl gradient-brand text-primary-foreground font-bold">
                    {p.builder[0]}
                  </div>
                  <div>
                    <p className="font-display font-semibold">{p.builder}</p>
                    <p className="text-xs text-muted-foreground">Trusted real estate developer</p>
                  </div>
                </div>
              </div>
            </Block>

            <Block title="Location">
              <div className="rounded-xl overflow-hidden border border-border h-64 bg-secondary grid place-items-center text-muted-foreground text-sm">
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto" />
                  <p className="mt-2">
                    Map preview - {p.location}, {p.city}
                  </p>
                </div>
              </div>
            </Block>
          </div>

          <aside className="lg:sticky lg:top-20 self-start rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h3 className="font-display font-semibold">Contact Builder</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Get instant callback with best price
            </p>
            {sent ? (
              <div className="mt-4 rounded-lg bg-emerald-brand/10 text-emerald-brand p-4 text-sm">
                Thanks! Our team will call you shortly.
              </div>
            ) : (
              <form onSubmit={submit} className="mt-4 space-y-3">
                <Field
                  icon={User}
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Full name"
                />
                <Field
                  icon={Phone}
                  value={form.phone}
                  onChange={(v) =>
                    setForm({ ...form, phone: v.replace(/[^\d]/g, "").slice(0, 10) })
                  }
                  placeholder="Phone (10 digits)"
                />
                <Field
                  icon={Mail}
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="Email"
                />
                <button className="w-full rounded-lg gradient-brand py-2.5 text-sm font-semibold text-primary-foreground">
                  Get Callback
                </button>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-lg bg-emerald-brand py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </form>
            )}
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold mb-6">Similar Properties</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <PropertyCard key={s.id} p={s} />
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-secondary/60 px-4 py-3 min-w-32">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-semibold text-sm mt-0.5">{value}</p>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl font-bold mb-3">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  icon: Icon,
  value,
  onChange,
  placeholder,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm outline-none"
      />
    </label>
  );
}
