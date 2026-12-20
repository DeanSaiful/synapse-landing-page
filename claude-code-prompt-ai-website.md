# Prompt for Claude Code — AI landing page (layout cloned from a premium real-estate scroll site)

Copy everything below the line into Claude Code.

---

Build a one-page, premium **AI company landing page** with smooth scroll animations. The layout, sections, navigation bar and motion must closely match the reference design described below (originally a real-estate site). Only the **topic and content** change to AI; keep the structure, proportions, colours and animation behaviour.

## Tech stack
- Vite + React + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger for scroll animations
- Lenis for smooth (inertia) scrolling, synced with ScrollTrigger
- lucide-react for icons
- Google Fonts: **Saira** (headings, big display text, nav) and **Poppins** (small body text, cards, footer). Pick the nearest match if needed: a clean, slightly squared humanist sans for headings.
- Fully responsive (desktop first, then tablet and mobile). Respect `prefers-reduced-motion` (turn off scrub and parallax and show the final state).

## Brand / design tokens
- Brand name (placeholder, easy to change in one config file): **"Synapse"**
- Neon green accent: `#1FFF2A` (buttons, highlight cards, stars, icons, testimonial panel)
- Black: `#0B0B0B` (search bar, label tags, footer `#161616`)
- Page background: very light grey `#F4F4F4`, with the whole site sitting inside a large **rounded container** (radius ~28px) that has a soft green glow/shadow under it
- Headline style used everywhere: **two-tone headings**, mixing a light/thin grey word with a bold black word (e.g. "Helping you **build smarter**" / "that elevates your work" in light grey). Big display headings use thin grey on the first line and extra-bold black on the second line.
- Radius: cards 20–28px, pills fully rounded
- Put all copy in a `src/content.ts` file so I can edit text easily

## Images
Don't hot-link copyrighted images. Use placeholders I can swap: put them in `public/images/` with clear names (`hero.jpg`, `about.jpg`, `tool-1.jpg` … `tool-6.jpg`, `person-1.png` … `person-3.png`). Until I add real ones, render attractive fallbacks: dark AI-style abstract visuals made with CSS/SVG (glowing neural-network nodes, gradient meshes, grid lines in dark navy/teal with neon-green highlights). Person photos fall back to a simple silhouette avatar.

## Sections (in order, top to bottom)

### 1. Hero (full-width image, inside the rounded container)
- Full-bleed dark background visual (AI/futuristic scene, dusk-blue tones) filling a rounded card.
- **Navbar overlaid on the hero**, three parts:
  - Left: logo text "Synapse" (white, semi-bold).
  - Center: a **glassmorphism pill** (translucent dark, blurred backdrop, thin light border) holding links: `Products` `Models` `Solutions` `Pricing` `Contact`. The active link is a **white pill with dark text**; hovering another link slides that white pill to it (animated active indicator).
  - Right: neon-green pill button **"Sign in"** with black text.
  - On scroll the navbar becomes sticky/fixed with stronger blur; on mobile the center pill turns into a hamburger that opens a full-screen menu.
- Centered headline, large, white: "**AI Made** Simple" on line 1 and "& Powerful" on line 2. The first words are bold and the rest regular/light weight (same two-weight style as the reference).
- **Search/filter bar notched into the bottom of the hero**: a black rounded bar centered at the bottom edge, set into a **cut-out notch** in the hero image (the hero's bottom edge steps down around the bar with matching inverted rounded corners, so the bar looks set into the image). It contains three labelled dropdowns: **"Looking for"** (Chatbot, Image Gen, Automation, Analytics), **"Budget"**, **"Industry"**, each a dark-grey rounded select with "Enter type" placeholder and chevron, plus a round **neon-green search button** with a black magnifier icon at the right.
- **Hero animation:** on load the headline fades up word by word (stagger). On scroll, the hero image slowly scales/zooms (parallax) and the headline moves up faster than the image. The search bar stays pinned to the hero's bottom.

### 2. About / Value section ("Helping you…")
- Centered two-tone heading: "Helping you **build smarter**" (black, bold part) / "with AI that elevates your work" (light grey, thin).
- 3-column layout around a **central tall image card** (rounded ~28px, AI visual):
  - Top-left: small outlined white card with a big neon-green number **"26+"** (small superscript plus) and "Models / Deployed" below.
  - Bottom-left: title "**Personalized AI Solutions**" + small grey paragraph "We listen to your needs and build models that truly fit your business."
  - Top-right: title "**Expert Guidance at Every Step**" + grey paragraph "From your first prompt to full deployment, we're here to make it simple."
  - Overlapping the bottom-right corner of the center image: a **neon-green card** with text "AI, Made is / **Remarkably Simple.**" (last two words bold) and a small white circle with a black ↗ arrow at the bottom right.
- **Scroll animation (important, this is the key effect in the reference):** as this section scrolls into view, the center image starts **wider and larger** and **scales down to its final size** (scrubbed with scroll), while the side text blocks and the 26+ card slide **inward from the left and right** and fade in. The green card pops in with a slight scale/overshoot after the image settles. The 26+ counter counts up from 0.

### 3. Stats row
- Four stats in one row, each made of: a **very large light-grey number** (`8k`, `14k`, `16k`, `26k`) with a small neon-green "+" at its top right, plus a **black tag label** that overlaps the right part of the number. The tag has a **notched/arrow-shaped left edge** (like a price tag pointing left) and white two-line text:
  - 8k+ "Satisfied / Clients"
  - 14k+ "Models / Deployed"
  - 16k+ "Countries / & Cities"
  - 26k+ "Positive / Reviews"
- **Animation:** numbers count up when they enter the viewport; the black tags slide in from the right with stagger.

### 4. Featured grid ("Discover Featured AI Tools")
- Header row: left two-tone heading, "Discover" (thin grey) above "**Featured AI Tools**" (bold black); right side, a small grey paragraph: "Each tool offers unique features, exceptional accuracy and fast performance, built for real-world results."
- **3×2 grid of cards** (white, slightly rounded, soft shadow). Each card:
  - Image on top (AI product visual)
  - Row: left "**Tool name**" (e.g. "Nova Chat") + grey subtitle ("Conversational AI Assistant"), thin vertical divider, right price "**$49/mo**"
  - Bottom row of 4 tiny specs with black bullet dots: "128k ctx", "50ms", "40 langs", "API"
- Hover: card lifts slightly, image zooms in, a neon-green ↗ circle appears.
- **Animation:** cards fade up and slide in with stagger (row by row) as you scroll. The heading slides in from the left, the paragraph from the right.

### 5. Testimonials ("What Builders Are Saying")
- A large **neon-green rounded panel** (radius ~28px), full container width.
- Inside, at the top: heading "What **Builders** Are **Saying**" (mixed weights, black) on the left, small black paragraph on the right.
- 3 **black cards** with a subtle dark crumpled-paper/noise texture (CSS noise or SVG filter):
  - Big neon-green quotation mark ❞ at the top left; small grey "5.0 (200 reviews)" at the top right
  - Bold first line + white quote paragraph ("I launched my AI chatbot in less than a week…")
  - Bottom left: name (bold white), role ("Startup Founder"), then neon-green stars (some grey for partial ratings)
  - Bottom right: a cut-out person photo standing in the card corner, overflowing slightly
  - Names: Daniel S, Marcus H, Jay Sha (or any)
- **Animation:** the whole green panel **slides up from below like a sheet** as you reach it (translateY + slight scale from 0.95), then the three cards rise in with stagger and the photos fade up a moment later. On mobile, make it a horizontal swipe carousel.

### 6. CTA, "JOIN OUR COMMUNITY"
- Huge display text across the width:
  - Line 1: "**JOIN OUR**" in **thin, light grey**, uppercase
  - Line 2: "**COMMUNITY**" in **extra-bold black**, uppercase, even larger, spanning almost the full container width
- To the right of "JOIN OUR", on the same line: a **neon-green rounded pill box** with small black text ("Get early access to new models, tutorials and an active community of AI builders.") and a **black square button with a white ↗ arrow** on its right end.
- **Animation:** the letters of both lines slide up from a mask (each line in an overflow-hidden wrapper, stagger per letter/word). The green pill slides in from the right. The text is slightly scrubbed with scroll (it moves up a bit as you scroll).

### 7. Footer (reveal effect)
- Dark `#161616` footer with rounded top corners, 4 columns:
  - **Quick Links**: Home, About Us, Our Team, Contact Us
  - **Products**: How we work, Pricing, Terms & Agreement, Privacy Policy
  - **Resources**: What is AI, Docs, Support
  - **Contact us**: two rows, each a **neon-green circle icon** (mail / phone, black line icons) + grey label ("Email", "Phone") + white value
- Thin divider, then centered "Copyright © Synapse. All rights reserved."
- **Animation:** a "curtain reveal": the footer sits fixed/sticky behind the content, and the CTA section scrolls up to uncover it (the main content has a bottom margin equal to the footer height). Columns fade up with stagger.

## Global motion rules
- Lenis smooth scroll (duration ~1.2, easeOutExpo-like).
- Every section uses ScrollTrigger; use `scrub: true` for scale/parallax effects and `toggleActions` for reveal-once effects.
- Default reveal: `y: 60 → 0`, `opacity: 0 → 1`, `duration: 0.9`, `ease: "power3.out"`, `stagger: 0.12`.
- Buttons: hover scale 1.03, arrow icons rotate/shift slightly to the top-right.
- Keep everything at 60fps: animate only `transform` and `opacity`, and use `will-change` sparingly.
- Clean up GSAP contexts in React (`gsap.context` + revert on unmount).

## Project structure
```
src/
  components/ Navbar, Hero, SearchBar, About, Stats, FeaturedGrid, ToolCard,
              Testimonials, TestimonialCard, JoinCTA, Footer
  hooks/useLenis.ts, useCountUp.ts
  content.ts   (all text, stats, tools, testimonials)
  index.css    (Tailwind + CSS variables for colours)
```

## Deliverables
1. Working project. `npm install && npm run dev` should run with no errors.
2. A short README: how to change brand name, colours, text (`content.ts`) and images (`public/images/`).
3. After building, run the dev server, check each section at desktop (1440px) and mobile (390px) widths, and fix any layout overflow or animation jank before finishing.
