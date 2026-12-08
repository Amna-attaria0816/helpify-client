// Public tracking page. Reached by the QR code on a receipt: /track/:token. No login needed.
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { errMsg } from "../lib/api.js";
import { useI18n } from "../lib/i18n.jsx";
import { Alert, Badge, Logo, Spinner, Timeline, VerifiedMark } from "../components/ui.jsx";
import { LangButton } from "../components/Layout.jsx";
import { dateTime } from "../lib/format.js";

export default function Track() {
  const { token } = useParams();
  const { t, tr, lang } = useI18n();
  const nav = useNavigate();
  const [code, setCode] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return setData(null);
    setLoading(true);
    setError("");
    api
      .get(`/public/track/${token}`)
      .then((r) => setData(r.data.tracking))
      .catch((e) => setError(e.response?.status === 404 ? t("track_notfound") : errMsg(e)))
      .finally(() => setLoading(false));
  }, [token]);

  const go = (e) => {
    e.preventDefault();
    const clean = code.trim().split("/").pop();
    if (clean) nav(`/track/${clean}`);
  };

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-5">
        <Link to="/"><Logo /></Link>
        <LangButton />
      </header>
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-6">
        <h1 className="text-5xl font-semibold">{t("track_title")}</h1>
        {!token && <p className="mt-2 text-ink-500">{t("track_sub")}</p>}

        {!token && (
          <form onSubmit={go} className="mt-8 flex gap-3">
            <input className="input" placeholder={t("track_token")} value={code} onChange={(e) => setCode(e.target.value)} />
            <button className="btn-primary whitespace-nowrap">{t("track_go")}</button>
          </form>
        )}

        <div className="mt-8">
          {loading && <Spinner />}
          {error && <Alert>{error}</Alert>}
          {data && (
            <article className="card p-7 sm:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-ink-500">{t("tracking")}</p>
                  <p className="font-display text-4xl font-semibold text-wine-800">{data.trackingNumber}</p>
                </div>
                <Badge value={data.status} />
              </div>
              <dl className="mt-6 grid gap-4 border-y border-gold-300 py-5 text-sm sm:grid-cols-3">
                <div><dt className="text-ink-500">{t("category")}</dt><dd className="font-medium">{tr("cat", data.category)}</dd></div>
                <div><dt className="text-ink-500">{t("area")}</dt><dd className="font-medium">{data.area}</dd></div>
                <div><dt className="text-ink-500">{t("scheduled")}</dt><dd className="font-medium">{dateTime(data.scheduledAt, lang)}</dd></div>
                <div className="sm:col-span-3">
                  <dt className="text-ink-500">{t("provider_l")}</dt>
                  <dd className="font-medium">
                    {data.provider ? (<span className="inline-flex items-center gap-3">{data.provider.firstName}{data.provider.isVerified && <VerifiedMark label={t("verified")} />}</span>) : t("unassigned")}
                  </dd>
                </div>
              </dl>
              <div className="mt-6"><Timeline status={data.status} history={data.timeline} /></div>
              <p className="mt-8 text-xs text-ink-500">{t("track_private")}</p>
            </article>
          )}
        </div>
      </main>
    </div>
  );
}
