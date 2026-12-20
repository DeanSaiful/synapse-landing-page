import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { brand, cta } from "../content";
import { gsap, MOTION_OK } from "../lib/gsap";

const letters = (text: string) =>
  text.split("").map((ch, i) => (
    <span key={i} data-letter className="inline-block will-change-transform">
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));

export default function JoinCTA() {
  const root = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const bigRef = useRef<HTMLSpanElement>(null);
  const [sent, setSent] = useState(false);

  // Size "COMMUNITY" to span the container width, with a little room at the edges.
  useLayoutEffect(() => {
    const fit = () => {
      const box = boxRef.current;
      const big = bigRef.current;
      if (!box || !big) return;
      big.style.fontSize = "100px";
      const ratio = box.clientWidth / big.scrollWidth;
      big.style.fontSize = `${Math.floor(100 * ratio * 0.97)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (boxRef.current) ro.observe(boxRef.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top 78%" };
        gsap.from("[data-line='1'] [data-letter]", { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.035, scrollTrigger: st });
        gsap.from("[data-line='2'] [data-letter]", { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.04, delay: 0.2, scrollTrigger: st });
        gsap.from("[data-pill]", { x: 160, opacity: 0, duration: 1, ease: "power3.out", delay: 0.3, scrollTrigger: st });
        gsap.fromTo(
          "[data-cta-text]",
          { y: 60 },
          { y: -40, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="cta" aria-label={`${cta.line1} ${cta.line2}`} className="overflow-x-clip px-4 pt-4 pb-10 sm:px-6 md:pb-16">
      {/* Below xl the row dissolves (display: contents) so the email card can move under "COMMUNITY"
          and the heading reads as one piece. */}
      <div ref={boxRef} data-cta-text className="relative flex flex-col">
        <div className="contents xl:flex xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          <h2 className="font-display uppercase leading-[0.9] tracking-[-0.02em]" aria-label={`${cta.line1} ${cta.line2}`}>
            <span data-line="1" aria-hidden="true" className="block overflow-hidden pt-[0.05em] text-[clamp(3rem,10vw,9.5rem)] font-extralight whitespace-nowrap text-thin">
              {letters(cta.line1)}
            </span>
          </h2>

          <form
            id="join"
            data-pill
            action={cta.formAction || undefined}
            method="post"
            onSubmit={(e) => {
              if (cta.formAction) return; // real endpoint: let the browser post it
              e.preventDefault();
              const email = new FormData(e.currentTarget).get("email");
              const subject = encodeURIComponent("Early access request");
              const body = encodeURIComponent(`Please add ${email} to the ${brand.name} community.`);
              window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
              setSent(true);
            }}
            className="order-last mt-8 w-full max-w-[500px] scroll-mt-32 rounded-[28px] bg-neon py-3 pr-3 pl-6 xl:order-none xl:mt-0 xl:mr-1"
          >
            <div className="flex items-center gap-4">
              <div className="min-w-0 flex-1">
                <label htmlFor="join-email" className="block font-body text-[12.5px] leading-snug text-ink">
                  {cta.pill}
                </label>
                <input
                  id="join-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={cta.emailPlaceholder}
                  className="mt-2 w-full border-b border-ink/30 bg-transparent pb-1 font-body text-sm text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                />
              </div>
              <button
                type="submit"
                aria-label={cta.buttonLabel}
                className="btn-press arrow-hover grid size-14 shrink-0 place-items-center rounded-[16px] bg-ink text-white"
              >
                <ArrowUpRight size={22} />
              </button>
            </div>
            <p aria-live="polite" className="font-body text-xs text-ink/70 empty:hidden">
              {sent ? "Your email app should open with the request ready to send." : ""}
            </p>
          </form>
        </div>

        <span
          ref={bigRef}
          data-line="2"
          aria-hidden="true"
          className="block w-fit overflow-hidden pb-[0.04em] font-display text-[100px] leading-[0.86] font-black tracking-[-0.03em] whitespace-nowrap text-ink uppercase"
        >
          {letters(cta.line2)}
        </span>
      </div>
    </section>
  );
}
