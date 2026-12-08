import { useEffect, useState } from "react";
import api, { errMsg, fileUrl } from "../../lib/api.js";
import { useI18n } from "../../lib/i18n.jsx";
import { dateTime } from "../../lib/format.js";
import { Alert, Badge, Empty, PageHead, Pager, Spinner } from "../../components/ui.jsx";

export default function Applications() {
  const { t, tr, lang } = useI18n();
  const [status, setStatus] = useState("Pending");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [rejecting, setRejecting] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => { setData(null); api.get("/providers/applications", { params: { status: status || undefined, page, limit: 6 } }).then((r) => setData(r.data)).catch((e) => setError(errMsg(e))); };
  useEffect(load, [status, page]);

  const decide = async (id, decision) => {
    setError(""); setBusy(true);
    try {
      await api.patch(`/providers/applications/${id}/review`, { decision, note: decision === "Rejected" ? note : undefined });
      setRejecting(null); setNote(""); load();
    } catch (e) { setError(errMsg(e)); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHead title={t("applications")} />
      <div className="mb-5 flex flex-wrap gap-2">
        {["Pending", "Approved", "Rejected", ""].map((s) => (
          <button key={s || "all"} aria-pressed={status === s} onClick={() => { setStatus(s); setPage(1); }} className={`border px-3 py-1.5 text-sm ${status === s ? "border-wine-900 bg-wine-800 text-parchment-50" : "border-gold-300 bg-parchment-50 hover:bg-parchment-200"}`}>{s ? tr("st", s) : t("all")}</button>
        ))}
      </div>
      <div className="mb-4"><Alert>{error}</Alert></div>
      {!data && !error && <Spinner />}
      {data && data.applications.length === 0 && <Empty>—</Empty>}
      <ul className="stagger space-y-4">
        {data?.applications.map((a) => (
          <li key={a._id} className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-2xl font-semibold text-wine-800">{a.user?.name}</p>
                <p className="text-sm text-ink-500">{a.user?.email}{a.user?.phone ? ` · ${a.user.phone}` : ""} · {dateTime(a.createdAt, lang)}</p>
              </div>
              <Badge value={a.status} />
            </div>
            <p className="mt-3 text-sm"><span className="text-ink-500">{t("categories_l")}: </span>{a.categories.map((c) => tr("cat", c)).join(", ")}</p>
            <p className="text-sm"><span className="text-ink-500">{t("areas_l")}: </span>{a.areas.join(", ")}</p>
            <p className="text-sm"><span className="text-ink-500">{t("experience")}: </span>{a.experienceYears}</p>
            {a.bio && <p className="mt-2 max-w-prose text-sm text-ink-700">{a.bio}</p>}
            <p className="mt-3 text-sm">
              <span className="text-ink-500">{t("documents")}: </span>
              {a.documents.map((d, i) => <a key={i} href={fileUrl(d.url)} target="_blank" rel="noreferrer" className="me-4 text-wine-700 underline">{d.label}</a>)}
            </p>
            {a.reviewNote && <p className="mt-2 border-s-2 border-plum-700 ps-3 text-sm">{a.reviewNote}</p>}

            {a.status === "Pending" && (rejecting === a._id ? (
              <div className="mt-4 space-y-3 border-t border-gold-300 pt-4">
                <textarea className="input" rows={2} placeholder={t("reject_reason")} value={note} onChange={(e) => setNote(e.target.value)} />
                <div className="flex gap-2"><button className="btn-danger" disabled={busy || !note.trim()} onClick={() => decide(a._id, "Rejected")}>{t("confirm")}</button><button className="btn-ghost" onClick={() => setRejecting(null)}>×</button></div>
              </div>
            ) : (
              <div className="mt-4 flex gap-2 border-t border-gold-300 pt-4">
                <button className="btn-primary" disabled={busy} onClick={() => decide(a._id, "Approved")}>{t("approve")}</button>
                <button className="btn-ghost" onClick={() => setRejecting(a._id)}>{t("reject")}</button>
              </div>
            ))}
          </li>
        ))}
      </ul>
      {data && <Pager page={page} total={data.total} limit={6} onChange={setPage} />}
    </>
  );
}
