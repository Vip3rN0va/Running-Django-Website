import { motion } from "framer-motion";
import { PageHero } from "../components/PageHero";
import { PROJECTS, INTERNATIONAL_PROJECTS } from "../data/content";

const ProjectRow = ({ p, i }) => {
  const flip = i % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`projects-row-${p.id}`}
      className={`group grid items-stretch gap-0 border border-white/[0.08] transition-colors duration-500 hover:border-[#E50914]/50 lg:grid-cols-2 ${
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
      </div>

      <div className="relative flex flex-col justify-between gap-8 bg-[#121215] p-7 sm:p-10">
        <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 group-hover:w-full" />
        <div className="flex items-center justify-between font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/40">
          <span>{p.type}</span>
          <span className="text-[#E50914]">{p.client}</span>
        </div>
        <div>
          <h2 className="font-display text-4xl font-semibold uppercase tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-5xl">
            {p.name}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55 sm:text-base">{p.tagline}</p>
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-5">
          <span className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/50">
            Designed & Shipped by RDE
          </span>
          <span className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/30">
            {String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

const SectionHeader = ({ overline, lineA, lineB, desc, testId }) => (
  <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end" data-testid={testId}>
    <div>
      <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
        <span className="h-px w-10 bg-[#E50914]" /> {overline}
      </div>
      <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
        {lineA} <span className="text-outline">{lineB}</span>
      </h2>
    </div>
    {desc && <p className="max-w-sm text-sm leading-relaxed text-white/45">{desc}</p>}
  </div>
);

export default function Projects() {
  return (
    <>
      <PageHero
        testId="projects-hero"
        overline="Completed Projects"
        lines={[{ text: "THE" }, { text: "PROJECTS", cls: "text-[#E50914]" }]}
        desc="A selection of worlds we designed, visualized, engineered and shipped — real stages, real clients, real nights."
      />

      <section className="flex flex-col gap-6 px-5 pb-16 pt-4 sm:px-10 sm:pb-20 lg:px-16" data-testid="projects-india">
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.id} p={p} i={i} />
        ))}
      </section>

      <section className="px-5 pb-24 pt-8 sm:px-10 sm:pb-32 lg:px-16" data-testid="projects-international">
        <SectionHeader
          testId="international-header"
          overline="Beyond Borders"
          lineA="OUR INTERNATIONAL"
          lineB="FEATS"
          desc="Concept showcases from stages we've designed around the world — illustrative visions, rendered to feel real."
        />
        <div className="flex flex-col gap-6">
          {INTERNATIONAL_PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} p={p} i={i} />
          ))}
        </div>
      </section>
    </>
  );
}
