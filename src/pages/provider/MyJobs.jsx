import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { dateTime, pkr } from "../../lib/format.js";
import { Alert, Badge, Empty, PageHead, Pager, Spinner } from "../../components/ui.jsx";

export default function MyJobs() {
  const { t, tr, lang } = useI18n();
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/bookings", { params: { page, limit: 8 } }).then((r) => setData(r.data)).catch((e) => setError(errMsg(e)));
  }, [page]);

  return (
    <>
      <PageHead title={t("my_jobs")} />
      <Alert>{error}</Alert>
      {!data && !error && <Spinner />}
      {data && data.bookings.length === 0 && <Empty>{t("empty_my_jobs")}</Empty>}
      <ul className="stagger space-y-3">
        {data?.bookings.map((b) => (
          <li key={b._id}>
            <Link to={`/booking/${b._id}`} className="card-link flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-display text-2xl font-semibold text-wine-800">{tr("cat", b.category)}</p>
                <p className="text-sm text-ink-500">{b.trackingNumber} · {b.area} · {dateTime(b.scheduledAt, lang)}</p>
              </div>
              <div className="flex items-center gap-4"><span className="font-display text-xl text-plum-800">{pkr(b.price)}</span><Badge value={b.status} /></div>
            </Link>
          </li>
        ))}
      </ul>
      {data && <Pager page={page} total={data.total} limit={8} onChange={setPage} />}
    </>
  );
}
