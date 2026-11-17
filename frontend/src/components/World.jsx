import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Box, Cpu, Lightbulb, PenTool, Speaker, Users } from "lucide-react";
import { useRef } from "react";
import { IMAGES, WORLD_OBJECTS } from "../data/content";

const lineVar = (delay) => ({
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] } },
});

const ICONS = [Speaker, Lightbulb, PenTool, Box, Users, Cpu];

const Chip = ({ obj, i, mx, my }) => {
  const x = useTransform(mx, (v) => v * obj.depth);
  const y = useTransform(my, (v) => v * obj.depth * 0.7);
  const Icon = ICONS[i % ICONS.length];

  return (
    <motion.div
      style={{ x, y, left: `${obj.x}%`, top: `${obj.y}%` }}
      className="absolute z-10"
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: obj.delay * 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="animate-floaty" style={{ animationDelay: `${obj.delay}s` }}>
        <div
          data-hover
          data-testid={`world-object-${obj.label.toLowerCase()}`}
          className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md transition-colors duration-300 hover:border-[#E50914]/70 hover:bg-[#E50914]/15"
        >
          <Icon size={14} className="text-[#E50914]" />
          <span className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/80">
            {obj.label}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const World = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 45, damping: 16 });
  const smy = useSpring(my, { stiffness: 45, damping: 16 });
  const bgX = useTransform(smx, (v) => v * -24);
  const bgY = useTransform(smy, (v) => v * -16);

  const onMouseMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex min-h-[90svh] items-center justify-center overflow-hidden py-20"
      data-testid="world-section"
    >
      <motion.div className="absolute inset-[-5%]" style={{ x: bgX, y: bgY }}>
        <img src={IMAGES.world} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-[#0A0A0B]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#0A0A0B_88%)]" />
      </motion.div>
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/15 blur-[150px]" />

      {WORLD_OBJECTS.map((o, i) => (
        <Chip key={o.label} obj={o} i={i} mx={smx} my={smy} />
      ))}

      <div className="relative z-[5] px-5 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 font-mono-x text-[10px] uppercase tracking-[0.4em] text-white/50"
        >
          Event Experience
        </motion.div>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="font-display text-[10vw] font-semibold uppercase leading-[0.95] tracking-tight sm:text-[7.5vw]"
        >
          {["WHAT IF YOUR EVENT", "COULD FEEL LIKE"].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={lineVar(i * 0.14)} className="block text-[#F4F4F6]">
                {line}
              </motion.span>
            </span>
          ))}
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={lineVar(0.28)} className="block text-[#E50914]">
              A WORLD?
            </motion.span>
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base"
        >
          We assemble every element — stage, light, brand, architecture, audience and
          technology — into a single living system. Move your cursor. Everything responds.
          So will your guests.
        </motion.p>
      </div>
    </section>
  );
};
