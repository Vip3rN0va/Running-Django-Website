import { geoDistance, geoGraticule, geoOrthographic, geoPath } from "d3-geo";
import { useInView } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { feature } from "topojson-client";
import { GEO_COUNTRIES, GEO_TOTAL_EVENTS } from "../data/geo";

const PANEL_W = 272;

const useCountUp = (target, reduced) => {
  const [v, setV] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) {
      setV(target);
      return;
    }
    let raf;
    const t0 = performance.now();
    const dur = 900;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return v;
};

const CountryPanel = ({ country, reduced, onClose }) => {
  const count = useCountUp(country.total, reduced);
  return (
    <div
      data-testid="country-panel"
      className="w-[260px] border border-white/10 bg-[#121215]/92 p-5 shadow-2xl shadow-black/60 backdrop-blur-xl"
      role="dialog"
      aria-label={`${country.name}: ${country.total}+ events across ${country.cities.length} cities`}
    >
      <div className="absolute left-0 top-0 h-[2px] w-full" style={{ background: country.color }} />
      <div className="flex items-center justify-between">
        <span className="font-mono-x text-[9px] uppercase tracking-[0.3em] text-white/40">Country</span>
        <button
          data-testid="country-panel-close"
          data-hover
          onClick={onClose}
          aria-label="Close country panel"
          className="flex h-7 w-7 items-center justify-center border border-white/15 text-white/60 transition-colors hover:border-[#E50914] hover:text-white"
        >
          <X size={12} />
        </button>
      </div>
      <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-tight text-white" data-testid="country-panel-name">
        {country.name}
      </h3>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span
          className="font-display text-5xl font-semibold tabular-nums text-white"
          aria-live="polite"
          aria-label={`${country.total} plus events`}
          data-testid="country-panel-count"
        >
          {count}
        </span>
        <span className="font-display text-2xl font-semibold" style={{ color: country.color }}>+</span>
        <span className="ml-2 font-mono-x text-[9px] uppercase tracking-[0.3em] text-white/40">Events</span>
      </div>
      <ul className="mt-4 max-h-36 space-y-1.5 overflow-y-auto border-t border-white/[0.08] pt-3">
        {country.cities.map((ct) => (
          <li key={ct.name} className="flex items-center gap-2.5 text-xs text-white/65">
            <span className="h-1 w-1 shrink-0 rounded-full" style={{ background: country.color }} />
            {ct.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const GlobalFootprint = () => {
  const sectionRef = useRef(null);
  const mapRef = useRef(null);
  const closeTimer = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-120px" });
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const [geoms, setGeoms] = useState(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(null);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch("/data/world-countries.json")
      .then((r) => r.json())
      .then((topo) => {
        if (!alive) return;
        const feats = feature(topo, topo.objects.countries).features.filter(
          (f) => f.properties.name !== "Antarctica"
        );
        setGeoms(feats);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useLayoutEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    const onDown = (e) => {
      if (!e.target.closest("[data-geo-interactive]")) setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const projection = useMemo(() => {
    if (!geoms || !size.w || !size.h) return null;
    // Orthographic = realistic curved globe view, centered on our footprint.
    return geoOrthographic()
      .rotate([-38, -24])          // spin globe so our cities face front
      .fitExtent(
        [
          [size.w * 0.02, size.h * 0.02],
          [size.w * 0.98, size.h * 0.98],
        ],
        { type: "Sphere" }
      )
      .clipAngle(90);
  }, [geoms, size]);

  const pathGen = useMemo(() => (projection ? geoPath(projection) : null), [projection]);

  const spherePath = useMemo(() => (pathGen ? pathGen({ type: "Sphere" }) : null), [pathGen]);
  const graticulePath = useMemo(() => (pathGen ? pathGen(geoGraticule()()) : null), [pathGen]);

  const pins = useMemo(() => {
    if (!projection) return [];
    const raw = [];
    GEO_COUNTRIES.forEach((c) => {
      c.cities.forEach((city, ci) => {
        const pt = projection([city.lng, city.lat]);
        if (!pt) return; // behind the globe
        const [x, y] = pt;
        // hide pins on the far side of the globe
        const visible = geoDistance([city.lng, city.lat], projection.invert([size.w / 2, size.h / 2])) <= Math.PI / 2;
        raw.push({ ...city, country: c.name, isAnchor: ci === 0, x, y, px: x, py: y, visible });
      });
    });
    for (let pass = 0; pass < 5; pass++) {
      for (let i = 0; i < raw.length; i++) {
        for (let j = i + 1; j < raw.length; j++) {
          const a = raw[i];
          const b = raw[j];
          let dx = b.px - a.px;
          let dy = b.py - a.py;
          let d = Math.hypot(dx, dy);
          if (d < 18) {
            if (d < 0.5) {
              dx = 1;
              dy = 0;
              d = 1;
            }
            const push = (18 - d) / 2;
            a.px -= (dx / d) * push;
            a.py -= (dy / d) * push;
            b.px += (dx / d) * push;
            b.py += (dy / d) * push;
          }
        }
      }
    }
    return raw;
  }, [projection, size]);

  const openCountry = (c) => {
    clearTimeout(closeTimer.current);
    setActive(c);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActive(null), 180);
  };

  const anchorPin = active ? pins.find((p) => p.country === active.name && p.isAnchor) : null;

  const panelPos = useMemo(() => {
    if (!anchorPin || !size.w) return null;
    const flip = anchorPin.px > size.w - PANEL_W - 40;
    const left = flip ? Math.max(8, anchorPin.px - PANEL_W - 18) : Math.min(size.w - PANEL_W - 8, anchorPin.px + 18);
    const top = Math.max(16, Math.min(size.h - 300, anchorPin.py - 130));
    return { left, top };
  }, [anchorPin, size]);

  const activeTopo = active?.topoName;
  const colorByTopo = useMemo(() => {
    const m = {};
    GEO_COUNTRIES.forEach((c) => {
      m[c.topoName] = c.color;
    });
    return m;
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-white/[0.06] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
      data-testid="map-section"
      aria-label="Our global footprint — events by country"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> Global Presence
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
            OUR GLOBAL <span className="text-[#E50914]">FOOTPRINT</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/45">
          {GEO_TOTAL_EVENTS}+ events delivered across {GEO_COUNTRIES.length} countries — hover a pin
          for a city, select a country for the full picture.
        </p>
      </div>

      <div
        ref={mapRef}
        className="relative aspect-[4/3] w-full select-none overflow-hidden border border-white/[0.06] bg-[#0C0C0E] sm:aspect-[2/1]"
        data-testid="world-map"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : "translateY(30px)",
          transition: reduced ? "none" : "opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/[0.05] blur-[120px]" />

        {!geoms && (
          <div className="flex h-full items-center justify-center font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/30">
            Loading map…
          </div>
        )}

        {geoms && pathGen && (
          <svg width={size.w} height={size.h} className="block" aria-hidden="true">
            <defs>
              <radialGradient id="globe-ocean" cx="50%" cy="42%" r="72%">
                <stop offset="0%" stopColor="#17171C" />
                <stop offset="60%" stopColor="#101014" />
                <stop offset="100%" stopColor="#08080A" />
              </radialGradient>
            </defs>
            {/* globe body + subtle latitude/longitude graticule for the curved-earth feel */}
            <path d={spherePath} fill="url(#globe-ocean)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            {graticulePath && (
              <path d={graticulePath} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
            )}
            {geoms.map((g) => {
              const cColor = colorByTopo[g.properties.name];
              const isActive = g.properties.name === activeTopo;
              const d = pathGen(g);
              if (!d) return null;
              return (
                <path
                  key={g.properties.name}
                  d={d}
                  fill={
                    isActive
                      ? `${cColor}66`
                      : cColor
                        ? `${cColor}2E`
                        : "#1B1B21"
                  }
                  stroke={cColor ? `${cColor}80` : "rgba(255,255,255,0.08)"}
                  strokeWidth={cColor ? 0.8 : 0.5}
                  style={{ transition: "fill 0.5s ease, stroke 0.5s ease" }}
                />
              );
            })}
          </svg>
        )}

        {pins.filter((p) => p.visible).map((p, i) => {
          const dimmed = active && p.country !== active.name;
          const shown = inView || reduced;
          return (
            <button
              key={`${p.country}-${p.name}`}
              data-testid={`city-pin-${slug(p.name)}`}
              data-hover
              aria-label={`${p.name}, ${p.country}`}
              className="absolute z-20 rounded-full p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E50914]"
              style={{
                left: p.px,
                top: p.py,
                transform: "translate(-50%, -50%)",
                opacity: dimmed ? 0.25 : shown ? 1 : 0,
                transition: reduced ? "none" : `opacity 0.4s ease ${0.5 + i * 0.055}s`,
              }}
              onMouseEnter={() => setTip(p)}
              onMouseLeave={() => setTip((t) => (t === p ? null : t))}
              onFocus={() => setTip(p)}
              onBlur={() => setTip((t) => (t === p ? null : t))}
              onClick={(e) => {
                e.stopPropagation();
                setTip((t) => (t === p ? null : p));
              }}
            >
              <span
                className={`block h-2 w-2 rounded-full bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.7)] transition-transform duration-300 hover:scale-150 sm:h-2.5 sm:w-2.5 ${
                  dimmed ? "" : ""
                }`}
              />
            </button>
          );
        })}

        {pins
          .filter((p) => p.isAnchor)
          .map((p) => {
            const c = GEO_COUNTRIES.find((x) => x.name === p.country);
            return (
              <button
                key={`ring-${p.country}`}
                data-testid={`country-ring-${slug(p.country)}`}
                data-hover
                data-geo-interactive
                aria-label={`${p.country}: ${c.total}+ events — open details`}
                className="absolute z-20 rounded-full p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E50914]"
                style={{
                  left: p.px,
                  top: p.py - 26,
                  transform: "translate(-50%, -50%)",
                  opacity: inView || reduced ? 1 : 0,
                  transition: reduced ? "none" : "opacity 0.5s ease 1.4s",
                }}
                onMouseEnter={() => openCountry(c)}
                onMouseLeave={scheduleClose}
                onFocus={() => openCountry(c)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(c);
                }}
              >
                <span
                  className={`relative flex h-6 w-6 items-center justify-center rounded-full bg-[#E50914] shadow-[0_0_14px_rgba(229,9,20,0.6)] transition-transform duration-300 hover:scale-110 ${
                    active?.name === p.country ? "scale-110" : ""
                  }`}
                >
                  <MapPin size={11} className="text-white" strokeWidth={2.5} />
                  {!reduced && (
                    <span className="pin-pulse absolute inset-0 rounded-full border border-[#E50914]" />
                  )}
                </span>
              </button>
            );
          })}

        {tip && (
          <div
            className="pointer-events-none absolute z-30 -translate-x-1/2 whitespace-nowrap border border-white/10 bg-[#0A0A0B]/90 px-3 py-1.5 backdrop-blur-md"
            style={{ left: tip.px, top: tip.py - 34 }}
            role="status"
            data-testid="city-tooltip"
          >
            <span className="font-display text-xs font-semibold uppercase tracking-wide text-white">{tip.name}</span>
            <span
              className="ml-2 font-mono-x text-[9px] uppercase tracking-[0.2em]"
              style={{ color: GEO_COUNTRIES.find((c) => c.name === tip.country)?.color || "#E50914" }}
            >
              {tip.country}
            </span>
          </div>
        )}

        {active && panelPos && (
          <div
            className="absolute z-30"
            style={{ left: panelPos.left, top: panelPos.top }}
            data-geo-interactive
            onMouseEnter={() => clearTimeout(closeTimer.current)}
            onMouseLeave={scheduleClose}
          >
            <CountryPanel key={active.name} country={active} reduced={reduced} onClose={() => setActive(null)} />
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2" data-testid="country-chips">
        {GEO_COUNTRIES.map((c) => (
          <button
            key={c.name}
            data-testid={`country-chip-${slug(c.name)}`}
            data-hover
            data-geo-interactive
            aria-label={`${c.name}: ${c.total}+ events — open details`}
            onClick={(e) => {
              e.stopPropagation();
              setActive(c);
            }}
            onMouseEnter={() => openCountry(c)}
            onMouseLeave={scheduleClose}
            className={`border px-4 py-2.5 font-mono-x text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E50914] ${
              active?.name === c.name
                ? "border-[#E50914] bg-[#E50914]/10 text-white"
                : "border-white/12 text-white/55 hover:border-white/40 hover:text-white"
            }`}
          >
            <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: c.color }} />
            {c.name} <span style={{ color: c.color }}>{c.total}+</span>
          </button>
        ))}
      </div>

      <p className="sr-only">
        Running Django Events has delivered events in {GEO_COUNTRIES.map((c) => `${c.name} (${c.total}+ events: ${c.cities.map((x) => x.name).join(", ")})`).join("; ")}.
      </p>
    </section>
  );
};
