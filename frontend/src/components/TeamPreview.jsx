import { motion, useInView } from "framer-motion";
import { Handshake } from "lucide-react";
import { useRef } from "react";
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

// Big unique looping emblem: rotating circular text ring + orbiting dots around a handshake core.
const PartnerLoop = () => {
  const ringText = "RUNNING DJANGO • PARTNERS IN EVERY EXPERIENCE • ";
  return (
    <div className="flex flex-col items-center justify-center gap-6 self-center" data-testid="team-partner-loop">
      <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
        {/* rotating circular text ring */}
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <path id="duo-ring" d="M 100,100 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0" fill="none" />
          </defs>
          <text className="fill-white font-mono-x" style={{ fontSize: 10.5, letterSpacing: 3 }}>
            <textPath href="#duo-ring" textLength="527" lengthAdjust="spacingAndGlyphs">{ringText}</textPath>
          </text>
        </motion.svg>
        {/* counter-rotating dashed ring */}
        <motion.span
          className="absolute inset-8 rounded-full border border-dashed border-[#E50914]/40"
          animate={{ rotate: -360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        />
        {/* two orbiting dots on the dashed ring */}
        <motion.span
          className="absolute inset-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.9)]" />
          <span className="absolute left-1/2 bottom-0 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.7)]" />
        </motion.span>
        {/* pulsing core */}
        <motion.span
          className="absolute inset-14 rounded-full bg-[#E50914]/15 blur-md"
          animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#E50914]/60 bg-[#121215]"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Handshake size={30} className="text-[#E50914]" />
        </motion.span>
      </div>
      <div className="text-center font-mono-x text-[9px] uppercase leading-relaxed tracking-[0.35em] text-white">
        Partners In<br />Every Experience
      </div>
    </div>
  );
};

// Founder card for the home preview — text sits beside the image.
const FounderSide = ({ member, i, flip }) => {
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
      className={`group flex items-center gap-5 sm:gap-6 ${flip ? "flex-row-reverse" : "flex-row"}`}
    >
      <div className="relative w-40 shrink-0 overflow-hidden border border-white/[0.08] sm:w-48">
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={inView ? { clipPath: "inset(0% 0 0 0)" } : {}}
          transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.76, 0, 0.24, 1] }}
          className="relative aspect-[4/5]"
        >
          <motion.div
            initial={{ x: "-101%" }}
            animate={inView ? { x: "101%" } : {}}
            transition={{ duration: 1.0, delay: 0.2 + i * 0.15, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-0 z-10 bg-[#E50914]"
          />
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
          <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 group-hover:w-full" />
        </motion.div>
      </div>
      <div className={`overflow-hidden ${flip ? "text-right" : "text-left"}`}>
        <motion.div
          initial={{ y: "110%" }}
          animate={inView ? { y: "0%" } : {}}
          transition={{ duration: 0.8, delay: 0.7 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-white sm:text-xl">
            {member.name}
          </h3>
          <div className="mt-1 font-mono-x text-[9px] uppercase tracking-[0.3em] text-[#E50914]">
            {member.role}
          </div>
          <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-white/50 sm:text-sm">
            {member.bio}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const TeamPreview = () => {
  return (
    <section className="border-t border-white/[0.06] px-5 py-16 sm:px-10 sm:py-20 lg:px-16" data-testid="team-section">
      <div className="mb-14">
        <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
          <span className="h-px w-10 bg-[#E50914]" /> About Us
        </div>
        <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
          THE PEOPLE BEHIND<br />
          <span className="text-outline">THE EXPERIENCE</span>
        </h2>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        <div className="lg:justify-self-start">
          <FounderSide member={TEAM[0]} i={0} flip={true} />
        </div>
        <PartnerLoop />
        <div className="lg:justify-self-end">
          <FounderSide member={TEAM[1]} i={1} flip={false} />
        </div>
      </div>
    </section>
  );
};
