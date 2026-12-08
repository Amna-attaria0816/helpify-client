import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errMsg } from "../../lib/api.js";
import { useAuth } from "../../lib/auth.jsx";
import { useI18n } from "../../lib/i18n.jsx";
import { dateTime, pkr } from "../../lib/format.js";
import { Alert, Empty, PageHead, Spinner } from "../../components/ui.jsx";

export default function OpenJobs() {
  const { user, refresh } = useAuth();
  const { t, tr, lang } = useI18n();
  const nav = useNavigate();
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  const load = () => api.get("/bookings/open").then((r) => setJobs(r.data.bookings)).catch((e) => { setError(errMsg(e)); setJobs([]); });
  useEffect(() => { refresh(); }, []);
  useEffect(() => {
    if (!user.isVerified) return setJobs([]);
    load();
    const id = setInterval(load, 20000); // new jobs appear without a manual refresh
    return () => clearInterval(id);
  }, [user.isVerified]);

  const accept = async (id) => {
    setError(""); setBusyId(id);
    try {
      await api.patch(`/bookings/${id}/status`, { status: "Accepted" });
      nav(`/booking/${id}`);
    } catch (e) {
      setError(errMsg(e)); // 409 when another provider was faster
      load();
    } finally { setBusyId(""); }
  };

  if (!user.isVerified) {
    return (
      <>
        <PageHead title={t("open_jobs")} />
        <div className="card max-w-xl p-8">
          <p className="font-display text-2xl font-semibold text-wine-800">{t("app_none")}</p>
          <p className="mt-2 text-ink-700">{t("app_pending")}</p>
          <Link to="/provider/application" className="btn-primary mt-5">{t("application")}</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHead title={t("open_jobs")} />
      <div className="mb-4"><Alert>{error}</Alert></div>
      {!jobs && <Spinner />}
      {jobs && jobs.length === 0 && <Empty>{t("empty_jobs")}</Empty>}
      <ul className="stagger space-y-3">
        {jobs?.map((j) => (
          <li key={j._id} className="card flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="font-display text-2xl font-semibold text-wine-800">{tr("cat", j.category)}</p>
              <p className="text-sm text-ink-500">{j.trackingNumber} · {j.area} · {dateTime(j.scheduledAt, lang)}</p>
              {j.description && <p className="mt-1 max-w-prose text-sm text-ink-700">{j.description}</p>}
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display text-xl text-plum-800">{pkr(j.price)}</span>
              <button className="btn-primary" disabled={busyId === j._id} onClick={() => accept(j._id)}>{t("accept_job")}</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
