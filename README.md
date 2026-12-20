# Synapse — AI landing page

One-page AI company landing page built with Vite, React, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger and Lenis smooth scrolling.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Change the brand name
Edit `brand.name` (plus email and phone) at the top of `src/content.ts`. The browser tab title is in `index.html`.

## Change the text
Every heading, label, stat, tool card, testimonial and footer link lives in `src/content.ts`. Edit it there; the components only read from that file.

## Links and forms to set up
All in `src/content.ts`:
- **`nav.cta`**: the green button in the navbar. It says "Get access" and scrolls to the early-access form. When you have an app, set `href` to your sign-in URL and `label` to "Sign in".
- **`cta.formAction`**: where the early-access email form posts (for example a Formspree endpoint). Left empty, submitting opens the visitor's email app with a request addressed to `brand.email`.
- **`footer.columns`**: each link has an `href`. Links with an empty `href` (Terms, Privacy, Docs, What is AI) are hidden until you add a page for them.
- **Hero search**: filters the Featured AI Tools grid by each tool's `type`, `price` and `industries`. Budget ranges are in `budgets`.

## Change the colours
The colours are CSS variables at the top of `src/index.css`:

| Variable | Used for | Default |
| --- | --- | --- |
| `--neon` | Buttons, green cards, stars, icons, testimonial panel | `#1FFF2A` |
| `--ink` | Search bar, tag labels, text | `#0B0B0B` |
| `--paper` | Page background | `#F4F4F4` |
| `--foot` | Footer | `#161616` |
| `--thin` | Light grey heading words | `#B4B4B4` |

Tailwind classes such as `bg-neon` and `text-ink` follow these variables automatically.

## Change the images
Drop files into `public/images/` with these names:

| File | Where it shows |
| --- | --- |
| `hero.jpg` | Hero background |
| `about.jpg` | Tall image in the "Helping you build smarter" section |
| `tool-1.jpg` … `tool-6.jpg` | Featured AI tool cards, in order |
| `person-1.png` … `person-3.png` | Testimonial cut-out photos (transparent PNGs work best) |

Until a file exists, the page draws a placeholder: an abstract neural-network scene on a `<canvas>` (drawn once, not animated) for scenes, and the person's initials for testimonials. A file you add replaces its placeholder with no code change. To use other file names, change the paths in `src/content.ts`.

## Motion
- Smooth scrolling: `src/hooks/useLenis.ts` (duration 1.2, ease-out-expo), on screens 768px and wider only. Narrower screens use the browser's own scrolling. It switches on and off as the window crosses that width.
- Background placeholders redraw only once a resize has stopped (150ms), so dragging the window size stays smooth.
- The hero background and the About image card are animated (`<AIVisual animated />` in `Hero.tsx` and `About.tsx`): drifting nodes, links that fade with distance, and pulsing green nodes with signals along their links. The hero also has a radar ring. It pauses off screen and in hidden tabs, runs at 30fps on narrow screens, and stays still with reduced motion. Remove `animated` to make one still again. A real `hero.jpg` or `about.jpg` replaces it.
- Each section sets up its own ScrollTrigger animations inside `gsap.context` and reverts them on unmount.
- Users with "reduce motion" turned on get no smooth scrolling, scrub or parallax: every element shows its final state and counters show their final numbers.
- The footer uses a curtain reveal: it sits fixed behind the page and the page leaves room for it at the bottom. When the footer is taller than the screen (most phones) it falls back to a normal footer.

## Structure
```
src/
  components/  Navbar, Hero, SearchBar, About, Stats, FeaturedGrid, ToolCard,
               Testimonials, TestimonialCard, JoinCTA, Footer, Visuals (placeholders)
  lib/filters.ts  hero search → tools grid filtering
  hooks/       useLenis.ts, useCountUp.ts
  lib/gsap.ts  GSAP + ScrollTrigger registration and motion defaults
  content.ts   all copy
  index.css    Tailwind, colour variables, notch / tag / noise styles
```
