import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PROJECTS } from "../data/content";
import { lockScroll, scrollToId } from "../lib/scroll";

const LAYOUT = [
  "md:col-span-7 aspect-[16/11]",
  "md:col-span-5 aspect-[4/4.4] md:mt-24",
  "md:col-span-5 aspect-[4/4.4]",
  "md:col-span-7 aspect-[16/11] md:mt-16",
  "md:col-span-6 aspect-[16/10]",
  "md:col-span-6 aspect-[16/10] md:mt-20",
];

const ProjectCard = ({ p, i, onOpen }) => {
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
      onClick={() => onOpen(p)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(p)}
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

const CaseStudy = ({ p, onClose }) => {
  useEffect(() => {
    lockScroll(true);
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  return (
    <motion.div
      data-testid="case-study-modal"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[90] overflow-y-auto bg-[#0A0A0B]"
    >
      <button
        data-testid="case-study-close"
        data-hover
        onClick={onClose}
        className="fixed right-5 top-5 z-10 flex h-12 w-12 items-center justify-center border border-white/20 bg-[#0A0A0B]/60 text-white backdrop-blur-md transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
        aria-label="Close case study"
      >
        <X size={18} />
      </button>

      <div className="relative h-[70svh] min-h-[420px] overflow-hidden">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src={p.image}
          alt={p.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 lg:p-16">
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/60">
            <span className="h-px w-10 bg-[#E50914]" /> {p.type} — {p.year}
          </div>
          <h2 className="font-display text-6xl font-semibold uppercase tracking-tight text-white sm:text-8xl">
            {p.name}
          </h2>
        </div>
      </div>

      <div className="px-5 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-10 border-b border-white/[0.08] pb-14 md:grid-cols-4">
          {[
            ["Client", p.client],
            ["Event Type", p.type],
            ["Year", p.year],
            ["Location", p.location],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">{k}</div>
              <div className="mt-2 font-display text-lg text-white">{v}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 py-16 md:grid-cols-3">
          {p.stats.map(([k, v]) => (
            <div key={k} className="border border-white/[0.08] bg-[#121215] p-6">
              <div className="font-display text-4xl font-semibold text-white">{v}</div>
              <div className="mt-1 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/40">{k}</div>
            </div>
          ))}
        </div>

        {[
          { num: "01", title: "THE CONCEPT", text: p.concept, img: p.gallery[0], flip: false },
          { num: "02", title: "3D VISUALIZATION", text: p.visual, img: p.gallery[1], flip: true },
          { num: "03", title: "FINAL EXECUTION", text: p.execution, img: p.gallery[2], flip: false },
        ].map((s) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`grid items-center gap-10 border-t border-white/[0.08] py-16 lg:grid-cols-2 ${
              s.flip ? "lg:[&>*:first-child]:order-2" : ""
            }`}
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
            <div className="overflow-hidden">
              <img src={s.img} alt={s.title} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
            </div>
          </motion.div>
        ))}

        <div className="border-t border-white/[0.08] py-16">
          <div className="mb-8 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            Gallery / Behind the Scenes
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {p.gallery.map((g, i) => (
              <div key={i} className="group/g overflow-hidden">
                <img
                  src={g}
                  alt={`${p.name} gallery ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] group-hover/g:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          data-testid="case-study-cta"
          data-hover
          onClick={() => {
            onClose();
            setTimeout(() => scrollToId("contact"), 400);
          }}
          className="group flex w-full items-center justify-between border border-white/15 px-6 py-8 text-left transition-colors duration-300 hover:border-[#E50914] hover:bg-[#E50914] sm:px-10"
        >
          <span className="font-display text-2xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
            Start your project
          </span>
          <ArrowRight size={28} className="text-white transition-transform duration-300 group-hover:translate-x-2" />
        </button>
      </div>
    </motion.div>
  );
};

export const Work = () => {
  const [active, setActive] = useState(null);

  return (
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
          <ProjectCard key={p.id} p={p} i={i} onOpen={setActive} />
        ))}
      </div>

      <AnimatePresence>
        {active && <CaseStudy p={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
};
