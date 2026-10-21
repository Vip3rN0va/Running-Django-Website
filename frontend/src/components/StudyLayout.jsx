import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CTA } from "../data/content";
import { goHomeSection } from "../lib/scroll";
import { Magnetic } from "./Magnetic";

export const StudyLayout = ({
  overline,
  name,
  meta,
  image,
  stats = [],
  sections = [],
  gallery = [],
  backTo,
  backLabel,
}) => {
  const navigate = useNavigate();

  return (
    <div data-testid="study-layout">
      <div className="relative h-[62svh] min-h-[420px] overflow-hidden">
        <motion.img
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          src={image}
          alt={name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/30 to-[#0A0A0B]/40" />
        <button
          data-testid="study-back-button"
          data-hover
          onClick={() => navigate(backTo)}
          className="group absolute left-5 top-24 flex items-center gap-2 border border-white/20 bg-[#0A0A0B]/60 px-4 py-2.5 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white backdrop-blur-md transition-colors hover:border-[#E50914] hover:bg-[#E50914] sm:left-10"
        >
          <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" />
          {backLabel}
        </button>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 lg:p-16">
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/60">
            <span className="h-px w-10 bg-[#E50914]" /> {overline}
          </div>
          <h1 className="font-display text-5xl font-semibold uppercase tracking-tight text-white sm:text-8xl">
            {name}
          </h1>
        </div>
      </div>

      <div className="px-5 py-16 sm:px-10 lg:px-16">
        {sections.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`grid items-center gap-10 border-t border-white/[0.08] py-16 ${
              s.img ? "lg:grid-cols-2" : ""
            } ${s.flip ? "lg:[&>*:first-child]:order-2" : ""}`}
            data-testid={`study-section-${s.num}`}
          >
            <div>
              <div className="mb-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-[#E50914]">
                {s.num} — {s.title}
              </div>
              <h3 className="font-display text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
                {s.title}
              </h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55">{s.text}</p>
            </div>
            {s.img && (
              <div className="overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              </div>
            )}
          </motion.div>
        ))}

        <Magnetic className="w-full">
          <button
            data-testid="study-cta"
            data-hover
            onClick={() => goHomeSection(navigate, window.location.pathname, "contact")}
            className="group flex w-full items-center justify-between border border-white/15 px-6 py-8 text-left transition-colors duration-300 hover:border-[#E50914] hover:bg-[#E50914] sm:px-10"
          >
            <span className="font-display text-2xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
              {CTA.plan}
            </span>
            <ArrowRight size={28} className="text-white transition-transform duration-300 group-hover:translate-x-2" />
          </button>
        </Magnetic>
      </div>
    </div>
  );
};
