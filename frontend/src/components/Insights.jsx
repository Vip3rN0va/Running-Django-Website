import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BLOGS, CASE_STUDIES } from "../data/content";

const InsightCard = ({ item, kind, i }) => {
  const navigate = useNavigate();
  const to = kind === "blog" ? `/blogs/${item.slug}` : `/case-studies/${item.id}`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`insight-card-${kind}-${i}`}
      data-hover
      onClick={() => navigate(to)}
      className="group cursor-pointer border border-white/[0.08] bg-[#121215] transition-colors duration-500 hover:border-[#E50914]/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={kind === "blog" ? item.cover : item.image}
          alt={kind === "blog" ? item.title : item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 bg-[#0A0A0B]/70 px-3 py-1.5 font-mono-x text-[9px] uppercase tracking-[0.25em] text-[#E50914] backdrop-blur-md">
          {kind === "blog" ? item.category : "Case Study"}
        </span>
      </div>
      <div className="p-6">
        <div className="font-mono-x text-[9px] uppercase tracking-[0.25em] text-white/35">
          {kind === "blog" ? `${item.date} — ${item.readTime}` : `${item.client} — ${item.year}`}
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold uppercase leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-[#E50914]">
          {kind === "blog" ? item.title : item.name}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/50">
          {kind === "blog" ? item.excerpt : item.tagline}
        </p>
        <div className="mt-5 flex items-center gap-2 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 group-hover:text-white">
          Read More
          <ArrowUpRight size={13} className="text-[#E50914] transition-transform duration-300 group-hover:rotate-45" />
        </div>
      </div>
    </motion.article>
  );
};

export const Insights = () => {
  const navigate = useNavigate();
  const featured = [
    ...BLOGS.slice(0, 2).map((b) => ({ kind: "blog", item: b })),
    ...CASE_STUDIES.slice(0, 2).map((c) => ({ kind: "case", item: c })),
  ];

  return (
    <section id="insights" className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16" data-testid="insights-section">
      <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/40">
            <span className="h-px w-10 bg-[#E50914]" /> Journal & Work Diaries
          </div>
          <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
            INSIGHTS & <span className="text-[#E50914]">STORIES</span>
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            data-testid="insights-view-all-blogs"
            data-hover
            onClick={() => navigate("/blogs")}
            className="group flex items-center gap-2 border border-white/20 px-5 py-3 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/80 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            All Blogs <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            data-testid="insights-view-all-cases"
            data-hover
            onClick={() => navigate("/case-studies")}
            className="group flex items-center gap-2 border border-[#E50914]/60 px-5 py-3 font-mono-x text-[10px] uppercase tracking-[0.25em] text-[#E50914] transition-colors duration-300 hover:bg-[#E50914] hover:text-white"
          >
            All Case Studies <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((f, i) => (
          <InsightCard key={i} item={f.item} kind={f.kind} i={i} />
        ))}
      </div>
    </section>
  );
};
