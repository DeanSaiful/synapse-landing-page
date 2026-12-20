import { useEffect, type RefObject } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

/** Counts the element's text from 0 to `end` the first time it scrolls into view. */
export function useCountUp(ref: RefObject<HTMLElement | null>, end: number, delay = 0) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = String(end);
      return;
    }
    const counter = { v: 0 };
    el.textContent = "0";
    const tween = gsap.to(counter, {
      v: end,
      duration: 1.8,
      delay,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = String(Math.round(counter.v));
      },
      scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, end, delay]);
}
