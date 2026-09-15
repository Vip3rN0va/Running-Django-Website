import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { PROJECTS } from "../data/content";

const ProjectRow = ({ p, i }) => {
  const navigate = useNavigate();
  const flip = i % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`projects-row-${p.id}`}
      data-hover
      onClick={() => navigate(`/projects/${p.id}`)}
      className={`group grid cursor-pointer items-stretch gap-0 border border-white/[0.08] transition-colors duration-500 hover:border-[#E50914]/50 lg:grid-cols-2 ${
        flip ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/50 to-transparent" />
        <div className="absolute bottom-5 left-5 flex items-center gap-2 bg-[#E50914] px-4 py-2 font-mono-x text-[9px] font-bold uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
          View Project <ArrowUpRight size={12} />
        </div>
      </div>

      <div className="relative flex flex-col justify-between gap-8 bg-[#121215] p-7 sm:p-10">
        <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 group-hover:w-full" />
        <div className="flex items-center justify-between font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/40">
          <span>{p.type}</span>
          <span className="text-[#E50914]">{p.year}</span>
        </div>
        <div>
          <h2 className="font-display text-4xl font-semibold uppercase tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-5xl">
            {p.name}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55 sm:text-base">{p.tagline}</p>
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-5">
          <span className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/50">
            {p.client} — {p.location}
          </span>
          <span className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/30">
            {String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export default function Projects() {
  return (
    <>
      <PageHero
        testId="projects-hero"
        overline="Completed Projects"
        lines={[{ text: "THE" }, { text: "PROJECTS", cls: "text-[#E50914]" }]}
        desc="A selection of worlds we designed, visualized, engineered and shipped. Imagery shown is representative — final project photography slots in as supplied."
      />
      <section className="flex flex-col gap-6 px-5 py-16 sm:px-10 sm:py-20 lg:px-16" data-testid="projects-list">
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.id} p={p} i={i} />
        ))}
      </section>
    </>
  );
}
