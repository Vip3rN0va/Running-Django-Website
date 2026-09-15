import { motion } from "framer-motion";

const lineVar = (delay) => ({
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } },
});

export const PageHero = ({ overline, lines, desc, testId = "page-hero" }) => (
  <section
    className="relative overflow-hidden border-b border-white/[0.06] px-5 pb-16 pt-36 sm:px-10 sm:pb-20 sm:pt-44 lg:px-16"
    data-testid={testId}
  >
    <div className="pointer-events-none absolute right-[-10%] top-[-20%] h-96 w-96 rounded-full bg-[#E50914]/10 blur-[140px]" />
    <div className="mb-6 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
      <span className="h-px w-10 bg-[#E50914]" /> {overline}
    </div>
    <motion.h1
      initial="hidden"
      animate="show"
      className="font-display text-[11vw] font-semibold uppercase leading-[0.95] tracking-tight sm:text-[7.5vw]"
    >
      {lines.map((l, i) => (
        <span key={l.text} className="block overflow-hidden pb-[0.06em]">
          <motion.span variants={lineVar(0.1 + i * 0.12)} className={`block ${l.cls || "text-[#F4F4F6]"}`}>
            {l.text}
          </motion.span>
        </span>
      ))}
    </motion.h1>
    {desc && (
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-8 max-w-xl text-sm leading-relaxed text-white/50 sm:text-base"
      >
        {desc}
      </motion.p>
    )}
  </section>
);
