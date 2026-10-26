import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/content";

const TestimonialCard = ({ t, i }) => (
  <figure
    data-testid={`testimonial-card-${i}`}
    data-hover
    className="group relative flex w-[320px] shrink-0 flex-col justify-between border border-white/[0.08] bg-[#121215] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E50914]/50 sm:w-[420px] sm:p-8"
  >
    <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 group-hover:w-full" />
    <div>
      <div className="flex h-12 items-center justify-between gap-6">
        <Quote size={24} className="shrink-0 text-[#E50914] transition-transform duration-500 group-hover:-translate-y-1" />
        <img
          src={t.logo}
          alt={t.company}
          loading="lazy"
          decoding="async"
          className="h-7 w-auto max-w-[140px] object-contain opacity-60 transition-opacity duration-500 group-hover:opacity-100 sm:h-8"
        />
      </div>
      <blockquote className="mt-6 text-base leading-relaxed text-white/70">
        “{t.quote}”
      </blockquote>
    </div>
    <figcaption className="mt-8 border-t border-white/[0.08] pt-5">
      <div className="font-display text-sm font-semibold uppercase tracking-wide text-white">
        {t.name}
      </div>
      <div className="mt-1 font-mono-x text-[10px] uppercase tracking-[0.2em] text-white/40">
        {t.designation ? `${t.designation} — ${t.company}` : t.company}
      </div>
    </figcaption>
  </figure>
);

export const Testimonials = () => (
  <section className="overflow-hidden py-24 sm:py-32" data-testid="testimonials-section">
    <div className="mb-14 flex flex-col justify-between gap-6 px-5 sm:flex-row sm:items-end sm:px-10 lg:px-16">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
          <span className="h-px w-10 bg-[#E50914]" /> Testimonials
        </div>
        <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
          WHAT OUR CLIENTS <span className="text-[#E50914]">SAY</span>
        </h2>
      </div>
      <p className="max-w-xs font-mono-x text-[9px] uppercase leading-relaxed tracking-[0.25em] text-white/25">
        Hover to pause — real words from real partners
      </p>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9 }}
      className="marquee-hover-pause relative"
      data-testid="testimonials-slider"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0A0A0B] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0A0A0B] to-transparent sm:w-24" />
      <div className="animate-testimonials flex w-max gap-4 pr-4">
        {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} i={i % TESTIMONIALS.length} />
        ))}
      </div>
    </motion.div>
  </section>
);
