import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PropertyCard } from "@/components/PropertyCard";
import { PROPERTIES, type Property } from "@/data/properties";

const CITIES = ["All", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai", "Delhi"];
const BHKS = ["Any", "1 BHK", "2 BHK", "3 BHK", "4 BHK+"];
const AMENITIES = ["Pool", "Gym", "Security", "Parking", "Garden", "Clubhouse"];
const POSSESSION = ["Any", "Ready to Move", "Under Construction"];
const POSTED = ["Any", "Owner", "Builder", "Operator"];

export function PropertyListingPage({
  type,
  title,
  subtitle,
}: {
  type?: Property["type"];
  title: string;
  subtitle: string;
}) {
  const [city, setCity] = useState("All");
  const [bhk, setBhk] = useState("Any");
  const [budget, setBudget] = useState(50000000);
  const [amens, setAmens] = useState<string[]>([]);
  const [poss, setPoss] = useState("Any");
  const [posted, setPosted] = useState("Any");
  const [sort, setSort] = useState("relevance");
  const [q, setQ] = useState("");
  const [openMobile, setOpenMobile] = useState(false);

  const filtered = useMemo(() => {
    let list = PROPERTIES.filter((p) => (type ? p.type === type : true));
    if (city !== "All") list = list.filter((p) => p.city === city);
    if (bhk !== "Any") list = list.filter((p) => p.bhk.includes(bhk.split(" ")[0]));
    list = list.filter((p) => p.priceValue <= budget);
    if (amens.length)
      list = list.filter((p) =>
        amens.every((a) => p.amenities.some((x) => x.toLowerCase().includes(a.toLowerCase()))),
      );
    if (poss !== "Any")
      list = list.filter((p) =>
        poss === "Ready to Move"
          ? p.possession.toLowerCase().includes("ready")
          : !p.possession.toLowerCase().includes("ready"),
      );
    if (posted !== "Any") list = list.filter((p) => p.postedBy === posted);
    if (q)
      list = list.filter((p) =>
        (p.title + p.location + p.city + p.builder).toLowerCase().includes(q.toLowerCase()),
      );
    if (sort === "low") list = [...list].sort((a, b) => a.priceValue - b.priceValue);
    if (sort === "high") list = [...list].sort((a, b) => b.priceValue - a.priceValue);
    return list;
  }, [type, city, bhk, budget, amens, poss, posted, q, sort]);

  const toggleAmen = (a: string) =>
    setAmens((s) => (s.includes(a) ? s.filter((x) => x !== a) : [...s, a]));

  const Filters = (
    <div className="space-y-5">
      <div>
        <label className="text-xs font-semibold uppercase text-muted-foreground">Search</label>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Locality, project, builder…"
          className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
        />
      </div>
      <FilterSelect label="City" value={city} onChange={setCity} options={CITIES} />
      <FilterSelect label="BHK" value={bhk} onChange={setBhk} options={BHKS} />
      <div>
        <label className="text-xs font-semibold uppercase text-muted-foreground">
          Budget (up to ₹{(budget / 10000000).toFixed(2)} Cr)
        </label>
        <input
          type="range"
          min={1000000}
          max={50000000}
          step={500000}
          value={budget}
          onChange={(e) => setBudget(+e.target.value)}
          className="mt-2 w-full accent-primary"
        />
      </div>
      <FilterSelect label="Possession" value={poss} onChange={setPoss} options={POSSESSION} />
      <FilterSelect label="Posted By" value={posted} onChange={setPosted} options={POSTED} />
      <div>
        <label className="text-xs font-semibold uppercase text-muted-foreground">Amenities</label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {AMENITIES.map((a) => (
            <button
              key={a}
              onClick={() => toggleAmen(a)}
              className={`rounded-full px-3 py-1 text-xs border transition ${amens.includes(a) ? "gradient-brand text-primary-foreground border-transparent" : "border-border bg-background hover:border-primary"}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block sticky top-20 self-start rounded-2xl border border-border bg-card p-5">
          <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </h3>
          {Filters}
        </aside>

        <div>
          <div className="flex items-center justify-between mb-4 gap-3">
            <p className="text-sm text-muted-foreground">{filtered.length} properties found</p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setOpenMobile(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm"
              >
                <option value="relevance">Relevance</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                No properties match your filters. Try widening your search.
              </div>
            )}
          </div>
        </div>
      </div>

      {openMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpenMobile(false)} />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-background p-5 overflow-y-auto animate-slide-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold">Filters</h3>
              <button
                onClick={() => setOpenMobile(false)}
                className="rounded-md p-1.5 hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {Filters}
            <button
              onClick={() => setOpenMobile(false)}
              className="mt-6 w-full rounded-lg gradient-brand py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}

function FilterSelect({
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
    <div>
      <label className="text-xs font-semibold uppercase text-muted-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
