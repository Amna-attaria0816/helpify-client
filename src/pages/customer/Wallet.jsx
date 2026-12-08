import { useEffect, useRef, useState } from "react";
import api, { errMsg, newKey } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { dateTime, pkr } from "../../lib/format.js";
import { Alert, Badge, Empty, PageHead, Pager, Spinner } from "../../components/ui.jsx";

export default function Wallet() {
  const { t, tr, lang } = useI18n();
  const [balance, setBalance] = useState(null);
  const [tx, setTx] = useState(null);
  const [page, setPage] = useState(1);
  const [amount, setAmount] = useState("1000");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);
  // The same key is re-sent if the network drops, so a retry can never add funds twice.
  const key = useRef(newKey("topup"));

  const load = () => {
    api.get("/wallet").then((r) => setBalance(r.data.balance)).catch((e) => setError(errMsg(e)));
    api.get("/wallet/transactions", { params: { page, limit: 8 } }).then((r) => setTx(r.data)).catch((e) => setError(errMsg(e)));
  };
  useEffect(load, [page]);

  const topUp = async (e) => {
    e.preventDefault();
    setError(""); setOk(""); setBusy(true);
    try {
      const r = await api.post("/wallet/topup", { amount: Math.round(Number(amount) * 100) }, { headers: { "Idempotency-Key": key.current } });
      setOk(`${t("receipt_no")}: ${r.data.receipt.receiptNumber}`);
      key.current = newKey("topup");
      setPage(1);
      load();
    } catch (err) {
      setError(errMsg(err));
      if (err.response) key.current = newKey("topup"); // definitive answer from the server: next attempt is a new request
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead title={t("wallet")} />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="bg-wine-900 p-8 text-parchment-100" style={{ backgroundImage: "radial-gradient(circle at 90% 0%, rgba(217,196,160,.2), transparent 55%)" }}>
            <p className="text-sm text-gold-200">{t("balance")}</p>
            <p className="mt-1 font-display text-6xl font-semibold text-parchment-50">{balance === null ? "…" : pkr(balance)}</p>
          </div>
          <form onSubmit={topUp} className="card space-y-4 p-6">
            <Alert>{error}</Alert>
            <Alert kind="ok">{ok}</Alert>
            <label className="block">
              <span className="label">{t("amount_pkr")}</span>
              <input className="input" type="number" min="100" max="50000" step="1" required value={amount} onChange={(e) => setAmount(e.target.value)} />
              <span className="mt-1 block text-xs text-ink-500">{t("topup_hint")}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {[500, 1000, 5000].map((n) => <button type="button" key={n} onClick={() => setAmount(String(n))} className="border border-gold-300 px-3 py-1 text-sm hover:bg-parchment-200">{n.toLocaleString()}</button>)}
            </div>
            <button className="btn-gold" disabled={busy}>{busy ? t("loading") : t("top_up")}</button>
          </form>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-semibold">{t("history")}</h2>
          {!tx && <Spinner />}
          {tx && tx.transactions.length === 0 && <Empty>{t("no_tx")}</Empty>}
          {tx && tx.transactions.length > 0 && (
            <div className="card overflow-x-auto">
              <table className="w-full">
                <thead><tr><th className="th">{t("receipt_no")}</th><th className="th">{t("status")}</th><th className="th">{t("price")}</th><th className="th">{t("balance")}</th></tr></thead>
                <tbody>
                  {tx.transactions.map((x) => (
                    <tr key={x._id}>
                      <td className="td"><p className="font-medium">{x.receiptNumber}</p><p className="text-xs text-ink-500">{dateTime(x.createdAt, lang)}{x.booking ? ` · ${x.booking.trackingNumber}` : ""}</p></td>
                      <td className="td"><Badge value={x.type} tone={x.type === "Payment" ? "Pending" : x.type === "Refund" ? "Refunded" : "Paid"} /></td>
                      <td className={`td font-medium ${x.type === "Payment" ? "text-plum-800" : "text-moss-700"}`}>{x.type === "Payment" ? "−" : "+"}{pkr(x.amount)}</td>
                      <td className="td">{pkr(x.balanceAfter)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tx && <Pager page={page} total={tx.total} limit={8} onChange={setPage} />}
        </div>
      </div>
    </>
  );
}
