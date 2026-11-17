import { useEffect, useRef } from "react";
import { CLIENTS } from "../data/content";

export const ClientLogo = ({ client }) => (
  <div
    data-testid={`client-logo-${client.id}`}
    className="group flex h-28 shrink-0 items-center justify-center sm:h-32"
  >
    <img
      src={client.image}
      alt={client.name}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      style={{ height: client.h || 48 }}
      className="pointer-events-none w-auto max-w-[340px] select-none object-contain opacity-100 transition-transform duration-500 group-hover:scale-105"
    />
  </div>
);

export const Clientele = () => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const pos = useRef(0);
  const setW = useRef(0);
  const raf = useRef(0);
  const last = useRef(0);
  const dragging = useRef(false);
  const dragX = useRef(0);
  const dragPos = useRef(0);
  const resumeAt = useRef(0);
  const hovering = useRef(false);
  const reduced = useRef(
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      // track contains exactly 2 copies; one set is half its scroll width
      setW.current = track.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const SPEED = 67; // px per second
    const step = (t) => {
      raf.current = requestAnimationFrame(step);
      const dt = Math.min(50, t - last.current);
      last.current = t;
      if (reduced.current || dragging.current || hovering.current) return;
      if (t < resumeAt.current) return;
      pos.current -= (SPEED * dt) / 1000;
      const w = setW.current;
      if (w > 0) {
        if (pos.current <= -w) pos.current += w;
        if (pos.current > 0) pos.current -= w;
      }
      track.style.transform = `translate3d(${pos.current}px,0,0)`;
    };
    if (!reduced.current) raf.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
    };
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    dragX.current = e.clientX;
    dragPos.current = pos.current;
    viewportRef.current?.setPointerCapture(e.pointerId);
    viewportRef.current?.classList.add("cursor-grabbing");
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    const w = setW.current || 1;
    let p = dragPos.current + (e.clientX - dragX.current);
    // wrap into [-w, 0]
    p = ((p % w) + w) % w - w;
    pos.current = p;
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${p}px,0,0)`;
  };
  const endDrag = (e) => {
    if (!dragging.current) return;
    dragging.current = false;
    resumeAt.current = performance.now() + 900;
    viewportRef.current?.releasePointerCapture?.(e.pointerId);
    viewportRef.current?.classList.remove("cursor-grabbing");
  };

  return (
    <section className="border-y border-white/[0.06] bg-[#0D0D0F] py-12 sm:py-16" data-testid="clientele-section">
      <div className="mb-12 flex items-center justify-center gap-4 px-5">
        <span className="h-px w-12 bg-[#E50914]" />
        <h2 className="font-mono-x text-[11px] font-bold uppercase tracking-[0.45em] text-white/60 sm:text-xs">
          Trusted By
        </h2>
        <span className="h-px w-12 bg-[#E50914]" />
      </div>

      <div
        ref={viewportRef}
        data-testid="clientele-slider"
        className="relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(e) => {
          hovering.current = false;
          endDrag(e);
        }}
        onPointerEnter={() => {
          hovering.current = true;
        }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0D0D0F] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0D0D0F] to-transparent sm:w-28" />
        <div ref={trackRef} className="flex w-max items-center gap-14 pr-14 will-change-transform sm:gap-20 sm:pr-20">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <ClientLogo key={`${c.id}-${i}`} client={c} />
          ))}
        </div>
      </div>
    </section>
  );
};
