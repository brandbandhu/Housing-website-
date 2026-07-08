import { Link } from "@/components/AppLink";
import { useNavigate } from "@/lib/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  TrendingUp,
  MapPin,
  Building2,
  Calculator,
  LineChart,
  Home,
  Ruler,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PropertyCard } from "@/components/PropertyCard";
import { PROPERTIES, DEVELOPERS, ARTICLES } from "@/data/properties";
import heroImg from "@/assets/hero-building.jpg";

const TABS = ["Buy", "Rent", "Commercial", "PG/Co-Living", "Plots"] as const;
const TAB_ROUTES: Record<string, string> = {
  Buy: "/buy",
  Rent: "/rent",
  Commercial: "/commercial",
  "PG/Co-Living": "/pg",
  Plots: "/plots",
};

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end]);
  return (
    <span>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Index() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Buy");
  const [q, setQ] = useState("");
  const nav = useNavigate();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
    nav(`${TAB_ROUTES[tab]}${query}`);
  };

  const topPicks = PROPERTIES.filter((p) => p.featured);
  const newlyAdded = PROPERTIES.slice(5, 9);

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt=""
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/45" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs text-white/90 border border-white/20">
            <Sparkles className="h-3.5 w-3.5" /> India's premium property marketplace
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Trusted place to find your <span className="text-accent">dream home</span>
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl mx-auto text-sm sm:text-base">
            7K+ listings added daily · Verified properties across every major Indian city
          </p>

          {/* Search card */}
          <div className="mt-8 mx-auto max-w-3xl rounded-2xl bg-background shadow-elevated overflow-hidden">
            <div className="flex flex-wrap border-b border-border">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 sm:px-5 py-3 text-sm font-semibold transition ${tab === t ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <form
              onSubmit={submitSearch}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 rounded-xl bg-secondary/60 px-3 py-2.5">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by city, locality or project"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl gradient-brand text-primary-foreground px-4 sm:px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition"
              >
                <Search className="h-4 w-4" /> <span className="hidden sm:inline">Search</span>
              </button>
            </form>
          </div>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 text-white/90 text-sm">
            <span>Are you a Property Owner?</span>
            <Link
              to="/post-property"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-brand px-4 py-1.5 font-semibold text-white hover:opacity-90"
            >
              Sell / Rent for FREE <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-2xl mx-auto text-white">
            {[
              { n: 7200, s: "+", l: "Daily listings", I: TrendingUp },
              { n: 12500, s: "+", l: "Verified homes", I: ShieldCheck },
              { n: 480, s: "+", l: "Trusted builders", I: Users },
            ].map(({ n, s, l, I }) => (
              <div
                key={l}
                className="rounded-2xl bg-white/10 backdrop-blur px-3 py-4 border border-white/15"
              >
                <I className="mx-auto h-5 w-5 text-accent" />
                <p className="mt-2 text-xl sm:text-2xl font-bold">
                  <Counter end={n} suffix={s} />
                </p>
                <p className="text-xs text-white/80">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Picks */}
      <Section
        title="HomeVista's Top Picks"
        subtitle="Handpicked projects our experts love this week"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {topPicks.slice(0, 4).map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      </Section>

      {/* Prominent Projects */}
      <Section title="Prominent Projects to Explore" subtitle="From coveted addresses across India">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topPicks.slice(0, 3).map((p) => (
            <Link
              key={p.id}
              to="/property/$id"
              params={{ id: p.id }}
              className="group relative overflow-hidden rounded-2xl card-hover shadow-soft"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={800}
                height={600}
                className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              {p.offer && (
                <span className="absolute top-4 left-4 rounded-full bg-emerald-brand px-3 py-1 text-xs font-semibold text-white">
                  {p.offer}
                </span>
              )}
              <div className="absolute bottom-0 p-5 text-white">
                <p className="text-xs uppercase tracking-wide opacity-80">{p.builder}</p>
                <h3 className="mt-1 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-0.5 text-xs opacity-90 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {p.location}, {p.city}
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {p.price} · {p.bhk}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured Developers */}
      <Section
        title="Featured Developers"
        subtitle="Handpicked builders with a proven track record"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DEVELOPERS.slice(0, 6).map((d) => (
            <div key={d.id} className="rounded-2xl bg-card border border-border p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl gradient-brand text-primary-foreground font-display font-bold">
                  {d.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold truncate">{d.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    Est. {d.est} · {d.projects} projects
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{d.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {d.top.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Insights */}
      <Section
        title="Research and Insights"
        subtitle="Make informed decisions with data-backed reports"
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              I: TrendingUp,
              t: "Price Trends",
              d: "Track locality price movements across 50+ Indian cities.",
            },
            {
              I: Building2,
              t: "City Insights",
              d: "Livability, connectivity, schools and social infra scored.",
            },
            {
              I: LineChart,
              t: "Housing Research",
              d: "Quarterly reports on demand, supply and yields.",
            },
          ].map(({ I, t, d }) => (
            <Link
              to="/insights"
              key={t}
              className="group rounded-2xl bg-card border border-border p-6 card-hover"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <I className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Explore{" "}
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Newly added */}
      <Section title="Newly Added Properties" subtitle="Fresh listings — be the first to enquire">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newlyAdded.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      </Section>

      {/* Tools */}
      <Section title="Property Research Tools" subtitle="Calculators to help you plan every rupee">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { I: Calculator, t: "EMI Calculator", to: "/emi" },
            { I: ShieldCheck, t: "Eligibility Calculator", to: "/emi" },
            { I: Home, t: "Affordability Calculator", to: "/emi" },
            { I: Ruler, t: "Area Calculator", to: "/emi" },
          ].map(({ I, t, to }) => (
            <Link
              key={t}
              to={to}
              className="rounded-2xl border border-border bg-card p-5 card-hover flex items-center gap-3"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-brand/10 text-emerald-brand">
                <I className="h-5 w-5" />
              </div>
              <span className="font-semibold text-sm">{t}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* News */}
      <Section title="News and Articles" subtitle="From the HomeVista editorial desk">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <Link
              to="/blog"
              key={a.id}
              className="rounded-2xl bg-card border border-border overflow-hidden card-hover"
            >
              <div className="h-40 gradient-brand grid place-items-center text-primary-foreground font-display font-bold text-lg px-4 text-center">
                {a.category}
              </div>
              <div className="p-5">
                <p className="text-xs text-muted-foreground">
                  {a.date} · {a.author}
                </p>
                <h3 className="mt-2 font-display font-semibold leading-snug">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 animate-fade-up">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{title}</h2>
          {subtitle && <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}
