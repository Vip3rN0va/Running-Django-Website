import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { BLOGS } from "../data/content";

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const b = BLOGS.find((x) => x.slug === slug);

  if (!b) {
    return (
      <div className="px-5 py-48 text-center font-mono-x text-xs uppercase tracking-[0.3em] text-white/50">
        Article not found.
      </div>
    );
  }

  return (
    <article data-testid="blog-detail">
      <div className="relative h-[55svh] min-h-[380px] overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src={b.cover}
          alt={b.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-[#0A0A0B]/40" />
        <button
          data-testid="blog-back-button"
          data-hover
          onClick={() => navigate("/blogs")}
          className="group absolute left-5 top-24 flex items-center gap-2 border border-white/20 bg-[#0A0A0B]/60 px-4 py-2.5 font-mono-x text-[10px] uppercase tracking-[0.25em] text-white backdrop-blur-md transition-colors hover:border-[#E50914] hover:bg-[#E50914] sm:left-10"
        >
          <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" />
          All Blogs
        </button>
      </div>

      <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <div className="flex items-center gap-4 font-mono-x text-[10px] uppercase tracking-[0.3em] text-white/40">
          <span className="text-[#E50914]">{b.category}</span>
          <span>{b.date}</span>
          <span>{b.readTime}</span>
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-white sm:text-5xl">
          {b.title}
        </h1>
        <div className="mt-10 space-y-6 border-t border-white/[0.08] pt-10 text-base leading-relaxed text-white/60">
          <p>{b.excerpt}</p>
          <p>
            This article is an editorial placeholder. The full piece — written from the Running
            Django Events studio floor — will be published here, covering the thinking, the
            sketches, the renders and the production reality behind the topic.
          </p>
          <p>
            Replace this copy with the final article content when supplied. The layout supports
            long-form text, pull quotes and inline imagery.
          </p>
        </div>
      </div>
    </article>
  );
}
