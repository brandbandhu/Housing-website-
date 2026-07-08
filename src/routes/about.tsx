import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Award, Users, Building2, HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us — HomeVista Realty" }, { name: "description", content: "HomeVista Realty is on a mission to make home buying transparent, joyful and effortless." }] }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <section className="relative overflow-hidden gradient-brand text-primary-foreground">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold">Homes, reimagined.</h1>
          <p className="mt-4 text-lg opacity-90 max-w-2xl mx-auto">HomeVista Realty is on a mission to make property discovery transparent, joyful and effortless for every Indian.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { I: Building2, n: "12,500+", l: "Verified properties" },
          { I: Users, n: "2M+", l: "Happy home-seekers" },
          { I: Award, n: "480+", l: "Trusted developers" },
          { I: HeartHandshake, n: "50+", l: "Cities served" },
        ].map(({ I, n, l }) => (
          <div key={l} className="rounded-2xl border border-border bg-card p-6 text-center card-hover">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><I className="h-6 w-6" /></div>
            <p className="mt-4 font-display text-2xl font-bold">{n}</p>
            <p className="text-sm text-muted-foreground">{l}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-20 space-y-6 text-muted-foreground">
        <h2 className="font-display text-2xl font-bold text-foreground">Our story</h2>
        <p>Founded in 2019, HomeVista Realty grew from a small Mumbai office into India's most-loved property marketplace. We built the platform we always wished existed — one that puts buyers first, verifies every listing, and treats owners as partners.</p>
        <h2 className="font-display text-2xl font-bold text-foreground">What we stand for</h2>
        <p>Transparency in pricing. Honesty in listings. A team that answers when you call. We're building the future of real estate — one delighted family at a time.</p>
      </section>
    </PageShell>
  );
}
