import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { AWARDS } from "../data/content";

export const Awards = () => (
  <section className="border-t border-white/[0.06] px-5 py-24 sm:px-10 sm:py-28 lg:px-16" data-testid="awards-section">
    <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
          <span className="h-px w-10 bg-[#E50914]" /> Recognition
        </div>
        <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
          AWARDS & <span className="text-outline">RECOGNITION</span>
        </h2>
      </div>
      <p className="max-w-xs font-mono-x text-[9px] uppercase leading-relaxed tracking-[0.25em] text-white/25">
        Placeholder badges — replaced with real awards & certifications once supplied
      </p>
    </div>

    <div className="grid grid-cols-2 gap-px bg-white/[0.06] lg:grid-cols-4">
      {AWARDS.map((a, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.08 }}
          data-testid={`award-card-${i}`}
          data-hover
          className="group flex flex-col items-center justify-center gap-4 bg-[#0A0A0B] px-6 py-10 text-center transition-colors duration-500 hover:bg-[#121215]"
        >
          {a.image ? (
            <img src={a.image} alt={a.title} loading="lazy" decoding="async" className="h-12 w-auto object-contain opacity-60 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
          ) : (
            <Award size={30} className="text-white/25 transition-colors duration-500 group-hover:text-[#E50914]" />
          )}
          <div>
            <div className="font-display text-sm font-semibold uppercase tracking-wide text-white/70 transition-colors duration-500 group-hover:text-white">
              {a.title}
            </div>
            <div className="mt-1.5 font-mono-x text-[9px] uppercase tracking-[0.25em] text-white/35">
              {a.org} — {a.year}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);
