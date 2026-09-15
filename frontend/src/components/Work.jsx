import { motion, useMotionValue, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { PROJECTS } from "../data/content";

const LAYOUT = [
  "md:col-span-7 aspect-[16/11]",
  "md:col-span-5 aspect-[4/4.4] md:mt-24",
  "md:col-span-5 aspect-[4/4.4]",
  "md:col-span-7 aspect-[16/11] md:mt-16",
  "md:col-span-6 aspect-[16/10]",
  "md:col-span-6 aspect-[16/10] md:mt-20",
];

const ProjectCard = ({ p, i }) => {
  const navigate = useNavigate();
  const lx = useMotionValue(0);
  const ly = useMotionValue(0);
  const sx = useSpring(lx, { stiffness: 350, damping: 30 });
  const sy = useSpring(ly, { stiffness: 350, damping: 30 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    lx.set(e.clientX - r.left);
    ly.set(e.clientY - r.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden ${LAYOUT[i]}`}
      data-testid={`work-card-${p.id}`}
      data-hover
      onMouseMove={onMove}
      onClick={() => navigate(`/projects/${p.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/projects/${p.id}`)}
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

      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-0 top-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <div className="-ml-10 -mt-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#E50914] font-mono-x text-[9px] font-bold uppercase tracking-[0.15em] text-white">
          View
        </div>
      </motion.div>

      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/60 sm:p-6">
        <span>{p.type}</span>
        <span>{p.year}</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-display text-3xl font-semibold uppercase tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-2 sm:text-4xl">
          {p.name}
        </h3>
        <p className="mt-2 max-w-md text-sm text-white/0 transition-all duration-500 group-hover:text-white/60">
          {p.tagline}
        </p>
      </div>
    </motion.div>
  );
};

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
        {PROJECTS.length} Projects — 2024 / 2026
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      {PROJECTS.map((p, i) => (
        <ProjectCard key={p.id} p={p} i={i} />
      ))}
    </div>
  </section>
);
