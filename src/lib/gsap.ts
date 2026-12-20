import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Media query under which animations are registered; reduced-motion users get the final state. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Default reveal from the spec. */
export const reveal = { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 };

export { gsap, ScrollTrigger };
