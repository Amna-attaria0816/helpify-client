// One booking, seen by customer, provider or admin. Actions shown depend on role and status.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import api, { errMsg, newKey } from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { useI18n } from "../lib/i18n.jsx";
import { NEXT_STEP } from "../lib/constants.js";
import { dateTime, pkr } from "../lib/format.js";
import { Alert, Badge, PageHead, Spinner, StarInput, Stars, Timeline, VerifiedMark } from "../components/ui.jsx";

function Row({ k, children }) {
  return (
    <div className="flex justify-between gap-6 border-b border-gold-300/60 py-2.5 text-sm">
      <dt className="text-ink-500">{k}</dt>
      <dd className="text-end font-medium">{children}</dd>
    </div>
  );
}

export default function BookingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { t, tr, lang } = useI18n();
  const flash = useLocation().state?.flash;
  const [b, setB] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [review, setReview] = useState(undefined);
  const [error, setError] = useState("");
  const [ok, setOk] = useState(flash || "");
  const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const payKey = useRef(newKey("pay")); // reused on retry so a double click or dropped connection never charges twice

  const isCustomer = user.role === "Customer";
  const isProvider = user.role === "Provider";

  const load = async () => {
    try {
      const { data } = await api.get(`/bookings/${id}`);
      setB(data.booking);
      if (data.booking.paymentStatus !== "Unpaid" && (isCustomer || user.role === "Admin")) {
        api.get(`/payments/bookings/${id}/receipt`).then((r) => setReceipt(r.data)).catch(() => setReceipt(null));
      } else setReceipt(null);
      if (data.booking.status === "Completed") {
        api.get(`/reviews/bookings/${id}`).then((r) => setReview(r.data.review)).catch(() => setReview(null));
      }
    } catch (e) {
      setError(errMsg(e));
    }
  };
  useEffect(() => { load(); }, [id]);

  const run = async (fn) => {
    setError(""); setOk(""); setBusy(true);
    try { await fn(); await load(); } catch (e) { setError(errMsg(e)); } finally { setBusy(false); }
  };

  const setStatus = (status) => run(async () => { await api.patch(`/bookings/${id}/status`, { status }); setOk(status === "Cancelled" ? t("cancelled_ok") : tr("st", status)); });

  const pay = () => run(async () => {
    try {
      const r = await api.post(`/payments/bookings/${id}/pay`, null, { headers: { "Idempotency-Key": payKey.current } });
      setOk(r.data.replayed ? t("replayed") : t("paid_ok"));
      payKey.current = newKey("pay");
    } catch (e) {
      if (e.response) payKey.current = newKey("pay"); // server gave a final answer; a new attempt is a new request
      throw e;
    }
  });

  const sendReview = (e) => { e.preventDefault(); run(async () => { await api.post(`/reviews/bookings/${id}`, { rating, comment }); setOk(t("review_thanks")); }); };

  const copyLink = async () => { await navigator.clipboard.writeText(receipt.trackingUrl); setOk(t("copied")); };

  if (error && !b) return <Alert>{error}</Alert>;
  if (!b) return <Spinner />;

  const canCancel =
    (isCustomer && ["Requested", "Accepted"].includes(b.status)) ||
    (isProvider && ["Accepted", "On the way"].includes(b.status)) ||
    (user.role === "Admin" && ["Requested", "Accepted", "On the way"].includes(b.status));
  const next = isProvider ? NEXT_STEP[b.status] : null;

  return (
    <>
      <PageHead title={tr("cat", b.category)} sub={`${b.trackingNumber} · ${b.area}`} action={<div className="flex gap-2"><Badge value={b.paymentStatus} /><Badge value={b.status} /></div>} />
      <div className="mb-6 space-y-3"><Alert>{error}</Alert><Alert kind="ok">{ok}</Alert></div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <section className="card p-7">
            <dl>
              <Row k={t("scheduled")}>{dateTime(b.scheduledAt, lang)}</Row>
              <Row k={t("address")}>{b.address}</Row>
              {b.description && <Row k={t("description")}>{b.description}</Row>}
              <Row k={t("price")}><span className="font-display text-xl text-plum-800">{pkr(b.price)}</span></Row>
              {!isCustomer && <Row k={t("customer_l")}>{b.customer?.name}{b.customer?.phone ? ` · ${b.customer.phone}` : ""}</Row>}
              <Row k={t("provider_l")}>
                {b.provider ? (
                  <span className="inline-flex flex-wrap items-center justify-end gap-3">
                    {b.provider.name}{!isCustomer ? "" : b.provider.phone ? ` · ${b.provider.phone}` : ""}
                    {b.provider.isVerified && <VerifiedMark label={t("verified")} />}
                    {b.provider.ratingCount > 0 && <span className="inline-flex items-center gap-1"><Stars value={b.provider.ratingAverage} size={14} /><span className="text-xs text-ink-500">{b.provider.ratingAverage} ({b.provider.ratingCount})</span></span>}
                  </span>
                ) : t("unassigned")}
              </Row>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              {isCustomer && b.paymentStatus === "Unpaid" && b.status !== "Cancelled" && (
                <button className="btn-gold" disabled={busy} onClick={pay}>{t("pay_now").replace("PKR", pkr(b.price))}</button>
              )}
              {next && <button className="btn-primary" disabled={busy} onClick={() => setStatus(next)}>{t("mark")} {tr("st", next)}</button>}
              {canCancel && <button className="btn-danger" disabled={busy} onClick={() => window.confirm(t("cancel_booking") + "?") && setStatus("Cancelled")}>{t("cancel_booking")}</button>}
              {isCustomer && error.toLowerCase().includes("insufficient") && <Link to="/app/wallet" className="btn-ghost">{t("top_up")}</Link>}
            </div>
          </section>

          {isCustomer && b.status === "Completed" && review !== undefined && (
            <section className="card p-7">
              <h2 className="mb-3 text-2xl font-semibold">{t("review_title")}</h2>
              {review ? (
                <div><Stars value={review.rating} size={22} />{review.comment && <p className="mt-2 text-ink-700">{review.comment}</p>}</div>
              ) : (
                <form onSubmit={sendReview} className="space-y-4">
                  <div><span className="label">{t("rating")}</span><StarInput value={rating} onChange={setRating} /></div>
                  <label className="block"><span className="label">{t("comment")}</span><textarea className="input" rows={3} maxLength={300} value={comment} onChange={(e) => setComment(e.target.value)} /></label>
                  <button className="btn-primary" disabled={busy}>{t("submit_review")}</button>
                </form>
              )}
            </section>
          )}

          {receipt && (
            <section className="card p-7">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="min-w-[220px] flex-1">
                  <h2 className="text-2xl font-semibold">{t("receipt")}</h2>
                  <dl className="mt-3">
                    <Row k={t("receipt_no")}>{receipt.receipt.receiptNumber}</Row>
                    <Row k={t("price")}>{pkr(receipt.receipt.amount)}</Row>
                    <Row k={t("balance")}>{pkr(receipt.receipt.balanceAfter)}</Row>
                    <Row k={t("created")}>{dateTime(receipt.receipt.paidAt, lang)}</Row>
                    {receipt.refund && <Row k={t("refunded_note")}>{pkr(receipt.refund.amount)} · {receipt.refund.receiptNumber}</Row>}
                  </dl>
                  <button className="btn-ghost mt-4" onClick={copyLink}>{t("copy_link")}</button>
                </div>
                <figure className="text-center">
                  <img src={receipt.qrCode} alt="QR" width="168" height="168" className="border border-gold-300 bg-white p-2" />
                  <figcaption className="mt-2 max-w-[168px] text-xs text-ink-500">{t("scan_track")}</figcaption>
                </figure>
              </div>
            </section>
          )}
        </div>

        <aside className="card self-start p-7">
          <h2 className="mb-5 text-2xl font-semibold">{t("status")}</h2>
          <Timeline status={b.status} history={b.statusHistory} />
        </aside>
      </div>
    </>
  );
}
