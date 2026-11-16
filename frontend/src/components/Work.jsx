import { motion } from "framer-motion";
import { PROJECTS, INTERNATIONAL_PROJECTS } from "../data/content";

const LAYOUT = [
  "md:col-span-7 aspect-[16/11]",
  "md:col-span-5 aspect-[4/4.4] md:mt-24",
  "md:col-span-5 aspect-[4/4.4]",
  "md:col-span-7 aspect-[16/11] md:mt-16",
  "md:col-span-6 aspect-[16/10]",
  "md:col-span-6 aspect-[16/10] md:mt-20",
];

const ProjectCard = ({ p, i, layout }) => (
  <motion.div
    initial={{ opacity: 0, y: 70 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    className={`group relative overflow-hidden ${layout}`}
    data-testid={`work-card-${p.id}`}
  >
    <img
      src={p.image}
      alt={p.name}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/95 via-[#0A0A0B]/20 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
    <div className="absolute inset-0 border border-white/[0.08] transition-colors duration-500 group-hover:border-[#E50914]/50" />

    <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 p-5 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/60 sm:p-6">
      <span>{p.type}</span>
      <span className="text-[#E50914]">{p.client}</span>
    </div>

    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
      <h3
        style={{ wordSpacing: "0.22em" }}
        className="font-display text-3xl font-semibold uppercase tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-2 sm:text-4xl"
      >
        {p.name}
      </h3>
      <p className="mt-2 max-w-md text-sm text-white/0 transition-all duration-500 group-hover:text-white/60">
        {p.tagline}
      </p>
    </div>
  </motion.div>
);

// Distinct editorial card for the International Feats showcase.
const FeatCard = ({ p, i, feature }) => (
  <motion.article
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
    data-testid={`feat-card-${p.id}`}
    className={`group relative overflow-hidden border border-white/[0.08] transition-colors duration-500 hover:border-[#E50914]/50 ${
      feature ? "aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[560px]" : "aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[270px]"
    }`}
  >
    <img
      src={p.image}
      alt={p.name}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/95 via-[#0A0A0B]/30 to-[#0A0A0B]/10 transition-opacity duration-500 group-hover:opacity-75" />

    {/* oversized index number */}
    <div className="pointer-events-none absolute right-4 top-3 font-display text-[64px] font-semibold leading-none text-white/[0.12] transition-colors duration-500 group-hover:text-[#E50914]/40 sm:right-6 sm:top-4 sm:text-[88px]">
      {String(i + 1).padStart(2, "0")}
    </div>

    <div className="absolute inset-x-0 top-0 flex flex-wrap items-center gap-x-3 gap-y-1 p-5 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/60 sm:p-6">
      <span className="h-px w-6 bg-[#E50914]" />
      <span>{p.type}</span>
    </div>

    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
      <div className="mb-2 font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">{p.client}</div>
      <h3 className="font-display font-semibold uppercase tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-1.5 sm:text-3xl text-2xl">
        {p.name}
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/0 transition-all duration-500 group-hover:text-white/65">
        {p.tagline}
      </p>
    </div>
  </motion.article>
);

export const Work = () => (
  <section id="work" className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16" data-testid="work-section">
    <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
          <span className="h-px w-10 bg-[#E50914]" /> Selected Work
        </div>
        <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
          WORLDS WE<br />
          <span className="text-outline">SHIPPED</span>
        </h2>
      </div>
      <div className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-white/40">
        {PROJECTS.length} Signature Projects — Designed & Shipped
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-12" data-testid="work-grid">
      {PROJECTS.map((p, i) => (
        <ProjectCard key={p.id} p={p} i={i} layout={LAYOUT[i]} />
      ))}
    </div>

    <div className="mt-24 sm:mt-32" data-testid="international-feats">
      <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> Beyond Borders
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
            OUR INTERNATIONAL<br />
            <span className="text-outline">FEATS</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/45">
          Real stages delivered beyond India — three countries, three distinct worlds.
        </p>
      </div>
      {/* Asymmetric editorial grid: one tall feature card + two stacked */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2" data-testid="international-grid">
        <FeatCard p={INTERNATIONAL_PROJECTS[0]} i={0} feature />
        <div className="flex flex-col gap-5">
          <FeatCard p={INTERNATIONAL_PROJECTS[1]} i={1} />
          <FeatCard p={INTERNATIONAL_PROJECTS[2]} i={2} />
        </div>
      </div>
    </div>
  </section>
);
