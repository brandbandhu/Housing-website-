import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { DEVELOPERS } from "@/data/properties";

export const Route = createFileRoute("/developers")({
  head: () => ({ meta: [{ title: "Featured Developers — HomeVista Realty" }, { name: "description", content: "Discover top developers building tomorrow's homes." }] }),
  component: Developers,
});

function Developers() {
  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-3xl font-bold">Featured Developers</h1>
          <p className="mt-1 text-sm text-muted-foreground">Trusted builders with delivered legacies across India</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DEVELOPERS.map((d) => (
          <div key={d.id} className="rounded-2xl bg-card border border-border p-6 card-hover">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl gradient-brand text-primary-foreground font-display font-bold text-xl">{d.initials}</div>
              <div className="min-w-0">
                <h2 className="font-display font-semibold truncate">{d.name}</h2>
                <p className="text-xs text-muted-foreground">Est. {d.est} · {d.projects} projects</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{d.desc}</p>
            <div className="mt-4">
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Top Projects</p>
              <div className="flex flex-wrap gap-1.5">
                {d.top.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
