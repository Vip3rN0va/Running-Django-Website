import { motion } from "framer-motion";
import { CLIENTS } from "../data/content";

export const Clients = () => (
  <section className="border-y border-white/[0.06] bg-[#0D0D0F] px-5 py-24 sm:px-10 sm:py-28 lg:px-16" data-testid="clients-section">
    <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
        <span className="h-px w-10 bg-[#E50914]" /> Clients & Partners
      </div>
      <div className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-white/30">
        Trusted across 4 continents
      </div>
    </div>

    <div className="grid grid-cols-2 gap-px bg-white/[0.06] lg:grid-cols-4">
      {CLIENTS.map((c, i) => (
        <motion.div
          key={c.name}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.06 }}
          data-testid={`client-logo-${i}`}
          data-hover
          className="group flex h-28 items-center justify-center bg-[#0D0D0F] transition-colors duration-500 hover:bg-[#121215] sm:h-32"
        >
          <span
            className={`text-lg text-white/25 transition-all duration-500 group-hover:text-white group-hover:[text-shadow:0_0_28px_rgba(229,9,20,0.6)] sm:text-xl ${c.style}`}
            style={c.serif ? { fontFamily: "Georgia, serif" } : undefined}
          >
            {c.name}
          </span>
        </motion.div>
      ))}
    </div>
  </section>
);
