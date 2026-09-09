import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Capabilities } from "./components/Capabilities";
import { Clients } from "./components/Clients";
import { Contact } from "./components/Contact";
import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Loader } from "./components/Loader";
import { Marquee } from "./components/Marquee";
import { Navbar } from "./components/Navbar";
import { Process } from "./components/Process";
import { Stages } from "./components/Stages";
import { Statement } from "./components/Statement";
import { Why } from "./components/Why";
import { Work } from "./components/Work";
import { World } from "./components/World";

function App() {
  const [loading, setLoading] = useState(true);
  const onDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="App font-sans text-[#F4F4F6] antialiased" data-testid="app-root">
      <Cursor />
      <AnimatePresence>{loading && <Loader onDone={onDone} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero started={!loading} />
        <Marquee />
        <Statement />
        <Capabilities />
        <Work />
        <Stages />
        <World />
        <Why />
        <Process />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <div className="grain-overlay" aria-hidden="true" />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#121215",
            border: "1px solid rgba(229,9,20,0.4)",
            color: "#F4F4F6",
            borderRadius: 0,
          },
        }}
      />
    </div>
  );
}

export default App;
