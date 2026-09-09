import { ArrowUp } from "lucide-react";
import { NAV_LINKS } from "../data/content";
import { scrollToId } from "../lib/scroll";

export const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/[0.06] px-5 pb-10 pt-16 sm:px-10 lg:px-16" data-testid="footer">
    <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
      <div>
        <div className="font-display text-sm font-semibold tracking-[0.25em] text-white">
          RUNNING<span className="text-[#E50914]">DJANGO</span>
        </div>
        <p className="mt-3 max-w-xs font-mono-x text-[10px] uppercase leading-relaxed tracking-[0.25em] text-white/40">
          We create experiences that move.
        </p>
      </div>

      <nav className="flex flex-wrap gap-6" data-testid="footer-nav">
        {NAV_LINKS.map((l) => (
          <button
            key={l.id}
            data-testid={`footer-link-${l.id}`}
            data-hover
            onClick={() => scrollToId(l.id)}
            className="font-mono-x text-[11px] uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#E50914]"
          >
            {l.label}
          </button>
        ))}
        <button
          data-testid="footer-back-to-top"
          data-hover
          onClick={() => scrollToId("top")}
          className="flex items-center gap-1.5 font-mono-x text-[11px] uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-white"
        >
          Top <ArrowUp size={12} />
        </button>
      </nav>
    </div>

    <div className="pointer-events-none mt-14 select-none overflow-hidden">
      <div className="text-outline whitespace-nowrap text-center font-display text-[9.5vw] font-semibold uppercase leading-none tracking-tight opacity-40">
        RUNNING DJANGO
      </div>
    </div>

    <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono-x text-[10px] uppercase tracking-[0.2em] text-white/30 sm:flex-row">
      <span>© Running Django Events</span>
      <span>Designed to move. Built to last.</span>
    </div>
  </footer>
);
