import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IMAGES, STAGES } from "../data/content";

const IdeaBlueprint = () => (
  <svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
    <rect width="1200" height="675" fill="#0c0c0f" />
    <defs>
      <pattern id="bgrid" width="50" height="50" patternUnits="userSpaceOnUse">
        <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="1200" height="675" fill="url(#bgrid)" />
    <rect x="330" y="170" width="540" height="230" fill="none" stroke="#E50914" strokeWidth="2" strokeDasharray="10 7" />
    <rect x="390" y="210" width="420" height="150" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
    <circle cx="600" cy="120" r="42" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="5 6" />
    <line x1="600" y1="162" x2="600" y2="170" stroke="rgba(255,255,255,0.3)" />
    <path d="M330 400 L140 630 M870 400 L1060 630" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeDasharray="4 9" />
    <path d="M330 400 L330 630 M870 400 L870 630" stroke="rgba(229,9,20,0.35)" strokeWidth="1" strokeDasharray="3 8" />
    <circle cx="600" cy="560" r="30" fill="none" stroke="#E50914" strokeWidth="2" />
    <circle cx="600" cy="560" r="5" fill="#E50914" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path
        key={i}
        d={`M ${380 + i * 110} 470 a 55 18 0 0 1 110 0`}
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.2"
      />
    ))}
    <g fontFamily="JetBrains Mono, monospace" fontSize="15" fill="rgba(255,255,255,0.55)" letterSpacing="2">
      <text x="340" y="155" fill="#E50914">MAIN STAGE — 26M SPAN</text>
      <text x="560" y="115">TRUSS RING</text>
      <text x="576" y="540">FOH</text>
      <text x="120" y="655">SIGHTLINE A</text>
      <text x="980" y="655">SIGHTLINE B</text>
      <text x="400" y="295" fill="rgba(255,255,255,0.4)">LED WALL 18 × 6M</text>
      <text x="480" y="505" fill="rgba(255,255,255,0.35)">AUDIENCE — 2,400 PAX</text>
    </g>
  </svg>
);

export const Stages = () => {
  const ref = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const p = useMotionValue(0);

  const ideaO = useTransform(p, [0.3, 0.5], [1, 0]);
  const visualO = useTransform(p, [0.32, 0.5], [0, 1]);
  const realityO = useTransform(p, [0.82, 1], [0, 1]);
  const handleLeft = useTransform(p, (v) => `${v * 100}%`);

  useEffect(() => {
    const unsub = p.on("change", (v) => {
      setStageIdx(v < 0.33 ? 0 : v < 0.72 ? 1 : 2);
    });
    return unsub;
  }, [p]);

  const updateFromEvent = (e) => {
    const r = ref.current.getBoundingClientRect();
    const v = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    p.set(v);
  };

  const goTo = (i) => {
    animate(p, i === 0 ? 0 : i === 1 ? 0.5 : 1, { duration: 0.9, ease: [0.65, 0, 0.35, 1] });
  };

  const stage = STAGES[stageIdx];

  return (
    <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16" data-testid="stages-section">
      <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> The Transformation
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
            IDEA <span className="text-[#E50914]">→</span> VISUAL <span className="text-[#E50914]">→</span>{" "}
            <span className="text-outline">REALITY</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/45">
          Drag across the frame — or pick a stage — to watch a sketch become a render become a night nobody forgot.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          ref={ref}
          data-testid="stages-slider"
          data-hover
          className="relative aspect-[16/12] touch-none select-none overflow-hidden border border-white/[0.08] sm:aspect-[16/8]"
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromEvent(e);
          }}
          onPointerMove={(e) => dragging && updateFromEvent(e)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          <div className="absolute inset-0">
            <IdeaBlueprint />
          </div>
          <motion.div style={{ opacity: visualO }} className="absolute inset-0">
            <img src={IMAGES.visual} alt="3D visualization render" className="h-full w-full object-cover" draggable={false} />
          </motion.div>
          <motion.div style={{ opacity: realityO }} className="absolute inset-0">
            <img src={IMAGES.reality} alt="Final event reality" className="h-full w-full object-cover" draggable={false} />
          </motion.div>
          <motion.div style={{ opacity: ideaO }} className="absolute inset-0" />

          <motion.div
            style={{ left: handleLeft }}
            className="absolute inset-y-0 z-10 w-px bg-[#E50914]"
          >
            <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E50914] bg-[#0A0A0B]/80 backdrop-blur-md">
              <MoveHorizontal size={18} className="text-[#E50914]" />
            </div>
          </motion.div>

          <div className="absolute left-5 top-5 z-10 flex items-center gap-3 bg-[#0A0A0B]/60 px-4 py-2 backdrop-blur-md">
            <span className="font-mono-x text-sm font-bold text-[#E50914]">{stage.num}</span>
            <span className="font-display text-lg font-semibold uppercase tracking-tight text-white" data-testid="stage-label">
              {stage.label}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <button
              key={s.key}
              data-testid={`stage-btn-${s.key}`}
              data-hover
              onClick={() => goTo(i)}
              className={`group border p-5 text-left transition-colors duration-300 ${
                stageIdx === i ? "border-[#E50914] bg-[#E50914]/[0.06]" : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono-x text-xs ${stageIdx === i ? "text-[#E50914]" : "text-white/40"}`}>
                  {s.num}
                </span>
                <span
                  className={`font-display text-xl font-semibold uppercase tracking-tight ${
                    stageIdx === i ? "text-white" : "text-white/50"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/45">{s.caption}</p>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
