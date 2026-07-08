import { Link } from "@/components/AppLink";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Home } from "lucide-react";

const COLS = [
  {
    title: "For Buyers",
    links: [
      ["Buy Home", "/buy"],
      ["Plots", "/plots"],
      ["Home Loans", "/emi"],
      ["Insights", "/insights"],
    ],
  },
  {
    title: "For Tenants",
    links: [
      ["Rent Home", "/rent"],
      ["PG / Co-Living", "/pg"],
      ["Commercial", "/commercial"],
      ["Post Property", "/post-property"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Contact", "/contact"],
      ["Blog", "/blog"],
      ["Developers", "/developers"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Mumbai", "/buy"],
      ["Bangalore", "/buy"],
      ["Pune", "/buy"],
      ["Hyderabad", "/buy"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-primary-foreground">
                <Home className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold">HomeVista Realty</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              India's trusted place to find your dream home. 7K+ verified listings added daily
              across every major city.
            </p>
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" /> +91 98765 43210
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" /> hello@homevista.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Bandra Kurla Complex, Mumbai
              </p>
            </div>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-background hover:gradient-brand hover:text-primary-foreground transition text-muted-foreground"
                >
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="font-display font-semibold text-sm mb-4">{c.title}</h4>
              <ul className="space-y-2 text-sm">
                {c.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-muted-foreground hover:text-primary transition">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} HomeVista Realty. All rights reserved.</p>
          <p>Made with care · Privacy · Terms · Sitemap</p>
        </div>
      </div>
    </footer>
  );
}
