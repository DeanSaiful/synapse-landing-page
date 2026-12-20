import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { brand, nav } from "../content";
import { scrollToTarget, setScrollLocked } from "../hooks/useLenis";
import { gsap } from "../lib/gsap";

// Sections in page order. Ones without a nav link (hero, CTA) clear the highlight.
const SECTIONS = ["#top", "#about", "#stats", "#featured", "#testimonials", "#cta"];

/** Index of the nav link whose section is under the top part of the screen, or null. */
function currentLink(): number | null {
  const doc = document.documentElement;
  if (window.scrollY + window.innerHeight >= doc.scrollHeight - 80) {
    const i = nav.links.findIndex((l) => l.href === "#footer");
    if (i >= 0) return i;
  }
  const line = window.innerHeight * 0.4;
  let current = "#top";
  for (const id of SECTIONS) {
    const el = document.querySelector(id);
    if (el && el.getBoundingClientRect().top <= line) current = id;
  }
  const i = nav.links.findIndex((l) => l.href === current);
  return i >= 0 ? i : null;
}

export default function Navbar() {
  const [active, setActive] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pillRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 60);
      setActive(currentLink());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Slide the white pill under the hovered link, or back to the active one; hide it when neither.
  const shown = hover ?? active;
  useLayoutEffect(() => {
    const place = () => {
      const pill = pillRef.current;
      if (!pill) return;
      const el = shown === null ? null : linkRefs.current[shown];
      pill.style.opacity = el ? "1" : "0";
      if (!el) return;
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [shown]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    setScrollLocked(open);
    const menu = menuRef.current;
    if (open && menu) {
      menu.querySelector<HTMLElement>("[data-menu-item] a")?.focus();
      gsap.fromTo(
        menu.querySelectorAll("[data-menu-item]"),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.06, delay: 0.1 },
      );
    } else if (wasOpen.current) {
      menuButtonRef.current?.focus();
    }
    wasOpen.current = open;
    if (!open) return;

    // Escape closes the menu; Tab and Shift+Tab stay inside it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !menu) return;
      const items = Array.from(menu.querySelectorAll<HTMLElement>("a, button"));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /** In-page links scroll smoothly; anything else (a real URL) is left to the browser. */
  const go = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!href.startsWith("#")) return;
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-[1376px] items-center justify-between gap-4 rounded-full transition-all duration-500 ${
          scrolled
            ? "mt-1 bg-ink/80 px-3 py-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:px-4"
            : "mt-3 px-4 py-2 sm:px-8 sm:py-4"
        }`}
      >
        <a href="#top" onClick={(e) => go(e, "#top")} className="font-display text-2xl font-semibold tracking-tight text-white">
          {brand.name}
        </a>

        <nav
          aria-label="Primary"
          className="relative hidden rounded-full border border-white/15 bg-white/10 p-1.5 backdrop-blur-xl md:block"
          onMouseLeave={() => setHover(null)}
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-0 rounded-full bg-white opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <ul className="relative flex">
            {nav.links.map((link, i) => (
              <li key={link.label}>
                <a
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  href={link.href}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  onClick={(e) => go(e, link.href)}
                  aria-current={active === i ? "location" : undefined}
                  className={`relative block rounded-full px-5 py-2 font-display text-[15px] font-medium transition-colors duration-300 ${
                    shown === i ? "text-ink" : "text-white/85 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={nav.cta.href}
            onClick={(e) => go(e, nav.cta.href)}
            className="btn-press rounded-full bg-neon px-6 py-3 font-display text-[15px] font-semibold whitespace-nowrap text-ink"
          >
            {nav.cta.label}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 px-6 pt-6 pb-10 backdrop-blur-2xl md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl font-semibold text-white">{brand.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-12 place-items-center rounded-full bg-white/10 text-white"
            >
              <X size={20} />
            </button>
          </div>
          <ul className="mt-14 flex flex-col gap-2">
            {nav.links.map((link, i) => (
              <li key={link.label} data-menu-item>
                <a
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  aria-current={active === i ? "location" : undefined}
                  className={`group flex items-center justify-between border-b border-white/10 py-4 font-display text-4xl ${
                    active === i ? "font-bold text-neon" : "font-light text-white"
                  }`}
                >
                  {link.label}
                  <ArrowRight size={26} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
          <a
            data-menu-item
            href={nav.cta.href}
            onClick={(e) => go(e, nav.cta.href)}
            className="mt-auto rounded-full bg-neon py-4 text-center font-display text-lg font-semibold text-ink"
          >
            {nav.cta.label}
          </a>
        </div>
      )}
    </header>
  );
}
