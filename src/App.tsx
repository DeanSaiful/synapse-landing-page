import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { scrollToTarget, useLenis } from "./hooks/useLenis";
import { NO_FILTERS, type Filters } from "./lib/filters";
import { ScrollTrigger } from "./lib/gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import FeaturedGrid from "./components/FeaturedGrid";
import Testimonials from "./components/Testimonials";
import JoinCTA from "./components/JoinCTA";
import Footer from "./components/Footer";

export default function App() {
  useLenis();
  const footRef = useRef<HTMLElement>(null);
  const [footH, setFootH] = useState(0);
  const [fixedFoot, setFixedFoot] = useState(true);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);

  const search = (f: Filters) => {
    setFilters(f);
    requestAnimationFrame(() => scrollToTarget("#featured"));
  };

  // Curtain reveal: the footer sits fixed behind the page, which leaves room for it below.
  // If the footer is taller than the screen it falls back to normal flow.
  useLayoutEffect(() => {
    const el = footRef.current;
    if (!el) return;
    const measure = () => {
      const h = el.offsetHeight;
      setFootH(h);
      setFixedFoot(h < window.innerHeight - 80);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [footH, fixedFoot]);

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }, []);

  return (
    <>
      <Navbar />
      <main
        id="main"
        className="relative z-10 bg-paper px-3 pt-3 pb-3 sm:px-5 sm:pt-5"
        style={{ marginBottom: fixedFoot ? footH : 0 }}
      >
        <div className="mx-auto max-w-[1400px] overflow-x-clip rounded-[28px] bg-white p-3 shadow-[0_50px_120px_-60px_rgba(31,255,42,0.55),0_2px_0_rgba(0,0,0,0.02)]">
          <Hero onSearch={search} />
          <About />
          <Stats />
          <FeaturedGrid filters={filters} onClear={() => setFilters(NO_FILTERS)} />
          <Testimonials />
          <JoinCTA />
        </div>
      </main>
      <Footer ref={footRef} fixed={fixedFoot} />
    </>
  );
}
