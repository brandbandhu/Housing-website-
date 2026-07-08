import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ARTICLES } from "@/data/properties";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title: "Blog & News — HomeVista Realty" }, { name: "description", content: "Real estate news, trends and buying guides from HomeVista." }] }),
  component: Blog,
});

function Blog() {
  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-3xl font-bold">Blog & News</h1>
          <p className="mt-1 text-sm text-muted-foreground">Ideas, trends and guides for Indian real estate</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...ARTICLES, ...ARTICLES].map((a, i) => (
          <article key={i} className="rounded-2xl bg-card border border-border overflow-hidden card-hover">
            <div className="h-40 gradient-brand grid place-items-center text-primary-foreground font-display font-bold text-lg">{a.category}</div>
            <div className="p-5">
              <p className="text-xs text-muted-foreground">{a.date} · {a.author}</p>
              <h3 className="mt-2 font-display font-semibold leading-snug">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
              <a href="#" className="mt-3 inline-block text-sm font-semibold text-primary">Read more →</a>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
