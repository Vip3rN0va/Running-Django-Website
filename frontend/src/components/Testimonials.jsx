import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/content";

const TestimonialLogo = ({ t }) => (
  <div className="flex h-10 items-center">
    {t.logo ? (
      <img
        src={t.logo}
        alt={t.company}
        loading="lazy"
        decoding="async"
        className="h-7 w-auto max-w-[120px] object-contain opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />
    ) : (
      <span className="border border-dashed border-white/15 px-3 py-1.5 font-mono-x text-[9px] uppercase tracking-[0.25em] text-white/25">
        Client Logo
      </span>
    )}
  </div>
);

export const Testimonials = () => (
  <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16" data-testid="testimonials-section">
    <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
          <span className="h-px w-10 bg-[#E50914]" /> Testimonials
        </div>
        <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
          WHAT OUR CLIENTS <span className="text-[#E50914]">SAY</span>
        </h2>
      </div>
      <p className="max-w-xs font-mono-x text-[9px] uppercase leading-relaxed tracking-[0.25em] text-white/25">
        Placeholder quotes — replaced with real client testimonials once supplied
      </p>
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      {TESTIMONIALS.map((t, i) => (
        <motion.figure
          key={i}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          data-testid={`testimonial-card-${i}`}
          data-hover
          className="group relative flex flex-col justify-between border border-white/[0.08] bg-[#121215] p-7 transition-colors duration-500 hover:border-[#E50914]/50 sm:p-8"
        >
          <div>
            <div className="flex items-start justify-between">
              <Quote size={26} className="text-[#E50914] transition-transform duration-500 group-hover:-translate-y-1" />
              <TestimonialLogo t={t} />
            </div>
            <blockquote className="mt-6 text-base leading-relaxed text-white/65">
              “{t.quote}”
            </blockquote>
          </div>
          <figcaption className="mt-8 border-t border-white/[0.08] pt-5">
            <div className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              {t.name}
            </div>
            <div className="mt-1 font-mono-x text-[10px] uppercase tracking-[0.2em] text-white/40">
              {t.designation} — {t.company}
            </div>
          </figcaption>
          <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 group-hover:w-full" />
        </motion.figure>
      ))}
    </div>
  </section>
);
