import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { BLOGS } from "../data/content";

export default function Blogs() {
  const navigate = useNavigate();

  return (
    <>
      <PageHero
        testId="blogs-hero"
        overline="The Journal"
        lines={[{ text: "INSIGHTS &" }, { text: "STORIES", cls: "text-[#E50914]" }]}
        desc="Notes from the studio floor — on experience design, visualization, production and brand worlds. Articles are editorial placeholders until final pieces are published."
      />
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16" data-testid="blogs-list">
        <div className="grid gap-6 md:grid-cols-2">
          {BLOGS.map((b, i) => (
            <motion.article
              key={b.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              data-testid={`blog-card-${b.slug}`}
              data-hover
              onClick={() => navigate(`/blogs/${b.slug}`)}
              className="group cursor-pointer border border-white/[0.08] bg-[#121215] transition-colors duration-500 hover:border-[#E50914]/50"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={b.cover}
                  alt={b.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121215] to-transparent opacity-70" />
                <span className="absolute left-5 top-5 bg-[#E50914] px-3 py-1.5 font-mono-x text-[9px] font-bold uppercase tracking-[0.25em] text-white">
                  {b.category}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/35">
                  {b.date} — {b.readTime}
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold uppercase leading-tight tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">
                  {b.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{b.excerpt}</p>
                <div className="mt-6 flex items-center gap-2 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 group-hover:text-white">
                  Read More
                  <ArrowUpRight size={13} className="text-[#E50914] transition-transform duration-300 group-hover:rotate-45" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
