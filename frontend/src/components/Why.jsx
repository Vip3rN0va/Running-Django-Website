import { motion } from "framer-motion";
import { WHY } from "../data/content";

const lineVar = (delay) => ({
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } },
});

export const Why = () => (
  <section className="px-5 py-24 sm:px-10 sm:py-36 lg:px-16" data-testid="why-section">
    <div className="mb-16 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
      <span className="h-px w-10 bg-[#E50914]" /> Why Running Django
    </div>

    <div className="flex flex-col gap-20 sm:gap-28">
      {WHY.map((w, i) => (
        <motion.div
          key={w.num}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          className={i % 2 === 1 ? "lg:pl-[12%]" : ""}
          data-testid={`why-statement-${w.num}`}
        >
          <div className="mb-4 font-mono-x text-xs tracking-[0.3em] text-[#E50914]">
            {w.num} / CREED
          </div>
          <motion.h3
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="font-display text-[9vw] font-semibold uppercase leading-[0.95] tracking-tight sm:text-[5.5vw]"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={lineVar(0)} className="block text-[#F4F4F6]">
                {w.pre}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span variants={lineVar(0.15)} className="block text-[#E50914]">
                {w.hi}
              </motion.span>
            </span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-5 max-w-md text-sm leading-relaxed text-white/50 sm:text-base"
          >
            {w.note}
          </motion.p>
        </motion.div>
      ))}
    </div>
  </section>
);
