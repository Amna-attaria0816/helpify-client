import { Link } from "react-router-dom";
import { useAuth, homeFor } from "../lib/auth.jsx";
import { useI18n } from "../lib/i18n.jsx";
import { CATEGORIES, PRICES } from "../lib/constants.js";
import { pkr } from "../lib/format.js";
import { Logo } from "../components/ui.jsx";
import { LangButton } from "../components/Layout.jsx";

// The one memorable element: a crest whose gold frame draws itself once on load.
function Crest() {
  return (
    <svg viewBox="0 0 320 380" className="w-full max-w-[300px]" role="img" aria-label="Helpify crest">
      <path pathLength="1" className="crest-line" d="M20 20h280v250c0 55-60 85-140 100C80 355 20 325 20 270z" fill="none" stroke="#D9C4A0" strokeWidth="2" />
      <path pathLength="1" className="crest-line" d="M36 36h248v232c0 46-52 72-124 86-72-14-124-40-124-86z" fill="none" stroke="#B08D57" strokeWidth="1" />
      <path pathLength="1" className="crest-line" d="M110 120v140M210 120v140M110 190h100" stroke="#EBDDBF" strokeWidth="14" fill="none" strokeLinecap="square" />
      <path pathLength="1" className="crest-line" d="M110 92h100" stroke="#B08D57" strokeWidth="2" />
      <path pathLength="1" className="crest-line" d="M120 296h80" stroke="#B08D57" strokeWidth="2" />
    </svg>
  );
}

export default function Landing() {
  const { t, tr } = useI18n();
  const { user } = useAuth();

  return (
    <div>
      <section className="bg-wine-900 text-parchment-100" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, rgba(217,196,160,.14), transparent 45%)" }}>
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Logo light />
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/track" className="hidden px-3 py-2 text-gold-200 hover:text-white sm:block">{t("nav_track")}</Link>
            <LangButton light />
            {user ? (
              <Link to={homeFor(user.role)} className="btn-gold">{t("dashboard")}</Link>
            ) : (
              <>
                <Link to="/login" className="px-3 py-2 text-gold-200 hover:text-white">{t("login")}</Link>
                <Link to="/register" className="btn-gold">{t("register")}</Link>
              </>
            )}
          </nav>
        </header>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-14 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="max-w-[16ch] text-5xl font-semibold leading-[1.05] !text-parchment-50 sm:text-7xl">{t("hero_title")}</h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-parchment-200">{t("hero_sub")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={user ? "/app/new" : "/register"} className="btn-gold !px-7 !py-3">{t("hero_cta")}</Link>
              <Link to="/register?role=Provider" className="btn border border-gold-300/60 !px-7 !py-3 text-gold-200 hover:bg-white/10">{t("hero_cta2")}</Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end"><Crest /></div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-4xl font-semibold">{t("services_title")}</h2>
            <p className="mt-3 max-w-[36ch] text-ink-500">{t("services_sub")}</p>
          </div>
          {/* A ledger rather than a grid of cards: service, what it covers, fixed price. */}
          <ul className="stagger border-t border-gold-500">
            {CATEGORIES.map((c) => (
              <li key={c} className="flex items-baseline justify-between gap-6 border-b border-gold-300 py-5">
                <div>
                  <p className="font-display text-2xl font-semibold text-wine-800">{tr("cat", c)}</p>
                  <p className="text-sm text-ink-500">{tr("catd", c)}</p>
                </div>
                <p className="whitespace-nowrap font-display text-xl text-plum-800">{pkr(PRICES[c])}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how" className="border-y border-gold-300 bg-parchment-200/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-4xl font-semibold">{t("how_title")}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="border-t-2 border-wine-800 pt-4">
                <p className="font-display text-3xl text-gold-600">{["I", "II", "III", "IV"][n - 1]}</p>
                <p className="mt-2 font-display text-xl font-semibold text-wine-800">{t(`how${n}_t`)}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">{t(`how${n}_d`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-semibold">{t("trust_t")}</h2>
        <ul className="mt-8 max-w-3xl space-y-4 text-lg text-ink-700">
          {["trust1", "trust2", "trust3"].map((k) => (
            <li key={k} className="flex gap-4 border-b border-gold-300/70 pb-4">
              <span className="mt-2.5 h-1.5 w-6 shrink-0 bg-gold-500" />
              {t(k)}
            </li>
          ))}
        </ul>
      </section>

      <footer className="bg-wine-950 py-8 text-center text-sm text-gold-200">{t("footer_line")}</footer>
    </div>
  );
}
