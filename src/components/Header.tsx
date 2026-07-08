import { Link } from "@/components/AppLink";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  MapPin,
  ChevronDown,
  ChevronRight,
  Home,
  Search,
  Building2,
  Globe2,
} from "lucide-react";

const NAV = [
  { label: "Buy", to: "/buy" },
  { label: "Rent", to: "/rent" },
  { label: "Commercial", to: "/commercial" },
  { label: "PG / Co-Living", to: "/pg" },
  { label: "Plots", to: "/plots" },
  { label: "Developers", to: "/developers" },
  { label: "EMI", to: "/emi" },
  { label: "Insights", to: "/insights" },
  { label: "Blog", to: "/blog" },
];

const POPULAR_CITIES = [
  "Mumbai",
  "Bengaluru",
  "Pune",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Delhi",
  "Noida",
  "Gurgaon",
  "Hyderabad",
  "Thane",
  "Navi Mumbai",
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!cityRef.current?.contains(event.target as Node)) setCityOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${scrolled ? "bg-background/85 backdrop-blur-md shadow-soft" : "bg-background"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-primary-foreground">
              <Home className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              HomeVista <span className="text-primary">Realty</span>
            </span>
          </Link>

          <div ref={cityRef} className="relative hidden lg:block">
            <button
              type="button"
              onClick={() => setCityOpen((value) => !value)}
              className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary transition"
              aria-expanded={cityOpen}
            >
              <MapPin className="h-4 w-4" /> All India{" "}
              <ChevronDown
                className={`h-3 w-3 transition-transform ${cityOpen ? "rotate-180" : ""}`}
              />
            </button>

            {cityOpen && <CitySelector />}
          </div>

          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {NAV.slice(0, 6).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-md px-3 py-2 text-foreground/80 hover:bg-secondary hover:text-primary transition"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              to="/post-property"
              className="rounded-lg bg-emerald-brand px-3 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              Post Property FREE
            </Link>
            <Link
              to="/login"
              className="rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition"
            >
              Login
            </Link>
          </div>

          <button
            className="lg:hidden rounded-md p-2 hover:bg-secondary"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-slide-in">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
            <button className="mb-2 inline-flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> All India
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                to="/post-property"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-emerald-brand px-3 py-2 text-center text-sm font-semibold text-white"
              >
                Post Free
              </Link>
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-primary px-3 py-2 text-center text-sm font-semibold text-primary"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function CitySelector() {
  return (
    <div className="absolute left-1/2 top-[calc(100%+0.75rem)] z-50 w-[min(90vw,560px)] -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-white text-foreground shadow-elevated animate-fade-up">
      <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-[2px] border-l border-t border-border bg-white" />

      <div className="relative p-4">
        <label className="flex h-12 items-center gap-3 rounded-lg border border-border bg-white px-4 text-muted-foreground shadow-sm focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/10">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground"
            placeholder="Search for city"
          />
        </label>
      </div>

      <div className="border-t border-border px-4 py-5">
        <p className="mb-3 text-sm font-bold text-foreground">Popular cities</p>
        <div className="grid grid-cols-3 gap-2">
          {POPULAR_CITIES.map((city) => (
            <button
              key={city}
              type="button"
              className="group flex h-11 items-center gap-2 rounded-lg border border-border bg-white px-3 text-left text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/50 hover:bg-primary/5"
            >
              <CityMark />
              <span className="truncate">{city}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-secondary/45 px-5 py-4 text-sm">
        <div className="flex items-center gap-3 font-medium text-foreground">
          <button type="button" className="hover:text-primary">
            All India
          </button>
          <span className="h-5 w-px bg-border" />
          <button type="button" className="hover:text-primary">
            International
          </button>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
        >
          View all cities <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function CityMark() {
  return (
    <span className="relative grid h-6 w-6 shrink-0 place-items-end text-primary">
      <Building2 className="h-5 w-5 stroke-[1.7]" />
      <Globe2 className="absolute left-0 top-0 h-3 w-3 text-yellow-400" />
    </span>
  );
}
