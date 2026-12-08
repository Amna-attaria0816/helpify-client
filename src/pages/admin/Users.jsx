import { useEffect, useState } from "react";
import api, { errMsg } from "../../lib/api.js";
import { useAuth } from "../../lib/auth.jsx";
import { useI18n } from "../../lib/i18n.jsx";
import { Alert, Empty, PageHead, Pager, Spinner, VerifiedMark } from "../../components/ui.jsx";

export default function Users() {
  const { t } = useI18n();
  const { user: me } = useAuth();
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [applied, setApplied] = useState({ q: "", role: "" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = () => { api.get("/admin/users", { params: { q: applied.q || undefined, role: applied.role || undefined, page, limit: 10 } }).then((r) => setData(r.data)).catch((e) => setError(errMsg(e))); };
  useEffect(load, [applied, page]);

  const toggle = async (u) => {
    setError("");
    try { await api.patch(`/admin/users/${u._id}/active`, { isActive: !u.isActive }); load(); } catch (e) { setError(errMsg(e)); }
  };

  return (
    <>
      <PageHead title={t("users")} />
      <form onSubmit={(e) => { e.preventDefault(); setPage(1); setApplied({ q, role }); }} className="card mb-6 flex flex-wrap gap-3 p-5">
        <input className="input !w-auto min-w-[220px] flex-1" placeholder={t("search_ph")} value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input !w-auto" value={role} onChange={(e) => setRole(e.target.value)} aria-label={t("role")}>
          <option value="">{t("all")}</option>
          {["Customer", "Provider", "Admin"].map((r) => <option key={r} value={r}>{t(r.toLowerCase())}</option>)}
        </select>
        <button className="btn-primary">{t("search")}</button>
      </form>
      <div className="mb-4"><Alert>{error}</Alert></div>
      {!data && !error && <Spinner />}
      {data && data.users.length === 0 && <Empty>—</Empty>}
      {data && data.users.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead><tr><th className="th">{t("name")}</th><th className="th">{t("role")}</th><th className="th">{t("status")}</th><th className="th" /></tr></thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u._id}>
                  <td className="td"><p className="font-medium">{u.name}</p><p className="text-xs text-ink-500">{u.email}{u.phone ? ` · ${u.phone}` : ""}</p></td>
                  <td className="td">{t(u.role.toLowerCase())}{u.isVerified && <div className="mt-1"><VerifiedMark label={t("verified")} /></div>}</td>
                  <td className="td"><span className={u.isActive ? "text-moss-700" : "text-plum-800"}>{u.isActive ? t("active") : t("disabled")}</span></td>
                  <td className="td text-end">{u._id !== me._id && <button className={u.isActive ? "btn-ghost !py-1.5" : "btn-primary !py-1.5"} onClick={() => toggle(u)}>{u.isActive ? t("disable") : t("enable")}</button>}</td>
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
