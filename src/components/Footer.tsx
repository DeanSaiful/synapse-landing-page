import { forwardRef, useLayoutEffect, useRef } from "react";
import { Mail, Phone } from "lucide-react";
import { brand, footer } from "../content";
import { gsap, MOTION_OK } from "../lib/gsap";
import { scrollToTarget } from "../hooks/useLenis";

type Props = { fixed: boolean };

const Footer = forwardRef<HTMLElement, Props>(function Footer({ fixed }, ref) {
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-fcol]", {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: fixed
            ? { trigger: "#main", start: "bottom 85%" }
            : { trigger: inner.current, start: "top 85%" },
        });
      });
    }, inner);
    return () => ctx.revert();
  }, [fixed]);

  const contacts = [
    { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
    { icon: Phone, label: "Phone", value: brand.phone, href: `tel:${brand.phone.replace(/[^+\d]/g, "")}` },
  ];

  return (
    <footer
      ref={ref}
      id="footer"
      className={`${fixed ? "fixed bottom-0" : "relative"} inset-x-0 z-0 px-3`}
    >
      <div ref={inner} className="mx-auto max-w-[1400px] rounded-t-[28px] bg-foot px-6 pt-16 pb-8 text-white sm:px-12 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {footer.columns.map((col) => (
            <nav key={col.title} data-fcol aria-label={col.title}>
              <h3 className="font-display text-lg font-semibold">{col.title}</h3>
              <ul className="mt-3">
                {col.links
                  .filter((l) => l.href)
                  .map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        onClick={(e) => {
                          if (!l.href.startsWith("#")) return;
                          e.preventDefault();
                          scrollToTarget(l.href);
                        }}
                        className="inline-flex min-h-11 items-center font-body text-sm text-white/55 transition-colors hover:text-neon"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
          <div data-fcol className="col-span-2 md:col-span-1">
            <h3 className="font-display text-lg font-semibold">{footer.contactTitle}</h3>
            <ul className="mt-5 space-y-4">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} className="group flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-neon text-ink transition-transform group-hover:scale-105">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-body text-xs text-white/50">{label}</span>
                      <span className="block truncate font-body text-sm text-white">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-7 text-center font-body text-xs text-white/45">
          Copyright © {brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
});

export default Footer;
