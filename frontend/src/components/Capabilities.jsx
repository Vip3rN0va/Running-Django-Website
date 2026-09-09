import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { CAPABILITIES } from "../data/content";

const Card = ({ cap, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
    data-testid={`capability-card-${cap.num}`}
    data-hover
    className="group relative min-h-[380px] overflow-hidden border border-white/[0.07] bg-[#121215] lg:h-[72vh] lg:min-h-0 lg:flex-[1_1_0%] lg:transition-[flex] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[2.6_1_0%]"
  >
    <img
      src={cap.image}
      alt={cap.title}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover opacity-25 transition-all duration-[1.2s] ease-out group-hover:scale-105 group-hover:opacity-50"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/50 to-transparent" />
    <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#E50914] transition-all duration-700 ease-out group-hover:w-full" />

    <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
      <div className="flex items-start justify-between">
        <span className="font-mono-x text-sm text-[#E50914]">{cap.num}</span>
        <Plus
          size={20}
          className="text-white/40 transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#E50914]"
        />
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold uppercase leading-none tracking-tight text-white transition-all duration-500 sm:text-3xl lg:group-hover:text-4xl">
          {cap.title}
        </h3>
        <p className="mt-3 font-mono-x text-[10px] uppercase tracking-[0.3em] text-[#E50914]">
          {cap.tagline}
        </p>
        <div className="mt-5 transition-all duration-500 lg:translate-y-6 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <p className="max-w-sm text-sm leading-relaxed text-white/60">{cap.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {cap.items.map((it) => (
              <li
                key={it}
                className="border border-white/15 px-3 py-1.5 font-mono-x text-[9px] uppercase tracking-[0.2em] text-white/70"
              >
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </motion.div>
);

export const Capabilities = () => (
  <section id="capabilities" className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16" data-testid="capabilities-section">
    <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
          <span className="h-px w-10 bg-[#E50914]" /> Capabilities
        </div>
        <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
          WHAT WE<br />
          <span className="text-outline">BUILD</span>
        </h2>
      </div>
      <p className="max-w-sm text-sm leading-relaxed text-white/45">
        Four disciplines, one crew. Hover a discipline — or tap it — to see what lives inside.
      </p>
    </div>

    <div className="flex flex-col gap-3 lg:flex-row">
      {CAPABILITIES.map((cap, i) => (
        <Card key={cap.num} cap={cap} i={i} />
      ))}
    </div>
  </section>
);
