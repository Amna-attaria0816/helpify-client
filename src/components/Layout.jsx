// Top bar for signed-in users: role-based links, notification bell (polls every 20s), language switch.
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import api from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { useI18n } from "../lib/i18n.jsx";
import { Logo } from "./ui.jsx";

const LINKS = {
  Customer: [["/app", "dashboard", true], ["/app/new", "new_booking"], ["/app/wallet", "wallet"]],
  Provider: [["/provider", "open_jobs", true], ["/provider/jobs", "my_jobs"], ["/provider/application", "application"]],
  Admin: [["/admin", "overview", true], ["/admin/applications", "applications"], ["/admin/bookings", "bookings"], ["/admin/users", "users"], ["/admin/transactions", "transactions"]],
};

export function LangButton({ light }) {
  const { t, toggle } = useI18n();
  return (
    <button onClick={toggle} className={`px-3 py-1.5 text-sm border ${light ? "border-gold-300/50 text-gold-200 hover:bg-white/10" : "border-gold-300 text-wine-800 hover:bg-parchment-200"}`}>
      {t("lang_switch")}
    </button>
  );
}

function Bell() {
  const { t, lang } = useI18n();
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const box = useRef(null);
  const nav = useNavigate();

  const refresh = () => api.get("/notifications/unread-count").then((r) => setCount(r.data.count)).catch(() => {});
  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 20000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const close = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const toggle = async () => {
    if (!open) {
      const r = await api.get("/notifications", { params: { limit: 8 } });
      setItems(r.data.notifications);
    }
    setOpen(!open);
  };
  const readAll = async () => {
    await api.patch("/notifications/read-all");
    setItems((x) => x.map((n) => ({ ...n, read: true })));
    setCount(0);
  };
  const openOne = async (n) => {
    if (!n.read) {
      await api.patch(`/notifications/${n._id}/read`).catch(() => {});
      refresh();
    }
    setOpen(false);
    if (n.booking) nav(`/booking/${n.booking}`);
  };

  return (
    <div className="relative" ref={box}>
      <button onClick={toggle} aria-label={t("notifications")} className="relative p-2 text-wine-800 hover:bg-parchment-200">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6zM10 19a2 2 0 004 0" />
        </svg>
        {count > 0 && <span className="absolute -top-0.5 end-0 grid min-w-[18px] place-items-center bg-plum-800 px-1 text-[11px] font-semibold text-parchment-50">{count}</span>}
      </button>
      {open && (
        <div className="card absolute end-0 z-30 mt-2 w-80 max-w-[90vw]">
          <div className="flex items-center justify-between border-b border-gold-300 px-4 py-3">
            <p className="font-display text-lg font-semibold text-wine-800">{t("notifications")}</p>
            <button onClick={readAll} className="text-xs text-wine-700 underline">{t("mark_all")}</button>
          </div>
          <ul className="max-h-80 overflow-auto">
            {items.length === 0 && <li className="px-4 py-6 text-center text-sm text-ink-500">{t("empty_notifs")}</li>}
            {items.map((n) => (
              <li key={n._id}>
                <button onClick={() => openOne(n)} className={`block w-full px-4 py-3 text-start hover:bg-parchment-200/60 ${n.read ? "" : "bg-gold-200/40"}`}>
                  <p className="text-sm font-medium text-wine-800">{n.title}</p>
                  <p className="text-sm text-ink-700">{n.message}</p>
                  <p className="mt-0.5 text-xs text-ink-500">{new Date(n.createdAt).toLocaleString(lang === "ur" ? "ur-PK" : "en-GB")}</p>
                </button>
              </li>
            ))}
          </ul>
          <Link to="/notifications" onClick={() => setOpen(false)} className="block border-t border-gold-300 px-4 py-2.5 text-center text-sm text-wine-700 underline">{t("notifications")}</Link>
        </div>
      )}
    </div>
  );
}

export default function Layout() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const links = LINKS[user.role] || [];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-gold-300 bg-parchment-100/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
          <Link to="/"><Logo /></Link>
          <nav className="flex flex-1 gap-1 overflow-x-auto">
            {links.map(([to, key, end]) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `whitespace-nowrap border-b-2 px-3 py-2 text-sm transition-colors duration-300 ${isActive ? "border-gold-500 font-semibold text-wine-800" : "border-transparent text-ink-700 hover:text-wine-800"}`}>
                {t(key)}
              </NavLink>
            ))}
          </nav>
          <Bell />
          <LangButton />
          <div className="hidden text-end sm:block">
            <p className="text-sm font-medium leading-tight text-wine-800">{user.name}</p>
            <p className="text-xs text-ink-500">{t(user.role.toLowerCase())}</p>
          </div>
          <button className="btn-ghost !px-3 !py-1.5" onClick={() => { logout(); nav("/"); }}>{t("logout")}</button>
        </div>
      </header>
      <main key={pathname} className="page-enter mx-auto max-w-6xl px-5 py-10"><Outlet /></main>
    </div>
  );
}
