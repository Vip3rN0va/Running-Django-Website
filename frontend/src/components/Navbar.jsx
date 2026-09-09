import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTACT, NAV_LINKS } from "../data/content";
import { lockScroll, scrollToId } from "../lib/scroll";
import { Magnetic } from "./Magnetic";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 3.1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? "border-b border-white/[0.06] bg-[#0A0A0B]/70 backdrop-blur-xl" : ""
        }`}
        data-testid="navbar"
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-10">
          <button
            data-testid="nav-logo"
            data-hover
            onClick={() => go("top")}
            className="font-display text-sm font-semibold tracking-[0.25em] text-white"
          >
            RUNNING<span className="text-[#E50914]">DJANGO</span>
          </button>

          <nav className="hidden items-center gap-8 lg:flex" data-testid="nav-links">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`nav-link-${l.id}`}
                data-hover
                onClick={() => go(l.id)}
                className="group relative font-mono-x text-[11px] uppercase tracking-[0.25em] text-white/60 transition-colors duration-300 hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#E50914] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic>
              <button
                data-testid="nav-cta-start"
                data-hover
                onClick={() => go("contact")}
                className="hidden items-center gap-2 border border-white/20 px-5 py-2.5 font-mono-x text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-[#E50914] hover:bg-[#E50914] sm:flex"
              >
                Start a Project <ArrowUpRight size={13} />
              </button>
            </Magnetic>
            <button
              data-testid="menu-toggle"
              data-hover
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-white lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-[#0A0A0B] px-6 pb-10 pt-28"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((l, i) => (
                <div key={l.id} className="overflow-hidden">
                  <motion.button
                    data-testid={`mobile-nav-${l.id}`}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.6, delay: 0.25 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => go(l.id)}
                    className="flex items-baseline gap-4 font-display text-5xl font-semibold uppercase tracking-tight text-white"
                  >
                    <span className="font-mono-x text-xs text-[#E50914]">0{i + 1}</span>
                    {l.label}
                  </motion.button>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col gap-2 font-mono-x text-xs uppercase tracking-[0.2em] text-white/40"
            >
              <span>{CONTACT.email}</span>
              <span>{CONTACT.base}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
