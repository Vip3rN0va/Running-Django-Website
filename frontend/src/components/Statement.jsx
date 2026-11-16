import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const Statement = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const x1 = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const x3 = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="statement"
      ref={ref}
      className="relative overflow-hidden px-5 py-28 sm:px-10 sm:py-40 lg:px-16"
      data-testid="statement-section"
    >
      <div className="pointer-events-none absolute right-[-10%] top-[10%] h-96 w-96 rounded-full bg-[#E50914]/10 blur-[140px]" />

      <div className="mb-14 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
        <span className="h-px w-10 bg-[#E50914]" /> The Studio — Manifesto
      </div>

      <div className="font-display font-semibold uppercase leading-[0.95] tracking-tight">
        <motion.div
          style={{ y, x: x1, wordSpacing: "0.28em" }}
          className="text-[13vw] tracking-[0.04em] text-[#F4F4F6] sm:text-[11vw]"
        >
          FROM AN IDEA
        </motion.div>
        <motion.div style={{ y, x: x2 }} className="text-outline text-[11vw] sm:text-[9vw]">
          TO A <span className="text-[#E50914]" style={{ WebkitTextStroke: "0" }}>SPACE</span>
        </motion.div>
        <motion.div style={{ y, x: x3 }} className="text-[11vw] text-[#F4F4F6] sm:text-[9vw]">
          PEOPLE REMEMBER.
        </motion.div>
      </div>

      <div className="mt-20 flex justify-end">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl border-l-2 border-[#E50914] pl-6 text-base leading-relaxed text-white/55 sm:text-lg"
          data-testid="statement-copy"
        >
          Running Django Events transforms raw concepts into physical experiences — through
          creative design, photoreal visualization, precision engineering and relentless
          execution. We don't decorate venues. We build the worlds people walk into and
          never quite walk out of.
        </motion.p>
      </div>
    </section>
  );
};
