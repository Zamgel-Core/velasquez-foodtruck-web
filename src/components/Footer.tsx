// 📍 Ruta: src/components/Footer.tsx

import type { LegalModalType } from "../types";

type FooterProps = {
  lang: "en" | "es";
  setLegalModal: (modal: LegalModalType) => void;
  t: {
    terms: string;
    privacy: string;
    food: string;
    sms: string;
  };
};

function TacoArt({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 80" className={className} fill="none">
      <path d="M18 49C14 31 30 14 50 14c23 0 38 19 35 35" fill="#9a3412" stroke="#fbbf24" strokeWidth="2.4" />
      <path d="M18 46l8-15 10 2 7-12 10 9 9-6 10 13 11-1 5 14" fill="#65a30d" stroke="#365314" strokeWidth="2" strokeLinejoin="round" />
      <path d="M27 42l9-10 7 6 8-8 11 9 9-6 8 13" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 51c6-12 17-21 29-23 19-3 30 9 36 25l-3 9c-19 8-49 9-65-2Z" fill="#f6b94e" stroke="#fcd78a" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M24 57c15 4 39 4 57-4" stroke="#b45309" strokeWidth="2" strokeLinecap="round" opacity=".65" />
      <g fill="#a16207" opacity=".7"><circle cx="37" cy="48" r="1.8"/><circle cx="52" cy="40" r="2"/><circle cx="62" cy="51" r="1.5"/><circle cx="72" cy="43" r="1.5"/><circle cx="48" cy="55" r="1.5"/></g>
    </svg>
  );
}

export function Footer({ lang, setLegalModal, t }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.1),transparent_45%)]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-7 text-center">
        <a
          href="https://zamgelcore.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === "es" ? "Sitio desarrollado por Zamgel Core (abre en otra pestaña)" : "Website developed by Zamgel Core (opens in a new tab)"}
          className="group relative isolate block w-full max-w-[420px] overflow-hidden rounded-[28px] border border-amber-500/35 bg-[#160a07] px-4 py-5 shadow-[0_0_36px_rgba(239,68,68,0.16)] transition duration-300 hover:border-amber-400/70 hover:shadow-[0_0_38px_rgba(249,115,22,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(220,38,38,.28),transparent_66%)]" />
          <div aria-hidden="true" className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <TacoArt className="pointer-events-none absolute -left-1 bottom-3 h-[65px] w-[81px] -rotate-12 opacity-95 transition-transform duration-300 group-hover:-rotate-[18deg] sm:left-4 sm:h-[75px] sm:w-[94px]" />
          <TacoArt className="pointer-events-none absolute -right-1 bottom-3 h-[65px] w-[81px] rotate-12 opacity-95 transition-transform duration-300 group-hover:rotate-[18deg] sm:right-4 sm:h-[75px] sm:w-[94px]" />
          <div className="relative mx-auto flex max-w-[200px] flex-col items-center gap-1.5">
            <img
              src="/images/zamgelcore-zc-logo.png"
              alt=""
              width={64}
              height={64}
              loading="lazy"
              className="h-16 w-16 object-contain drop-shadow-[0_0_10px_rgba(251,146,60,.35)] transition duration-300 group-hover:scale-105"
            />
            <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-amber-200/85">
              {lang === "es" ? "Desarrollado por" : "Powered by"}
            </p>
            <p className="font-display text-[22px] font-bold leading-tight tracking-tight text-white sm:text-2xl">
              Zamgel <span className="text-amber-400">Core</span>
            </p>
            <div aria-hidden="true" className="mt-2 flex items-center gap-2">
              <span className="h-px w-8 bg-red-500/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-amber-300" />
              <span className="h-px w-8 bg-red-500/60" />
            </div>
          </div>
        </a>

        <div>
          <p className="text-sm font-semibold text-white/45">
            © 2026 Velasquez Food Truck. All rights reserved.
          </p>

          <p className="mt-2 text-sm text-white/35">
            Digital ordering experience, admin tools and TV menu system.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setLegalModal("terms")}
            className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-bold text-white/60 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
          >
            {t.terms}
          </button>

          <button
            onClick={() => setLegalModal("privacy")}
            className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-bold text-white/60 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
          >
            {t.privacy}
          </button>

          <button
            onClick={() => setLegalModal("food")}
            className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-bold text-white/60 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
          >
            {t.food}
          </button>

          <button
            onClick={() => setLegalModal("sms")}
            className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-bold text-white/60 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
          >
            {t.sms}
          </button>
        </div>
      </div>
    </footer>
  );
}
