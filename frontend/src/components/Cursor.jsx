import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export const Cursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      setHovering(!!e.target.closest("a, button, input, select, textarea, [data-hover]"));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        data-testid="cursor-ring"
        className="pointer-events-none fixed left-0 top-0 z-[95] rounded-full border border-white/60 mix-blend-difference"
        style={{ x: sx, y: sy }}
        animate={{
          width: hovering ? 52 : 32,
          height: hovering ? 52 : 32,
          marginLeft: hovering ? -26 : -16,
          marginTop: hovering ? -26 : -16,
          scale: pressed ? 0.8 : 1,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
      <motion.div
        data-testid="cursor-dot"
        className="pointer-events-none fixed left-0 top-0 z-[95] h-1.5 w-1.5 rounded-full bg-[#E50914]"
        style={{ x, y, marginLeft: -3, marginTop: -3 }}
      />
    </>
  );
};
