import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { PROCESS } from "../data/content";

const StepRow = ({ step, i }) => {
  const ref = useRef(null);
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });

  return (
    <div
      ref={ref}
      data-testid={`process-step-${step.num}`}
      data-hover
      className="group relative border-t border-white/[0.08] py-10 pl-8 transition-colors duration-500 sm:pl-12"
    >
      <div
        className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-[#E50914] transition-transform duration-700 ${
          active ? "scale-y-100" : "scale-y-0"
        }`}
      />
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <span
          className={`font-mono-x text-sm transition-colors duration-500 ${
            active ? "text-[#E50914]" : "text-white/30"
          }`}
        >
          {step.num}
        </span>
        <h3
          className={`font-display text-3xl font-semibold uppercase tracking-tight transition-all duration-500 sm:text-5xl ${
            active ? "translate-x-2 text-white" : "text-white/40"
          }`}
        >
          {step.title}
        </h3>
      </div>
      <div
        className={`grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">{step.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {step.tags.map((t) => (
              <span
                key={t}
                className="border border-[#E50914]/40 px-3 py-1 font-mono-x text-[9px] uppercase tracking-[0.2em] text-[#E50914]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="process" ref={ref} className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16" data-testid="process-section">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> Process
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
            FROM BRIEF<br />
            TO <span className="text-[#E50914]">BLAST-OFF</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/45 sm:text-base">
            Six stages. Zero improvisation. Scroll to watch a project move from first
            conversation to final strike — the active stage ignites in red.
          </p>
        </div>

        <div className="relative">
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-[1px] top-0 w-px origin-top bg-[#E50914]/30"
          />
          {PROCESS.map((step, i) => (
            <StepRow key={step.num} step={step} i={i} />
          ))}
          <div className="border-t border-white/[0.08]" />
        </div>
      </div>
    </section>
  );
};
