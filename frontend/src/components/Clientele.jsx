import { CLIENTS } from "../data/content";

export const ClientLogo = ({ client, index }) => (
  <div
    data-testid={`client-logo-${index}`}
    data-hover
    className="group flex h-24 w-56 shrink-0 items-center justify-center border border-white/[0.06] bg-[#0D0D0F] px-8 transition-colors duration-500 hover:border-[#E50914]/40 hover:bg-[#121215] sm:h-28 sm:w-64"
  >
    {client.image ? (
      <img
        src={client.image}
        alt={client.name}
        loading="lazy"
        decoding="async"
        className="max-h-10 w-auto object-contain opacity-40 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
      />
    ) : (
      <span
        className={`whitespace-nowrap text-lg text-white/25 transition-all duration-500 group-hover:text-white group-hover:[text-shadow:0_0_28px_rgba(229,9,20,0.6)] sm:text-xl ${client.style}`}
        style={client.serif ? { fontFamily: "Georgia, serif" } : undefined}
      >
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
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0D0D0F] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0D0D0F] to-transparent" />
      <div className="animate-marquee flex w-max gap-3 pr-3">
        {[...CLIENTS, ...CLIENTS].map((c, i) => (
          <ClientLogo key={`${c.name}-${i}`} client={c} index={i} />
        ))}
      </div>
    </div>

    <p className="mt-8 text-center font-mono-x text-[9px] uppercase tracking-[0.3em] text-white/25">
      Client logos are placeholders — replaced with supplied brand assets
    </p>
  </section>
);
