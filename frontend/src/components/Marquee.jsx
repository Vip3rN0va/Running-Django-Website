import { MARQUEE_ITEMS } from "../data/content";

const Row = ({ items, className, animClass, outline }) => (
  <div className={`flex overflow-hidden border-white/[0.06] ${className}`}>
    <div className={`flex shrink-0 items-center gap-16 whitespace-nowrap py-5 pr-16 sm:gap-24 sm:pr-24 ${animClass}`}>
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-16 sm:gap-24">
          <span
            className={`font-display text-3xl font-semibold uppercase tracking-wide sm:text-5xl ${
              outline ? "text-outline" : "text-[#F4F4F6]"
            }`}
          >
            {t}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#E50914]" />
        </span>
      ))}
    </div>
  </div>
);

export const Marquee = () => (
  <div className="relative border-y border-white/[0.06] bg-[#0A0A0B]" data-testid="marquee">
    <Row items={MARQUEE_ITEMS} animClass="animate-marquee" className="border-b" />
    <Row items={[...MARQUEE_ITEMS].reverse()} animClass="animate-marquee-slow" className="" outline />
  </div>
);
