import { CLIENTS } from "../data/content";

export const ClientLogo = ({ client, index }) => (
  <div
    data-testid={`client-logo-${index}`}
    data-hover
    className="group flex h-28 shrink-0 items-center justify-center sm:h-32"
  >
    {client.image ? (
      <img
        src={client.image}
        alt={client.name}
        loading="lazy"
        decoding="async"
        style={{ height: client.h || 56 }}
        className="w-auto max-w-[340px] object-contain opacity-100 transition-transform duration-500 group-hover:scale-105"
      />
    ) : (
      <span className="border border-dashed border-white/15 px-4 py-2 font-mono-x text-[10px] uppercase tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:border-[#E50914]/40 group-hover:text-white/50">
        {client.name}
      </span>
    )}
  </div>
);

export const Clientele = () => (
  <section className="border-y border-white/[0.06] bg-[#0D0D0F] py-20 sm:py-24" data-testid="clientele-section">
    <div className="mb-12 flex items-center justify-center gap-4 px-5">
      <span className="h-px w-12 bg-[#E50914]" />
      <h2 className="font-mono-x text-[11px] font-bold uppercase tracking-[0.45em] text-white/60 sm:text-xs">
        Trusted By
      </h2>
      <span className="h-px w-12 bg-[#E50914]" />
    </div>

    <div className="marquee-hover-pause relative overflow-hidden" data-testid="clientele-slider">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0D0D0F] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0D0D0F] to-transparent sm:w-28" />
      <div className="animate-clients flex w-max items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
        {[...CLIENTS, ...CLIENTS].map((c, i) => (
          <ClientLogo key={`${c.name}-${i}`} client={c} index={i} />
        ))}
      </div>
    </div>
  </section>
);
