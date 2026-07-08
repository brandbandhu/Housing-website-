import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.includes("@") ||
      form.phone.replace(/\D/g, "").length !== 10 ||
      !form.msg.trim()
    ) {
      setErr("Please fill all fields correctly");
      return;
    }
    setErr("");
    setSent(true);
  };

  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-3xl font-bold">Get in Touch</h1>
          <p className="mt-1 text-sm text-muted-foreground">We'd love to hear from you</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          {[
            { I: Phone, t: "Phone", v: "+91 98765 43210" },
            { I: Mail, t: "Email", v: "hello@homevista.com" },
            { I: MapPin, t: "Office", v: "BKC, Mumbai 400051, India" },
            { I: MessageCircle, t: "WhatsApp", v: "+91 98765 43210" },
          ].map(({ I, t, v }) => (
            <div
              key={t}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <I className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t}</p>
                <p className="font-semibold">{v}</p>
              </div>
            </div>
          ))}
          <div className="rounded-xl overflow-hidden border border-border h-56 bg-secondary grid place-items-center text-muted-foreground text-sm">
            <div className="text-center">
              <MapPin className="h-8 w-8 text-primary mx-auto" />
              <p className="mt-2">Google Map placeholder</p>
            </div>
          </div>
        </div>

        {sent ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <CheckCircle2 className="h-14 w-14 mx-auto text-emerald-brand" />
            <h2 className="mt-4 font-display text-2xl font-bold">Message received!</h2>
            <p className="mt-2 text-muted-foreground">We'll respond within one business day.</p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="rounded-2xl border border-border bg-card p-6 space-y-4"
          >
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
            />
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
            />
            <input
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
              }
              placeholder="Phone"
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
            />
            <textarea
              value={form.msg}
              onChange={(e) => setForm({ ...form, msg: e.target.value })}
              placeholder="Your message"
              rows={5}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
            />
            {err && <p className="text-sm text-destructive">{err}</p>}
            <button className="w-full rounded-lg gradient-brand py-3 text-sm font-semibold text-primary-foreground">
              Send message
            </button>
          </form>
        )}
      </div>
    </PageShell>
  );
}
