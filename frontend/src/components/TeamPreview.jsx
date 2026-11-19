import { motion, useInView } from "framer-motion";
import { ArrowRight, Handshake } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { TEAM } from "../data/content";

const Portrait = ({ member, i, large = false }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`team-card-${member.key}`}
      data-hover
      className="group"
    >
      <div className="relative overflow-hidden border border-white/[0.08]">
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={inView ? { clipPath: "inset(0% 0 0 0)" } : {}}
          transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.76, 0, 0.24, 1] }}
          className={`relative ${large ? "aspect-[4/5]" : "aspect-[4/5] sm:aspect-[3/3.4]"}`}
        >
        {/* red wipe that sweeps across as the portrait reveals */}
        <motion.div
          initial={{ x: "-101%" }}
          animate={inView ? { x: "101%" } : {}}
          transition={{ duration: 1.0, delay: 0.2 + i * 0.15, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none absolute inset-0 z-10 bg-[#E50914]"
        />
        {member.image ? (
          <motion.img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            initial={{ scale: 1.28 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 1.6, delay: 0.25 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover grayscale transition-transform duration-[1.2s] group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#121215] bg-[radial-gradient(circle_at_50%_30%,rgba(229,9,20,0.08),transparent_65%)]">
            <span className="font-display text-7xl font-semibold text-white/[0.14]">
              {member.role === "Founder" ? "F" : "C"}
            </span>
            <span className="border border-dashed border-white/20 px-4 py-2 font-mono-x text-[10px] uppercase tracking-[0.3em] text-white/45">
              {member.role} portrait — 4:5
            </span>
          </div>
        )}
        <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 group-hover:w-full" />
      </motion.div>
    </div>
    <div className="mt-5 overflow-hidden">
      <motion.div
        initial={{ y: "110%" }}
        animate={inView ? { y: "0%" } : {}}
        transition={{ duration: 0.8, delay: 0.7 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-baseline justify-between"
      >
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-tight text-white sm:text-base">
            {member.name}
          </h3>
          <div className="mt-1 font-mono-x text-[9px] uppercase tracking-[0.3em] text-[#E50914]">
            {member.role}
          </div>
        </div>
      </motion.div>
    </div>
    {large && <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50">{member.bio}</p>}
    </motion.div>
  );
};

export const TeamGrid = ({ large = false }) => (
  <div className={`grid gap-8 ${large ? "md:grid-cols-2 md:gap-10 lg:mx-auto lg:max-w-[620px]" : "sm:grid-cols-2"}`}>
    {TEAM.map((m, i) => (
      <Portrait key={m.key} member={m} i={i} large={large} />
    ))}
  </div>
);

// Looping "partnership" emblem shown between the two founders on the home page.
const PartnerLoop = () => (
  <div className="flex flex-col items-center justify-center gap-5 self-center" data-testid="team-partner-loop">
    <div className="relative flex h-24 w-24 items-center justify-center">
      {/* expanding pulse ring */}
      <motion.span
        className="absolute inset-0 rounded-full border border-[#E50914]/50"
        animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.span
        className="absolute inset-0 rounded-full border border-[#E50914]/30"
        animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 1.1 }}
      />
      {/* orbiting dot */}
      <motion.span
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#E50914] shadow-[0_0_8px_rgba(229,9,20,0.9)]" />
      </motion.span>
      {/* handshake core */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#E50914]/60 bg-[#121215]">
        <Handshake size={22} className="text-[#E50914]" />
      </span>
    </div>
    <div className="text-center font-mono-x text-[8px] uppercase leading-relaxed tracking-[0.35em] text-white/40">
      Partners In<br />Every Experience
    </div>
  </div>
);

export const TeamPreview = () => {
  const navigate = useNavigate();
  return (
    <section className="border-t border-white/[0.06] px-5 py-16 sm:px-10 sm:py-20 lg:px-16" data-testid="team-section">
      <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> About Us
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
            THE PEOPLE BEHIND<br />
            <span className="text-outline">THE EXPERIENCE</span>
          </h2>
        </div>
        <button
          data-testid="team-meet-button"
          data-hover
          onClick={() => navigate("/about")}
          className="group flex items-center gap-3 border border-white/20 px-6 py-3 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/80 transition-colors duration-300 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white"
        >
          Meet the Team
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      <div className="mx-auto max-w-[900px]">
        <div className="grid items-start gap-10 sm:grid-cols-[1fr_auto_1fr] sm:gap-6 lg:gap-10">
          <div className="sm:justify-self-start sm:w-full sm:max-w-[280px]">
            <Portrait member={TEAM[0]} i={0} />
          </div>
          <PartnerLoop />
          <div className="sm:justify-self-end sm:w-full sm:max-w-[280px]">
            <Portrait member={TEAM[1]} i={1} />
          </div>
        </div>
      </div>
    </section>
  );
};
