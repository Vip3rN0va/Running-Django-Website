import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { CONTACT, NAV_LINKS } from "../data/content";
import { goHomeSection, scrollToId } from "../lib/scroll";
import { Logo } from "./Logo";
import { SocialRow } from "./SocialIcons";

const LEGAL = [
  { label: "Blogs", to: "/blogs" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
];

export const Footer = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const go = (l) => {
    if (l.section) goHomeSection(navigate, pathname, l.section);
    else if (l.to === "/" && pathname === "/") scrollToId("top");
    else navigate(l.to);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#0D0D0F]" data-testid="footer">
      <div className="grid gap-12 px-5 py-16 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Logo className="h-14 w-auto" testId="footer-logo" />
          <div className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.25em] text-white">
            Running Django Events
          </div>
          <p className="mt-3 max-w-xs font-mono-x text-[10px] uppercase leading-relaxed tracking-[0.25em] text-white/40">
            We create experiences that move.
          </p>
          <SocialRow className="mt-6" />
        </motion.div>

        {[
          { title: "Navigate", items: NAV_LINKS, action: go },
          { title: "Legal", items: LEGAL, action: (l) => navigate(l.to) },
        ].map((col, ci) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 + ci * 0.1 }}
          >
            <div className="mb-5 font-mono-x text-[10px] uppercase tracking-[0.35em] text-[#E50914]">
              {col.title}
            </div>
            <ul className="space-y-2.5">
              {col.items.map((l) => (
                <li key={l.label}>
                  <button
                    data-testid={`footer-link-${l.label.toLowerCase().replace(/[\s&]/g, "-")}`}
                    data-hover
                    onClick={() => col.action(l)}
                    className="font-mono-x text-[11px] uppercase tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-white"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="mb-5 font-mono-x text-[10px] uppercase tracking-[0.35em] text-[#E50914]">
            Contact
          </div>
          <div className="space-y-2.5 font-mono-x text-[11px] uppercase tracking-[0.2em] text-white/50">
            <a data-testid="footer-email" data-hover href={`mailto:${CONTACT.email}`} className="block transition-colors hover:text-white">
              {CONTACT.email}
            </a>
            <div>{CONTACT.phone}</div>
            <div className="space-y-1.5 pt-1">
              {CONTACT.locations.map((loc) => (
                <div key={loc} className="flex items-center gap-2 text-white/45">
                  <span className="h-1 w-1 rounded-full bg-[#E50914]" />
                  {loc}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden px-2">
        <div className="text-outline whitespace-nowrap text-center font-display text-[9.5vw] font-semibold uppercase leading-none opacity-40">
          RUNNING DJANGO
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] px-5 py-6 font-mono-x text-[10px] uppercase tracking-[0.2em] text-white/30 sm:flex-row sm:px-10 lg:px-16">
        <span data-testid="footer-copyright">© 2026 Running Django Events. All Rights Reserved.</span>
        <button
          data-testid="footer-back-to-top"
          data-hover
          onClick={() => scrollToId("top")}
          className="flex items-center gap-1.5 transition-colors duration-300 hover:text-white"
        >
          Back to Top <ArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
};
