import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import About from "./pages/About";
import BlogDetail from "./pages/BlogDetail";
import Blogs from "./pages/Blogs";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Terms from "./pages/Terms";

const Page = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.main>
);

const ScrollManager = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function Site() {
  const [loading, setLoading] = useState(true);
  const onDone = useCallback(() => setLoading(false), []);
  const location = useLocation();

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
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home started={!loading} /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/projects" element={<Page><Projects /></Page>} />
          <Route path="/projects/:id" element={<Page><ProjectDetail /></Page>} />
          <Route path="/case-studies" element={<Page><CaseStudies /></Page>} />
          <Route path="/case-studies/:id" element={<Page><CaseStudyDetail /></Page>} />
          <Route path="/blogs" element={<Page><Blogs /></Page>} />
          <Route path="/blogs/:slug" element={<Page><BlogDetail /></Page>} />
          <Route path="/privacy-policy" element={<Page><Privacy /></Page>} />
          <Route path="/terms-and-conditions" element={<Page><Terms /></Page>} />
          <Route path="*" element={<Page><Home started={!loading} /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <ScrollManager />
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

function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}

export default App;
