import { useEffect, useState } from "react";
import api, { errMsg } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { dateTime, pkr } from "../../lib/format.js";
import { Alert, Badge, Empty, PageHead, Pager, Spinner } from "../../components/ui.jsx";

export default function Transactions() {
  const { t, tr, lang } = useI18n();
  const [f, setF] = useState({ q: "", type: "", status: "" });
  const [applied, setApplied] = useState(f);
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v));

  useEffect(() => {
    setData(null);
    api.get("/admin/transactions", { params: { ...clean(applied), page, limit: 12 } }).then((r) => setData(r.data)).catch((e) => setError(errMsg(e)));
  }, [applied, page]);

  return (
    <>
      <PageHead title={t("transactions")} />
      <form onSubmit={(e) => { e.preventDefault(); setPage(1); setApplied(f); }} className="card mb-6 flex flex-wrap gap-3 p-5">
        <input className="input !w-auto min-w-[220px] flex-1" placeholder={t("receipt_no")} value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
        <select className="input !w-auto" aria-label={t("status")} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>
          <option value="">{t("all")}</option>
          {["Topup", "Payment", "Refund"].map((x) => <option key={x} value={x}>{tr("st", x)}</option>)}
        </select>
        <select className="input !w-auto" aria-label={t("status")} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          <option value="">{t("all")}</option>
          {["Success", "Pending", "Failed"].map((x) => <option key={x} value={x}>{tr("st", x)}</option>)}
        </select>
        <button className="btn-primary">{t("search")}</button>
      </form>
      <div className="mb-4"><Alert>{error}</Alert></div>
      {!data && !error && <Spinner />}
      {data && data.transactions.length === 0 && <Empty>—</Empty>}
      {data && data.transactions.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead><tr><th className="th">{t("receipt_no")}</th><th className="th">{t("customer_l")}</th><th className="th">{t("status")}</th><th className="th">{t("price")}</th></tr></thead>
            <tbody>
              {data.transactions.map((x) => (
                <tr key={x._id}>
                  <td className="td"><p className="font-medium">{x.receiptNumber || "—"}</p><p className="text-xs text-ink-500">{dateTime(x.createdAt, lang)}{x.booking ? ` · ${x.booking.trackingNumber}` : ""}</p></td>
                  <td className="td">{x.user?.name}<p className="text-xs text-ink-500">{x.user?.email}</p></td>
                  <td className="td"><div className="flex flex-col items-start gap-1"><Badge value={x.type} tone="Accepted" /><Badge value={x.status} /></div></td>
                  <td className="td font-medium">{pkr(x.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && <Pager page={page} total={data.total} limit={12} onChange={setPage} />}
    </>
  );
}
