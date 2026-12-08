import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { AREAS, CATEGORIES, STATUSES } from "../../lib/constants.js";
import { dateTime, pkr } from "../../lib/format.js";
import { Alert, Badge, Empty, PageHead, Pager, Spinner } from "../../components/ui.jsx";

const EMPTY = { q: "", status: "", category: "", area: "", paymentStatus: "", from: "", to: "" };

export default function Bookings() {
  const { t, tr, lang } = useI18n();
  const [f, setF] = useState(EMPTY);
  const [applied, setApplied] = useState(EMPTY);
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v));

  useEffect(() => {
    setData(null);
    api.get("/admin/bookings", { params: { ...clean(applied), page, limit: 10 } }).then((r) => setData(r.data)).catch((e) => setError(errMsg(e)));
  }, [applied, page]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const search = (e) => { e.preventDefault(); setPage(1); setApplied(f); };

  // The export route needs the token, so it is fetched with axios and saved as a file.
  const exportCsv = async () => {
    try {
      const r = await api.get("/admin/bookings/export.csv", { params: clean(applied), responseType: "blob" });
      const url = URL.createObjectURL(r.data);
      const a = document.createElement("a");
      a.href = url; a.download = "bookings.csv"; a.click();
      URL.revokeObjectURL(url);
    } catch (e) { setError(errMsg(e)); }
  };

  const sel = (k, label, opts, render = (x) => x) => (
    <select className="input" aria-label={label} value={f[k]} onChange={set(k)}>
      <option value="">{label}</option>
      {opts.map((o) => <option key={o} value={o}>{render(o)}</option>)}
    </select>
  );

  return (
    <>
      <PageHead title={t("bookings")} action={<button className="btn-ghost" onClick={exportCsv}>{t("export_csv")}</button>} />
      <form onSubmit={search} className="card mb-6 grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <input className="input lg:col-span-2" placeholder={t("search_ph")} value={f.q} onChange={set("q")} />
        {sel("status", t("status"), STATUSES, (s) => tr("st", s))}
        {sel("paymentStatus", t("payment"), ["Unpaid", "Paid", "Refunded"], (s) => tr("st", s))}
        {sel("category", t("category"), CATEGORIES, (c) => tr("cat", c))}
        {sel("area", t("area"), AREAS)}
        <input className="input" type="date" aria-label={t("from")} value={f.from} onChange={set("from")} />
        <input className="input" type="date" aria-label={t("to")} value={f.to} onChange={set("to")} />
        <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
          <button className="btn-primary">{t("search")}</button>
          <button type="button" className="btn-ghost" onClick={() => { setF(EMPTY); setApplied(EMPTY); setPage(1); }}>×</button>
        </div>
      </form>
      <div className="mb-4"><Alert>{error}</Alert></div>
      {!data && !error && <Spinner />}
      {data && data.bookings.length === 0 && <Empty>—</Empty>}
      {data && data.bookings.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead><tr><th className="th">{t("tracking")}</th><th className="th">{t("customer_l")}</th><th className="th">{t("provider_l")}</th><th className="th">{t("category")}</th><th className="th">{t("status")}</th><th className="th">{t("price")}</th></tr></thead>
            <tbody>
              {data.bookings.map((b) => (
                <tr key={b._id}>
                  <td className="td"><Link className="font-medium text-wine-700 underline" to={`/booking/${b._id}`}>{b.trackingNumber}</Link><p className="text-xs text-ink-500">{dateTime(b.scheduledAt, lang)}</p></td>
                  <td className="td">{b.customer?.name}</td>
                  <td className="td">{b.provider?.name || <span className="text-ink-500">{t("unassigned")}</span>}</td>
                  <td className="td">{tr("cat", b.category)}<p className="text-xs text-ink-500">{b.area}</p></td>
                  <td className="td"><div className="flex flex-col items-start gap-1"><Badge value={b.status} /><Badge value={b.paymentStatus} /></div></td>
                  <td className="td font-medium text-plum-800">{pkr(b.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && <Pager page={page} total={data.total} limit={10} onChange={setPage} />}
    </>
  );
}
