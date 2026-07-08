import { Link } from "@/components/AppLink";
import { Heart, MessageCircle, MapPin, Home, Maximize2 } from "lucide-react";
import { useState } from "react";
import type { Property } from "@/data/properties";

export function PropertyCard({ p, compact = false }: { p: Property; compact?: boolean }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="group card-hover overflow-hidden rounded-2xl bg-card border border-border shadow-soft flex flex-col">
      <div className="relative overflow-hidden">
        <Link to="/property/$id" params={{ id: p.id }}>
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            width={800}
            height={600}
            className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {p.offer && (
          <span className="absolute top-3 left-3 rounded-full bg-emerald-brand px-3 py-1 text-xs font-semibold text-white shadow">
            {p.offer}
          </span>
        )}
        <button
          onClick={() => setSaved(!saved)}
          aria-label="Save"
          className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 backdrop-blur hover:bg-background transition"
        >
          <Heart
            className={`h-4 w-4 ${saved ? "fill-primary text-primary" : "text-foreground/60"}`}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display font-semibold text-base leading-tight truncate">{p.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {p.location}, {p.city}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Home className="h-3 w-3" />
            {p.bhk}
          </span>
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3 w-3" />
            {p.area}
          </span>
        </div>

        <div className="flex items-baseline justify-between">
          <p className="text-lg font-bold text-primary">{p.price}</p>
          <span className="text-xs text-muted-foreground">{p.propertyType}</span>
        </div>

        {!compact && (
          <div className="flex gap-2 pt-2 mt-auto">
            <Link
              to="/property/$id"
              params={{ id: p.id }}
              className="flex-1 rounded-lg gradient-brand text-primary-foreground text-sm font-semibold py-2 text-center hover:opacity-90 transition"
            >
              Contact
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="grid place-items-center h-9 w-9 rounded-lg bg-emerald-brand text-white hover:opacity-90 transition"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
