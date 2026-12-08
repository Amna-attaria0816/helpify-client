// Small shared pieces: logo, badges, status timeline, stars, alerts, tables.
import { useI18n } from "../lib/i18n.jsx";
import { FLOW } from "../lib/constants.js";
import { dateTime } from "../lib/format.js";

export function Logo({ light = false, size = "text-2xl" }) {
  const { t } = useI18n();
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" fill={light ? "#D9C4A0" : "#5B1F2A"} />
        <rect x="7" y="7" width="50" height="50" fill="none" stroke={light ? "#5B1F2A" : "#D9C4A0"} strokeWidth="1.5" />
        <path d="M20 46V18M44 46V18M20 32h24" stroke={light ? "#5B1F2A" : "#D9C4A0"} strokeWidth="4" fill="none" />
      </svg>
      <span className={`font-display font-semibold tracking-tight ${size} ${light ? "text-parchment-50" : "text-wine-800"}`}>
        {t("brand")}
      </span>
    </span>
  );
}

const TONES = {
  Requested: "bg-gold-200 text-gold-700 border-gold-300",
  Accepted: "bg-moss-100 text-moss-800 border-moss-700/30",
  "On the way": "bg-moss-100 text-moss-800 border-moss-700/30",
  "In progress": "bg-wine-800 text-parchment-50 border-wine-900",
  Completed: "bg-wine-900 text-gold-200 border-wine-950",
  Cancelled: "bg-plum-100 text-plum-800 border-plum-700/30",
  Unpaid: "bg-gold-200 text-gold-700 border-gold-300",
  Paid: "bg-moss-100 text-moss-800 border-moss-700/30",
  Refunded: "bg-plum-100 text-plum-800 border-plum-700/30",
  Pending: "bg-gold-200 text-gold-700 border-gold-300",
  Approved: "bg-moss-100 text-moss-800 border-moss-700/30",
  Rejected: "bg-plum-100 text-plum-800 border-plum-700/30",
  Success: "bg-moss-100 text-moss-800 border-moss-700/30",
  Failed: "bg-plum-100 text-plum-800 border-plum-700/30",
};

export function Badge({ value, tone }) {
  const { tr } = useI18n();
  return (
    <span className={`inline-block border px-2.5 py-0.5 text-xs font-medium ${TONES[tone || value] || "bg-parchment-200 text-ink-700 border-gold-300"}`}>
      {tr("st", value)}
    </span>
  );
}

export function VerifiedMark({ label }) {
  return (
    <span title={label} className="inline-flex items-center gap-1 text-xs font-medium text-wine-700">
      <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 1l2.4 2 3.1-.2.9 3 2.7 1.6-1 2.9 1 2.9-2.7 1.6-.9 3-3.1-.2L10 19l-2.4-2-3.1.2-.9-3L1 12.6l1-2.9-1-2.9 2.7-1.6.9-3 3.1.2z" fill="#74303C" />
        <path d="M6.5 10.2l2.4 2.3 4.6-4.8" stroke="#EBDDBF" strokeWidth="1.8" fill="none" />
      </svg>
      {label}
    </span>
  );
}

export function Stars({ value = 0, size = 16 }) {
  return (
    <span className="inline-flex" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 1.8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.2 5 17l1.2-5.6L2 7.6l5.6-.6z" fill={n <= Math.round(value) ? "#B08D57" : "none"} stroke="#B08D57" strokeWidth="1.2" />
        </svg>
      ))}
    </span>
  );
}

export function StarInput({ value, onChange }) {
  return (
    <div className="flex gap-1" role="radiogroup">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n}`} onClick={() => onChange(n)} className="p-0.5">
          <svg width="30" height="30" viewBox="0 0 20 20">
            <path d="M10 1.8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.2 5 17l1.2-5.6L2 7.6l5.6-.6z" fill={n <= value ? "#B08D57" : "none"} stroke="#B08D57" strokeWidth="1.2" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export function Alert({ kind = "error", children }) {
  if (!children) return null;
  const tone = kind === "error" ? "border-red-700/40 bg-red-50 text-red-900" : "border-moss-700/40 bg-moss-100 text-moss-800";
  // new messages ease in so a changed result is noticed
  return (
    <div role={kind === "error" ? "alert" : "status"} className={`fade-in border px-4 py-3 text-sm ${tone}`}>
      {children}
    </div>
  );
}

export function Spinner() {
  const { t } = useI18n();
  return <p className="py-10 text-center text-sm text-ink-500">{t("loading")}</p>;
}

export function Empty({ children }) {
  return <p className="border border-dashed border-gold-300 bg-parchment-50 px-6 py-10 text-center text-ink-500">{children}</p>;
}

export function PageHead({ title, sub, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-gold-300 pb-5">
      <div>
        <h1 className="text-4xl font-semibold">{title}</h1>
        {sub && <p className="mt-1 max-w-prose text-ink-500">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-500">{hint}</span>}
    </label>
  );
}

// Booking timeline. Real timestamps come from statusHistory (or the public timeline).
export function Timeline({ status, history = [] }) {
  const { tr, lang } = useI18n();
  const at = Object.fromEntries(history.map((h) => [h.to || h.status, h.at]));
  if (status === "Cancelled") {
    return (
      <ol className="space-y-4">
        {history.map((h, i) => (
          <Step key={i} done label={tr("st", h.to || h.status)} time={dateTime(h.at, lang)} cancelled={(h.to || h.status) === "Cancelled"} />
        ))}
      </ol>
    );
  }
  const reached = FLOW.indexOf(status);
  return (
    <ol className="space-y-4">
      {FLOW.map((s, i) => (
        <Step key={s} done={i <= reached} current={i === reached} label={tr("st", s)} time={at[s] ? dateTime(at[s], lang) : null} />
      ))}
    </ol>
  );
}

function Step({ done, current, label, time, cancelled }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={`mt-1 grid h-5 w-5 shrink-0 place-items-center border ${
          cancelled ? "border-plum-800 bg-plum-800" : done ? "border-wine-800 bg-wine-800" : "border-gold-300 bg-parchment-50"
        } ${current ? "ring-2 ring-gold-500 ring-offset-2 ring-offset-parchment-50" : ""}`}
      >
        {done && (
          <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 6.4l2.6 2.5L10 3.4" stroke="#EBDDBF" strokeWidth="1.8" fill="none" />
          </svg>
        )}
      </span>
      <div>
        <p className={`text-sm font-medium ${done ? "text-wine-800" : "text-ink-500"} ${cancelled ? "!text-plum-800" : ""}`}>{label}</p>
        {time && <p className="text-xs text-ink-500">{time}</p>}
      </div>
    </li>
  );
}

export function Pager({ page, total, limit = 10, onChange }) {
  const { t } = useI18n();
  const pages = Math.max(Math.ceil(total / limit), 1);
  if (pages <= 1) return null;
  return (
    <div className="mt-4 flex items-center justify-between text-sm">
      <button className="btn-ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>{t("prev")}</button>
      <span className="text-ink-500">{t("page")} {page} / {pages}</span>
      <button className="btn-ghost" disabled={page >= pages} onClick={() => onChange(page + 1)}>{t("next")}</button>
    </div>
  );
}
