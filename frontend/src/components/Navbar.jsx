import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CONTACT, CTA, NAV_LINKS } from "../data/content";
import { goHomeSection, lockScroll, scrollToId } from "../lib/scroll";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  const go = (l) => {
    const wasOpen = open;
    setOpen(false);
    const run = () => {
      if (l.section) goHomeSection(navigate, pathname, l.section);
      else if (l.to === "/" && pathname === "/") scrollToId("top");
      else navigate(l.to);
    };
    wasOpen ? setTimeout(run, 350) : run();
  };

  const isActive = (l) => l.to && l.to === pathname && pathname !== "/";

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
        <div className="flex items-center justify-between px-5 py-3.5 sm:px-10">
          <button
            data-testid="nav-logo"
            data-hover
            onClick={() => go({ to: "/" })}
            className="flex items-center"
            aria-label="Running Django Events — Home"
          >
            <Logo className="h-10 w-auto sm:h-11" testId="nav-logo-img" />
            <span className="ml-3 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-white sm:text-sm" data-testid="nav-brand-text">
              Running <span className="text-[#E50914]">Django</span> Events
            </span>
          </button>

          <nav className="hidden items-center gap-6 xl:flex" data-testid="nav-links">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                data-hover
                onClick={() => go(l)}
                className={`group relative font-mono-x text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 hover:text-white ${
                  isActive(l) ? "text-white" : "text-white/55"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[#E50914] transition-all duration-300 ${
                    isActive(l) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic>
              <button
                data-testid="nav-cta-join"
                data-hover
                onClick={() => go({ section: "contact" })}
                className="group hidden items-center gap-2 bg-[#E50914] px-5 py-2.5 font-mono-x text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#ff1f2b] sm:flex"
              >
                {CTA.primary}
                <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:rotate-45" />
              </button>
            </Magnetic>
            <button
              data-testid="menu-toggle"
              data-hover
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-white xl:hidden"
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
            className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto bg-[#0A0A0B] px-6 pb-10 pt-24"
          >
            <div className="mb-8">
              <Logo className="h-14 w-auto" testId="mobile-menu-logo" />
            </div>
            <nav className="flex flex-col gap-1.5">
              {NAV_LINKS.map((l, i) => (
                <div key={l.label} className="overflow-hidden">
                  <motion.button
                    data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => go(l)}
                    className="flex items-baseline gap-4 font-display text-4xl font-semibold uppercase tracking-tight text-white sm:text-5xl"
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
              className="mt-10 flex flex-col gap-2 font-mono-x text-xs uppercase tracking-[0.2em] text-white/40"
            >
              <span>{CONTACT.email}</span>
              <span>{CONTACT.locations.map((l) => l.name).join(" · ")}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
