// Provider onboarding: shows the application status, or the form (first time or after rejection).
import { useEffect, useState } from "react";
import api, { errMsg } from "../../lib/api.js";
import { useAuth } from "../../lib/auth.jsx";
import { useI18n } from "../../lib/i18n.jsx";
import { AREAS, CATEGORIES } from "../../lib/constants.js";
import { Alert, Badge, Field, PageHead, Spinner } from "../../components/ui.jsx";

function Check({ checked, onChange, children }) {
  return (
    <label className={`flex cursor-pointer items-center gap-2 border px-3 py-2 text-sm ${checked ? "border-wine-800 bg-wine-100 text-wine-900" : "border-gold-300 bg-parchment-50 hover:bg-parchment-200"}`}>
      <input type="checkbox" className="accent-wine-800" checked={checked} onChange={onChange} />
      {children}
    </label>
  );
}

export default function Application() {
  const { refresh } = useAuth();
  const { t, tr } = useI18n();
  const [app, setApp] = useState(undefined);
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState({ categories: [], areas: [], experienceYears: 1, bio: "" });
  const [docs, setDocs] = useState([{ file: null, label: "CNIC" }]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => api.get("/providers/application/me").then((r) => setApp(r.data.application)).catch((e) => { setError(errMsg(e)); setApp(null); });
  useEffect(() => { load(); refresh(); }, []);

  const toggle = (k, v) => setF((x) => ({ ...x, [k]: x[k].includes(v) ? x[k].filter((i) => i !== v) : [...x[k], v] }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const chosen = docs.filter((d) => d.file);
    if (!f.categories.length || !f.areas.length || !chosen.length) return setError(t("required_all"));
    const body = new FormData();
    body.append("categories", JSON.stringify(f.categories));
    body.append("areas", JSON.stringify(f.areas));
    body.append("experienceYears", f.experienceYears);
    body.append("bio", f.bio);
    chosen.forEach((d) => { body.append("documents", d.file); body.append("labels", d.label || "Document"); });
    setBusy(true);
    try {
      await api.post("/providers/apply", body);
      setEditing(false);
      await load();
    } catch (err) { setError(errMsg(err)); } finally { setBusy(false); }
  };

  if (app === undefined) return <Spinner />;
  const showForm = !app || editing;

  return (
    <>
      <PageHead title={showForm ? t("apply_title") : t("application")} />
      {!showForm && (
        <section className="card max-w-2xl space-y-4 p-8">
          <div className="flex items-center gap-3"><Badge value={app.status} /><p className="font-display text-2xl font-semibold text-wine-800">{t(app.status === "Approved" ? "app_approved" : app.status === "Rejected" ? "app_rejected" : "app_pending")}</p></div>
          {app.reviewNote && <p className="border-s-2 border-plum-700 ps-4 text-sm"><span className="text-ink-500">{t("review_note")}: </span>{app.reviewNote}</p>}
          <p className="text-sm text-ink-700">{app.categories.map((c) => tr("cat", c)).join(", ")} · {app.areas.join(", ")}</p>
          {app.status === "Rejected" && <button className="btn-primary" onClick={() => setEditing(true)}>{t("reapply")}</button>}
        </section>
      )}

      {showForm && (
        <form onSubmit={submit} className="card max-w-3xl space-y-6 p-8">
          <Alert>{error}</Alert>
          <div><span className="label">{t("categories_l")}</span><div className="grid gap-2 sm:grid-cols-3">{CATEGORIES.map((c) => <Check key={c} checked={f.categories.includes(c)} onChange={() => toggle("categories", c)}>{tr("cat", c)}</Check>)}</div></div>
          <div><span className="label">{t("areas_l")}</span><div className="grid gap-2 sm:grid-cols-4">{AREAS.map((a) => <Check key={a} checked={f.areas.includes(a)} onChange={() => toggle("areas", a)}>{a}</Check>)}</div></div>
          <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
            <Field label={t("experience")}><input className="input" type="number" min="0" max="60" value={f.experienceYears} onChange={(e) => setF({ ...f, experienceYears: e.target.value })} /></Field>
            <Field label={t("bio")}><textarea className="input" rows={2} maxLength={500} value={f.bio} onChange={(e) => setF({ ...f, bio: e.target.value })} /></Field>
          </div>
          <div>
            <span className="label">{t("documents")}</span>
            <div className="space-y-2">
              {docs.map((d, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[1fr_2fr]">
                  <input className="input" aria-label={t("doc_label")} placeholder={t("doc_label")} value={d.label} onChange={(e) => setDocs(docs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
                  <input className="input" type="file" accept="image/*,application/pdf" onChange={(e) => setDocs(docs.map((x, j) => (j === i ? { ...x, file: e.target.files[0] } : x)))} />
                </div>
              ))}
            </div>
            {docs.length < 5 && <button type="button" className="mt-2 text-sm text-wine-700 underline" onClick={() => setDocs([...docs, { file: null, label: "" }])}>+ {t("doc_label")}</button>}
          </div>
          <button className="btn-primary !py-3" disabled={busy}>{busy ? t("loading") : t("submit_app")}</button>
        </form>
      )}
    </>
  );
}
