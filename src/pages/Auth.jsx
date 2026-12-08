import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth, homeFor } from "../lib/auth.jsx";
import { useI18n } from "../lib/i18n.jsx";
import { errMsg } from "../lib/api.js";
import { Alert, Field, Logo } from "../components/ui.jsx";
import { LangButton } from "../components/Layout.jsx";

function Shell({ title, children, footer }) {
  const { t } = useI18n();
  return (
    <div className="grid min-h-screen md:grid-cols-[1fr_1.1fr]">
      <aside className="hidden flex-col justify-between bg-wine-900 p-12 text-parchment-100 md:flex" style={{ backgroundImage: "radial-gradient(circle at 20% 90%, rgba(217,196,160,.16), transparent 50%)" }}>
        <Link to="/"><Logo light /></Link>
        <div>
          <p className="max-w-[14ch] font-display text-6xl font-semibold leading-[1.05] text-parchment-50">{t("tagline")}</p>
          <div className="mt-8 h-px w-24 bg-gold-500" />
        </div>
        <p className="text-sm text-gold-200">{t("footer_line")}</p>
      </aside>
      <main className="flex flex-col px-6 py-8 sm:px-14">
        <div className="mb-10 flex items-center justify-between">
          <Link to="/" className="md:invisible"><Logo /></Link>
          <LangButton />
        </div>
        <div className="mx-auto w-full max-w-md flex-1">
          <h1 className="text-5xl font-semibold">{title}</h1>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-sm text-ink-700">{footer}</p>
        </div>
      </main>
    </div>
  );
}

export function Login() {
  const { t } = useI18n();
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const u = await login(f.email, f.password);
      nav(homeFor(u.role), { replace: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  const demo = (email) => setF((x) => ({ ...x, email }));

  return (
    <Shell title={t("login")} footer={<>{t("register")}? <Link className="font-medium text-wine-700 underline" to="/register">{t("register")}</Link></>}>
      <form onSubmit={submit} className="space-y-5">
        <Alert>{error}</Alert>
        <Field label={t("email")}><input className="input" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></Field>
        <Field label={t("password")}><input className="input" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete="current-password" /></Field>
        <button className="btn-primary w-full !py-3" disabled={busy}>{busy ? t("loading") : t("login")}</button>
      </form>

      <div className="mt-10 border border-gold-300 bg-parchment-50 p-4">
        <p className="font-display text-lg font-semibold text-wine-800">{t("demo_title")}</p>
        <p className="mb-3 text-xs text-ink-500">{t("demo_hint")}</p>
        <div className="flex flex-wrap gap-2">
          {[["customer", "customer@helpify.test"], ["provider", "provider@helpify.test"], ["pending", "pending@helpify.test"], ["admin", "admin@helpify.test"]].map(([k, email]) => (
            <button key={k} type="button" onClick={() => demo(email)} className="border border-gold-300 px-3 py-1 text-xs text-wine-800 hover:bg-parchment-200">{k}</button>
          ))}
        </div>
      </div>
    </Shell>
  );
}

export function Register() {
  const { t } = useI18n();
  const { register } = useAuth();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const startRole = ["Customer", "Provider", "Admin"].includes(params.get("role")) ? params.get("role") : "Customer";
  const { lang } = useI18n();
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "", role: startRole, inviteCode: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const payload = { ...f, language: lang };
      if (f.role !== "Admin") delete payload.inviteCode;
      const u = await register(payload);
      // New providers go straight to the application form.
      nav(u.role === "Provider" ? "/provider/application" : homeFor(u.role), { replace: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell title={t("register")} footer={<>{t("login")}? <Link className="font-medium text-wine-700 underline" to="/login">{t("login")}</Link></>}>
      <form onSubmit={submit} className="space-y-5">
        <Alert>{error}</Alert>
        <Field label={t("role")}>
          <div className="grid grid-cols-3 gap-2">
            {["Customer", "Provider", "Admin"].map((r) => (
              <button key={r} type="button" onClick={() => setF({ ...f, role: r })} aria-pressed={f.role === r} className={`border px-3 py-2 text-sm ${f.role === r ? "border-wine-900 bg-wine-800 text-parchment-50" : "border-gold-300 bg-parchment-50 text-ink-700 hover:bg-parchment-200"}`}>
                {t(r.toLowerCase())}
              </button>
            ))}
          </div>
        </Field>
        <Field label={t("name")}><input className="input" required value={f.name} onChange={set("name")} autoComplete="name" /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t("email")}><input className="input" type="email" required value={f.email} onChange={set("email")} autoComplete="email" /></Field>
          <Field label={t("phone")}><input className="input" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></Field>
        </div>
        <Field label={t("password")} hint="8+"><input className="input" type="password" required minLength={8} value={f.password} onChange={set("password")} autoComplete="new-password" /></Field>
        {f.role === "Admin" && <Field label={t("invite")}><input className="input" required value={f.inviteCode} onChange={set("inviteCode")} /></Field>}
        <button className="btn-primary w-full !py-3" disabled={busy}>{busy ? t("loading") : t("register")}</button>
      </form>
    </Shell>
  );
}
