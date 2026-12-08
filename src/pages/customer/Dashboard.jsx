import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { STATUSES } from "../../lib/constants.js";
import { dateTime, pkr } from "../../lib/format.js";
import { Alert, Badge, Empty, PageHead, Pager, Spinner } from "../../components/ui.jsx";

export default function CustomerHome() {
  const { t, tr, lang } = useI18n();
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setData(null);
    api.get("/bookings", { params: { page, limit: 8, status: status || undefined } })
      .then((r) => setData(r.data))
      .catch((e) => setError(errMsg(e)));
  }, [status, page]);

  return (
    <>
      <PageHead title={t("dashboard")} action={<Link to="/app/new" className="btn-primary">{t("new_booking")}</Link>} />
      <div className="mb-5 flex flex-wrap gap-2">
        {["", ...STATUSES].map((s) => (
          <button key={s || "all"} onClick={() => { setStatus(s); setPage(1); }} aria-pressed={status === s} className={`border px-3 py-1.5 text-sm ${status === s ? "border-wine-900 bg-wine-800 text-parchment-50" : "border-gold-300 bg-parchment-50 hover:bg-parchment-200"}`}>
            {s ? tr("st", s) : t("all")}
          </button>
        ))}
      </div>
      <Alert>{error}</Alert>
      {!data && !error && <Spinner />}
      {data && data.bookings.length === 0 && <Empty>{t("empty_bookings")}</Empty>}
      {data && data.bookings.length > 0 && (
        <ul className="stagger space-y-3">
          {data.bookings.map((b) => (
            <li key={b._id}>
              <Link to={`/booking/${b._id}`} className="card-link flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-wine-800">{tr("cat", b.category)}</p>
                  <p className="text-sm text-ink-500">{b.trackingNumber} · {b.area} · {dateTime(b.scheduledAt, lang)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-xl text-plum-800">{pkr(b.price)}</span>
                  <Badge value={b.paymentStatus} />
                  <Badge value={b.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {data && <Pager page={page} total={data.total} limit={8} onChange={setPage} />}
    </>
  );
}
