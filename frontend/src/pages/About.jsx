import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { TeamGrid } from "../components/TeamPreview";
import { CAPABILITIES, CTA } from "../data/content";
import { goHomeSection } from "../lib/scroll";
import { Magnetic } from "../components/Magnetic";

const lineVar = (delay) => ({
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] } },
});

export default function About() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <>
      <PageHero
        testId="about-hero"
        overline="About Us"
        lines={[{ text: "THE PEOPLE BEHIND" }, { text: "THE EXPERIENCE", cls: "text-[#E50914]" }]}
        desc="Running Django Events is an event design and experience studio. We transform raw concepts into physical experiences through creative design, photoreal visualization, precision engineering and relentless execution."
      />

      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16" data-testid="about-story">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 font-mono-x text-[10px] uppercase tracking-[0.35em] text-[#E50914]">
              The Studio
            </div>
            <h2 className="font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Part creative agency. Part production house. Entirely obsessed.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 text-base leading-relaxed text-white/55"
          >
            <p>
              We don't decorate venues. We build the worlds people walk into and never quite
              walk out of — from intimate private galas to festival main stages and city-scale
              brand installations.
            </p>
            <p>
              Every project moves through one integrated pipeline: concept, design,
              visualization, planning and execution. Nothing is handed off. Nothing is lost in
              translation.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c) => (
            <div key={c.num} className="bg-[#0A0A0B] p-6">
              <div className="font-mono-x text-xs text-[#E50914]">{c.num}</div>
              <div className="mt-2 font-display text-base font-semibold uppercase tracking-tight text-white">
                {c.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.06] px-5 py-20 sm:px-10 sm:py-28 lg:px-16" data-testid="about-team">
        <div className="mb-14">
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> Meet the Team
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
            LEADERSHIP
          </h2>
        </div>
        <TeamGrid large />

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          data-testid="about-build-heading"
          className="mt-20 font-display text-[11vw] font-semibold uppercase leading-[0.95] tracking-tight sm:text-[5.5vw]"
        >
          {["LET'S BUILD", "SOMETHING PEOPLE", "WILL REMEMBER."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                variants={lineVar(i * 0.13)}
                className={`block ${i === 2 ? "text-[#E50914]" : i === 1 ? "text-outline" : "text-[#F4F4F6]"}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>
      </section>

      <section className="border-t border-white/[0.06] px-5 py-14 sm:px-10 lg:px-16" data-testid="about-creed">
        <p className="max-w-2xl text-lg font-semibold leading-relaxed text-white sm:text-xl" data-testid="about-creed-line">
          Ready to build a world your audience won't forget?
        </p>
        <Magnetic className="mt-8">
          <button
            data-testid="about-cta"
            data-hover
            onClick={() => goHomeSection(navigate, pathname, "contact")}
            className="group flex items-center gap-3 bg-[#E50914] px-8 py-4 font-mono-x text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#ff1f2b]"
          >
            {CTA.plan}
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
          </button>
        </Magnetic>
      </section>
    </>
  );
}
