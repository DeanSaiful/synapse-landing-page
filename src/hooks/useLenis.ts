import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";

/** Height of the fixed navbar plus a little room, so section headings don't land under it. */
const NAV_OFFSET = 88;

/**
 * Smooth (inertia) scrolling is for wide screens only. On phones and narrow windows the page
 * keeps the browser's own scrolling, which follows the finger or wheel directly.
 */
const SMOOTH_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

let instance: Lenis | null = null;

/** Scroll to a selector or element: Lenis where it runs, the browser's own scrolling elsewhere. */
export function scrollToTarget(target: string | HTMLElement) {
  // The footer is fixed behind the page on desktop, so "the footer" means "the bottom".
  if (target === "#footer") target = "bottom";
  if (instance) {
    instance.scrollTo(target, { offset: -NAV_OFFSET, duration: 1.4 });
    return;
  }
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (target === "bottom") {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  const top = target === "#top" ? 0 : el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior });
}

/** Lenis inertia scrolling on wide screens, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function useLenis() {
  useEffect(() => {
    const query = window.matchMedia(SMOOTH_QUERY);
    let tick: ((time: number) => void) | null = null;

    const start = () => {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      instance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };

    const stop = () => {
      if (tick) {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33); // GSAP's default, which Lenis had switched off
      }
      tick = null;
      instance?.destroy();
      instance = null;
    };

    // Start or stop as the window crosses the breakpoint (e.g. resizing in DevTools).
    const sync = () => {
      if (query.matches && !instance) start();
      else if (!query.matches && instance) stop();
    };

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);
}

/** Pause or resume smooth scrolling (e.g. while a full-screen menu is open). */
export function setScrollLocked(locked: boolean) {
  if (locked) instance?.stop();
  else instance?.start();
}
