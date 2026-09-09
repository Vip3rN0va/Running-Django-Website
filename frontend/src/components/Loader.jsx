import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const WORDS = ["RUNNING", "DJANGO"];

export const Loader = ({ onDone }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let v = 0;
    const t = setInterval(() => {
      v += Math.floor(Math.random() * 9) + 3;
      if (v >= 100) {
        v = 100;
        clearInterval(t);
        setTimeout(onDone, 550);
      }
      setCount(v);
    }, 95);
    return () => clearInterval(t);
  }, [onDone]);

  return (
    <motion.div
      data-testid="loader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0B]"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="overflow-hidden">
        <div className="flex gap-4 sm:gap-6">
          {WORDS.map((w, wi) => (
            <span key={w} className="flex overflow-hidden">
              {w.split("").map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.15 + (wi * 7 + i) * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display text-4xl sm:text-6xl font-semibold tracking-tight ${
                    wi === 1 ? "text-[#E50914]" : "text-[#F4F4F6]"
                  }`}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 flex w-56 items-center gap-4"
      >
        <div className="h-px flex-1 bg-white/10">
          <motion.div
            className="h-px bg-[#E50914]"
            style={{ width: `${count}%` }}
          />
        </div>
        <span className="font-mono-x text-xs tracking-widest text-white/50" data-testid="loader-progress">
          {count}%
        </span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-4 font-mono-x text-[10px] uppercase tracking-[0.35em] text-white/30"
      >
        We create experiences that move
      </motion.p>
    </motion.div>
  );
};
