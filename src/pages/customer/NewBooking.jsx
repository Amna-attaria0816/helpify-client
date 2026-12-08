import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { AREAS, CATEGORIES, PRICES } from "../../lib/constants.js";
import { pkr, tomorrowLocal } from "../../lib/format.js";
import { Alert, Field, PageHead } from "../../components/ui.jsx";

export default function NewBooking() {
  const { t, tr } = useI18n();
  const nav = useNavigate();
  const [f, setF] = useState({ category: CATEGORIES[0], area: AREAS[0], address: "", description: "", scheduledAt: tomorrowLocal() });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const r = await api.post("/bookings", { ...f, scheduledAt: new Date(f.scheduledAt).toISOString() });
      nav(`/booking/${r.data.booking._id}`, { state: { flash: t("booking_created") } });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead title={t("new_booking")} />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="card space-y-5 p-7">
          <Alert>{error}</Alert>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("category")}>
              <select className="input" value={f.category} onChange={set("category")}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{tr("cat", c)}</option>)}
              </select>
            </Field>
            <Field label={t("area")}>
              <select className="input" value={f.area} onChange={set("area")}>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </Field>
          </div>
          <Field label={t("address")}><input className="input" required maxLength={250} value={f.address} onChange={set("address")} /></Field>
          <Field label={t("when")}><input className="input" type="datetime-local" required min={tomorrowLocal().slice(0, 10) + "T00:00"} value={f.scheduledAt} onChange={set("scheduledAt")} /></Field>
          <Field label={t("description")}><textarea className="input" rows={3} maxLength={500} value={f.description} onChange={set("description")} /></Field>
          <button className="btn-primary !py-3" disabled={busy}>{busy ? t("loading") : t("book_cta")}</button>
        </form>

        <aside className="self-start border-s-2 border-gold-500 ps-6">
          <p className="text-sm text-ink-500">{t("pkr_hint")}</p>
          <p className="font-display text-5xl font-semibold text-plum-800">{pkr(PRICES[f.category])}</p>
          <p className="mt-4 font-display text-xl font-semibold text-wine-800">{tr("cat", f.category)}</p>
          <p className="text-sm text-ink-700">{tr("catd", f.category)}</p>
        </aside>
      </div>
    </>
  );
}
