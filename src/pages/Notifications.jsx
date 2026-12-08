import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../lib/api.js";
import { useI18n } from "../lib/i18n.jsx";
import { Alert, Empty, PageHead, Pager, Spinner } from "../components/ui.jsx";

export default function Notifications() {
  const { t, lang } = useI18n();
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = () => api.get("/notifications", { params: { page, limit: 15 } }).then((r) => setData(r.data)).catch((e) => setError(errMsg(e)));
  useEffect(() => { load(); }, [page]);

  const readAll = async () => { await api.patch("/notifications/read-all"); load(); };

  return (
    <>
      <PageHead title={t("notifications")} action={<button className="btn-ghost" onClick={readAll}>{t("mark_all")}</button>} />
      <Alert>{error}</Alert>
      {!data && !error && <Spinner />}
      {data && data.notifications.length === 0 && <Empty>{t("empty_notifs")}</Empty>}
      <ul className="stagger space-y-2">
        {data?.notifications.map((n) => (
          <li key={n._id} className={`card px-5 py-4 ${n.read ? "" : "border-s-4 border-s-gold-500"}`}>
            <p className="font-medium text-wine-800">{n.title}</p>
            <p className="text-sm text-ink-700">{n.message}</p>
            <p className="mt-1 text-xs text-ink-500">{new Date(n.createdAt).toLocaleString(lang === "ur" ? "ur-PK" : "en-GB")}{n.booking && <> · <Link className="underline" to={`/booking/${n.booking}`}>{t("tracking")}</Link></>}</p>
          </li>
        ))}
      </ul>
      {data && <Pager page={page} total={data.total} limit={15} onChange={setPage} />}
    </>
  );
}
