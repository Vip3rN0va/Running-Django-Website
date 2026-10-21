import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { IMAGES } from "../data/content";
import { scrollToId } from "../lib/scroll";
import { Magnetic } from "./Magnetic";

const LINES = [
  { text: "WE DON'T JUST", cls: "text-[#F4F4F6]" },
  { text: "BUILD EVENTS.", cls: "text-outline" },
  { text: "WE BUILD", cls: "text-[#F4F4F6]" },
  { text: "EXPERIENCES.", cls: "text-[#E50914]" },
];

export const Hero = ({ started }) => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 40, damping: 18 });
  const smy = useSpring(my, { stiffness: 40, damping: 18 });

  const bgX = useTransform(smx, (v) => v * -30);
  const bgY = useTransform(smy, (v) => v * -20);
  const orb1X = useTransform(smx, (v) => v * 60);
  const orb1Y = useTransform(smy, (v) => v * 40);
  const orb2X = useTransform(smx, (v) => v * -80);
  const orb2Y = useTransform(smy, (v) => v * -50);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const onMouseMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      data-testid="hero-section"
    >
      <div className="h-20 shrink-0 sm:h-24" aria-hidden="true" />
      <motion.div className="absolute inset-[-5%]" style={{ x: bgX, y: bgY }}>
        <img
          src={IMAGES.hero}
          alt=""
          className="h-full w-full object-cover opacity-45"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/70 via-[#0A0A0B]/40 to-[#0A0A0B]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0A0A0B_85%)]" />
      </motion.div>

      <motion.div style={{ x: orb1X, y: orb1Y }} className="absolute left-[8%] top-[18%]">
        <div className="animate-glow h-64 w-64 rounded-full bg-[#E50914]/25 blur-[110px]" />
      </motion.div>
      <motion.div style={{ x: orb2X, y: orb2Y }} className="absolute bottom-[30%] right-[5%]">
        <div className="animate-glow h-80 w-80 rounded-full bg-[#E50914]/15 blur-[130px]" style={{ animationDelay: "2s" }} />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 px-5 pb-28 sm:px-10 lg:px-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/50 sm:text-xs"
          data-testid="hero-label"
        >
          <span className="h-px w-10 bg-[#E50914]" />
          Running Django Events / Creative Event Experiences
        </motion.div>

        <h1
          data-testid="hero-headline"
          className="font-display text-[clamp(2.6rem,8vw,6.6rem)] font-semibold leading-[0.92] tracking-tight"
        >
          {LINES.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${line.cls}`}
                initial={{ y: "112%", rotate: 1.5 }}
                animate={started ? { y: "0%", rotate: 0 } : {}}
                transition={{ duration: 1, delay: 0.35 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <button
              data-testid="hero-cta-join"
              data-hover
              onClick={() => scrollToId("contact")}
              className="group flex items-center gap-3 bg-[#E50914] px-8 py-4 font-mono-x text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#ff1f2b]"
            >
              Let's Create a New Event
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              data-testid="hero-cta-explore"
              data-hover
              onClick={() => scrollToId("work")}
              className="border border-white/25 px-8 py-4 font-mono-x text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              Explore Our Work
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.button
        data-testid="hero-scroll-indicator"
        data-hover
        onClick={() => scrollToId("statement")}
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono-x text-[9px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
        <span className="h-12 w-px overflow-hidden bg-white/10">
          <span className="animate-scroll-line block h-full w-px bg-[#E50914]" />
        </span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 lg:block"
      >
        <span className="font-mono-x text-[9px] uppercase tracking-[0.5em] text-white/30">
          EST. MMXXIV — Worldwide
        </span>
      </motion.div>
    </section>
  );
};
