import { Link } from "@/components/AppLink";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Home } from "lucide-react";

export default function Login() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "register" && !form.name.trim()) return setErr("Enter your name");
    if (!form.email.includes("@")) return setErr("Enter a valid email");
    if (form.password.length < 6) return setErr("Password must be 6+ characters");
    setErr("");
    setOk(true);
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-elevated">
          <div className="flex items-center gap-2 justify-center">
            <span className="grid h-10 w-10 place-items-center rounded-xl gradient-brand text-primary-foreground">
              <Home className="h-5 w-5" />
            </span>
            <span className="font-display font-bold text-lg">HomeVista Realty</span>
          </div>
          <div className="mt-6 grid grid-cols-2 rounded-lg bg-secondary p-1">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-md py-2 text-sm font-semibold transition capitalize ${tab === t ? "bg-background shadow-soft text-primary" : "text-muted-foreground"}`}
              >
                {t}
              </button>
            ))}
          </div>

          {ok ? (
            <div className="mt-6 rounded-lg bg-emerald-brand/10 text-emerald-brand p-4 text-sm text-center">
              {tab === "login" ? "Welcome back!" : "Account created!"} Redirecting…
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-3">
              {tab === "register" && (
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
                />
              )}
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
              />
              {tab === "register" && (
                <input
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
                  }
                  placeholder="Phone"
                  className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
                />
              )}
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Password"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
              />
              {err && <p className="text-sm text-destructive">{err}</p>}
              <button className="w-full rounded-lg gradient-brand py-2.5 text-sm font-semibold text-primary-foreground">
                {tab === "login" ? "Sign in" : "Create account"}
              </button>
              <p className="text-xs text-center text-muted-foreground">
                By continuing you agree to our terms.{" "}
                <Link to="/" className="text-primary">
                  Back home
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  );
}
