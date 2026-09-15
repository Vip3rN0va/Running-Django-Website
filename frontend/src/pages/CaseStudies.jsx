import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { CASE_STUDIES } from "../data/content";

export default function CaseStudies() {
  const navigate = useNavigate();

  return (
    <>
      <PageHero
        testId="case-studies-hero"
        overline="Deep Dives"
        lines={[{ text: "CASE" }, { text: "STUDIES", cls: "text-outline" }]}
        desc="Challenge, concept, design approach, execution and result — the full anatomy of how a Running Django experience gets built."
      />
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16" data-testid="case-studies-list">
        <div className="flex flex-col">
          {CASE_STUDIES.map((c, i) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              data-testid={`case-study-row-${c.id}`}
              data-hover
              onClick={() => navigate(`/case-studies/${c.id}`)}
              className="group grid cursor-pointer items-center gap-6 border-t border-white/[0.08] py-10 transition-colors last:border-b sm:grid-cols-[80px_180px_1fr_auto] sm:gap-10"
            >
              <span className="font-mono-x text-sm text-[#E50914]">{String(i + 1).padStart(2, "0")}</span>
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:w-[180px]">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
              </div>
              <div>
                <div className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/40">
                  {c.client} — {c.type} — {c.year}
                </div>
                <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight text-white transition-colors duration-300 group-hover:text-[#E50914] sm:text-4xl">
                  {c.name}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">{c.tagline}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center border border-white/15 transition-all duration-300 group-hover:border-[#E50914] group-hover:bg-[#E50914]">
                <ArrowUpRight size={18} className="text-white transition-transform duration-300 group-hover:rotate-45" />
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
