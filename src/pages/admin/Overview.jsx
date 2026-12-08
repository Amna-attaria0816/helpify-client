import { useEffect, useState } from "react";
import api, { errMsg } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { pkr } from "../../lib/format.js";
import { Alert, PageHead, Spinner } from "../../components/ui.jsx";

function Stat({ label, value, tone = "text-wine-800" }) {
  return (
    <div className="border-t-2 border-gold-500 pt-3">
      <p className="text-sm text-ink-500">{label}</p>
      <p className={`font-display text-4xl font-semibold ${tone}`}>{value}</p>
    </div>
  );
}

// Horizontal bars in plain divs: easy to read, nothing to install.
function Bars({ title, rows, fmt = (n) => n }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <section className="card p-6">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="mb-1 flex justify-between text-sm"><span>{r.label}</span><span className="font-medium">{fmt(r.value)}</span></div>
            <div className="h-2 bg-parchment-200"><div className="h-2 bg-wine-800" style={{ width: `${(r.value / max) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Overview() {
  const { t, tr } = useI18n();
  const [s, setS] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get("/admin/stats").then((r) => setS(r.data)).catch((e) => setError(errMsg(e))); }, []);

  if (error) return <Alert>{error}</Alert>;
  if (!s) return <Spinner />;

  const days = s.revenue.dailyLast14Days;
  const maxDay = Math.max(...days.map((d) => d.amount), 1);

  return (
    <>
      <PageHead title={t("overview")} sub={t("rev_sim")} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t("stat_bookings")} value={s.totals.bookings} />
        <Stat label={t("stat_customers")} value={s.totals.customers} />
        <Stat label={t("stat_providers")} value={s.totals.providers} />
        <Stat label={t("stat_verified")} value={s.totals.verifiedProviders} />
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t("net_revenue")} value={pkr(s.revenue.netRevenue)} tone="text-plum-800" />
        <Stat label={t("commission")} value={pkr(s.revenue.platformCommission)} tone="text-plum-800" />
        <Stat label={t("payouts")} value={pkr(s.revenue.providerPayouts)} tone="text-plum-800" />
        <Stat label={t("refunds")} value={pkr(s.revenue.refunds)} tone="text-plum-800" />
      </div>

      <section className="card mt-10 p-6">
        <h2 className="mb-5 text-2xl font-semibold">{t("daily")}</h2>
        {days.length === 0 ? <p className="text-sm text-ink-500">—</p> : (
          <div className="flex h-44 items-end gap-2" role="img" aria-label={t("daily")}>
            {days.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center justify-end gap-1" title={`${d.date}: ${pkr(d.amount)}`}>
                <div className="w-full bg-gold-500" style={{ height: `${Math.max((d.amount / maxDay) * 100, 4)}%` }} />
                <span className="text-[10px] text-ink-500">{d.date.slice(5)}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Bars title={t("by_status")} rows={Object.entries(s.byStatus).map(([k, v]) => ({ label: tr("st", k), value: v }))} />
        <Bars title={t("by_category")} rows={Object.entries(s.byCategory).map(([k, v]) => ({ label: tr("cat", k), value: v }))} />
        <Bars title={t("by_area")} rows={Object.entries(s.byArea).map(([k, v]) => ({ label: k, value: v }))} />
      </div>
    </>
  );
}
