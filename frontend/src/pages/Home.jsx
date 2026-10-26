import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Capabilities } from "../components/Capabilities";
import { Clientele } from "../components/Clientele";
import { Contact } from "../components/Contact";
import { GlobalFootprint } from "../components/GlobalFootprint";
import { Hero } from "../components/Hero";
import { Insights } from "../components/Insights";
import { Marquee } from "../components/Marquee";
import { Process } from "../components/Process";
import { Stages } from "../components/Stages";
import { Statement } from "../components/Statement";
import { TeamPreview } from "../components/TeamPreview";
import { Testimonials } from "../components/Testimonials";
import { Why } from "../components/Why";
import { Work } from "../components/Work";
import { World } from "../components/World";
import { scrollToId } from "../lib/scroll";

export default function Home({ started }) {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const t = setTimeout(() => scrollToId(location.state.scrollTo), 500);
      return () => clearTimeout(t);
    }
  }, [location.state]);

  return (
    <>
      <Hero started={started} />
      <GlobalFootprint />
      <Marquee />
      <Statement />
      <Capabilities />
      <Clientele />
      <Work />
      <Stages />
      <World />
      <Why />
      <Process />
      <Testimonials />
      <Insights />
      <TeamPreview />
      <Contact />
    </>
  );
}
