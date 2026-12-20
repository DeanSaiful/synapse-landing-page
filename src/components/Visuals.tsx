import { useEffect, useRef, useState, type ReactNode } from "react";

/** Small seeded PRNG so each placeholder is different but stable between renders. */
function rng(seed: number) {
  let a = seed * 9301 + 49297;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const palettes = [
  ["#061226", "#0b2a3f", "#0f4c5c"],
  ["#07101f", "#132046", "#1d3b6b"],
  ["#050d14", "#0a2a2a", "#0e4a43"],
  ["#0a0a1a", "#1a1640", "#283a6e"],
  ["#04121a", "#0b3140", "#11576a"],
  ["#0b0b16", "#16213e", "#0f5257"],
  ["#060d1c", "#112a4a", "#174d6b"],
];

type Variant = "default" | "hero";

/** The scene is drawn in a fixed design space and scaled to cover the canvas. */
const W = 1200;
const designHeight = (v: Variant) => (v === "hero" ? 800 : 900);

function coverTransform(ctx: CanvasRenderingContext2D, w: number, h: number, H: number) {
  const s = Math.max(w / W, h / H);
  ctx.translate((w - W * s) / 2, (h - H * s) / 2);
  ctx.scale(s, s);
}

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rgb: string, a: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(0.45, `rgba(${rgb},${a * 0.25})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Everything that never moves: gradient, grid, colour blobs, and for the hero the horizon and floor. */
function paintBackdrop(ctx: CanvasRenderingContext2D, seed: number, variant: Variant) {
  const H = designHeight(variant);
  const bg = variant === "hero" ? ctx.createLinearGradient(0, 0, 0, H) : ctx.createLinearGradient(0, 0, W, H);
  if (variant === "hero") {
    for (const [o, c] of [[0, "#050b1c"], [0.45, "#13234a"], [0.7, "#2b3f78"], [0.82, "#3d4b82"], [0.92, "#1a2950"], [1, "#060b18"]] as const) {
      bg.addColorStop(o, c);
    }
  } else {
    const [c0, c1, c2] = palettes[seed % palettes.length];
    bg.addColorStop(0, c0);
    bg.addColorStop(0.55, c1);
    bg.addColorStop(1, c2);
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.lineWidth = 1;
  if (variant !== "hero") {
    ctx.strokeStyle = "rgba(159,216,255,0.07)";
    ctx.beginPath();
    for (let x = 60; x < W; x += 60) ctx.moveTo(x, 0), ctx.lineTo(x, H);
    for (let y = 60; y < H; y += 60) ctx.moveTo(0, y), ctx.lineTo(W, y);
    ctx.stroke();
  }

  glow(ctx, W * (0.2 + (seed % 3) * 0.25), H * 0.3, 340, "63,214,255", 0.4);
  glow(ctx, W * (0.75 - (seed % 2) * 0.35), H * 0.72, 300, "31,255,42", 0.32);

  if (variant === "hero") {
    ctx.save();
    ctx.translate(W / 2, H * 0.8);
    ctx.scale(1, 0.12);
    glow(ctx, 0, 0, W * 0.6, "143,163,255", 0.35);
    ctx.restore();
    glow(ctx, W / 2, H * 0.62, 120, "31,255,42", 0.5);
    ctx.strokeStyle = "rgba(31,255,42,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.62, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(159,216,255,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.62, 230, 0, Math.PI * 2);
    for (let i = -10; i <= 10; i++) ctx.moveTo(W / 2 + i * 40, H * 0.8), ctx.lineTo(W / 2 + i * 260, H);
    for (const t of [0, 0.12, 0.28, 0.5, 0.78]) ctx.moveTo(0, H * (0.8 + t * 0.2)), ctx.lineTo(W, H * (0.8 + t * 0.2));
    ctx.stroke();
  }
}

type Node = { x: number; y: number; size: number; hot: boolean; phase: number; ampX: number; ampY: number; speed: number };

function makeNodes(seed: number, variant: Variant, animated: boolean): Node[] {
  const r = rng(seed);
  const H = designHeight(variant);
  // An animated card (the tall About image) only shows the middle of the scene, so its nodes go there.
  const card = variant !== "hero" && animated;
  const count = variant === "hero" ? 46 : card ? 34 : 26;
  return Array.from({ length: count }, () => ({
    x: card ? W * 0.27 + r() * W * 0.46 : r() * W,
    y: variant === "hero" ? 60 + r() * H * 0.55 : r() * H,
    size: 1.5 + r() * 3.5,
    hot: r() > 0.82,
    phase: r() * Math.PI * 2,
    ampX: 18 + r() * 34,
    ampY: 12 + r() * 24,
    speed: 0.12 + r() * 0.18,
  }));
}

/** Still network: each node linked to its two nearest neighbours. */
function paintStaticNetwork(ctx: CanvasRenderingContext2D, nodes: Node[]) {
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ b, j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter((o) => o.j > i && o.d < 330)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach(({ b }) => {
        ctx.strokeStyle = a.hot || b.hot ? "rgba(31,255,42,0.45)" : "rgba(159,216,255,0.16)";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });
  });
  for (const n of nodes) {
    if (n.hot) glow(ctx, n.x, n.y, n.size * 7, "31,255,42", 0.55);
    ctx.fillStyle = n.hot ? "#1fff2a" : "rgba(207,233,255,0.7)";
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** How close two moving nodes must be to link. The cards have fewer nodes, so they link further apart. */
const linkDistance = (v: Variant) => (v === "hero" ? 190 : 230);

/** Moving network at time `t` (seconds): drifting nodes, links that fade with distance, pulses and signals. */
function paintLiveNetwork(ctx: CanvasRenderingContext2D, nodes: Node[], t: number, variant: Variant) {
  const H = designHeight(variant);
  const LINK_DISTANCE = linkDistance(variant);
  const pts = nodes.map((n) => ({
    n,
    x: n.x + Math.sin(t * n.speed + n.phase) * n.ampX,
    y: n.y + Math.cos(t * n.speed * 0.8 + n.phase) * n.ampY,
  }));

  // Hero only: a radar ring expanding from the horizon's centre every 5 seconds.
  if (variant === "hero") {
    const cycle = (t / 5) % 1;
    ctx.strokeStyle = `rgba(31,255,42,${0.4 * (1 - cycle)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.62, 150 + cycle * 320, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Links fade in and out as nodes drift closer or apart.
  ctx.lineWidth = 1;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > LINK_DISTANCE) continue;
      const k = 1 - d / LINK_DISTANCE;
      const hot = a.n.hot || b.n.hot;
      ctx.strokeStyle = hot ? `rgba(31,255,42,${0.5 * k})` : `rgba(159,216,255,${0.22 * k})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // A signal travels along links that touch a green node.
      if (hot && k > 0.35) {
        const p = (t * 0.45 + a.n.phase + b.n.phase) % 1;
        ctx.fillStyle = `rgba(190,255,190,${0.9 * k})`;
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  for (const { n, x, y } of pts) {
    if (n.hot) glow(ctx, x, y, n.size * 7, "31,255,42", 0.35 + 0.25 * Math.sin(t * 2 + n.phase));
    ctx.fillStyle = n.hot ? "#1fff2a" : "rgba(207,233,255,0.7)";
    ctx.beginPath();
    ctx.arc(x, y, n.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const RESIZE_SETTLE_MS = 150;

/**
 * Dark abstract AI placeholder (gradient, grid, neural network) on a single canvas.
 * Still by default. With `animated`, the network moves: the still parts are drawn once into a cache,
 * and only the network is redrawn each frame. The animation pauses while off screen or in a hidden tab,
 * runs at 30fps on narrow screens, and stays still for people who prefer reduced motion.
 */
export function AIVisual({
  seed = 1,
  variant = "default",
  animated = false,
  className = "",
}: {
  seed?: number;
  variant?: Variant;
  animated?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const H = designHeight(variant);
    const nodes = makeNodes(seed, variant, animated);
    const live = animated && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const backdrop = document.createElement("canvas");
    let size = { w: 0, h: 0, dpr: 1 };
    let last = "";

    const frame = (t: number) => {
      const { w, h, dpr } = size;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(backdrop, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.save();
      coverTransform(ctx, w, h, H);
      if (live) paintLiveNetwork(ctx, nodes, t, variant);
      else paintStaticNetwork(ctx, nodes);
      ctx.restore();
    };

    // (Re)build the cached backdrop at the canvas's current size, then draw one frame.
    const layout = () => {
      // clientWidth/Height ignore CSS transforms, so scroll-driven scaling doesn't trigger this.
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      // Moving canvases redraw every frame, so they use fewer pixels on high-density screens.
      const dpr = Math.min(window.devicePixelRatio || 1, live ? 1.5 : 2);
      const key = `${w}x${h}@${dpr}`;
      if (!w || !h || key === last) return;
      last = key;
      size = { w, h, dpr };
      for (const c of [canvas, backdrop]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const b = backdrop.getContext("2d")!;
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      coverTransform(b, w, h, H);
      paintBackdrop(b, seed, variant);
      frame(performance.now() / 1000);
    };

    layout();

    // While a window is being resized the old picture just stretches; it is redrawn once the size settles.
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      if (!last) layout();
      else timer = window.setTimeout(layout, RESIZE_SETTLE_MS);
    });
    ro.observe(canvas);

    // Animation loop: only while visible on screen and the tab is in front.
    let raf = 0;
    let onScreen = false;
    let prev = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const minGap = window.innerWidth < 768 ? 1000 / 30 - 2 : 0; // 30fps on phones
      if (now - prev < minGap) return;
      prev = now;
      if (last) frame(now / 1000);
    };
    const update = () => {
      const run = live && onScreen && !document.hidden;
      if (run && !raf) raf = requestAnimationFrame(loop);
      if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    if (live) {
      io.observe(canvas);
      document.addEventListener("visibilitychange", update);
    }

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [seed, variant, animated]);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}

/**
 * Shows `src` once it has loaded; until then (or if the file is missing) renders `fallback`.
 * Drop real files into public/images/ and they replace the placeholders automatically.
 */
export function SmartImage({
  src,
  alt,
  fallback,
  className = "",
}: {
  src: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
}) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let live = true;
    const img = new Image();
    img.onload = () => live && img.naturalWidth > 0 && setOk(true);
    img.src = src;
    return () => {
      live = false;
    };
  }, [src]);

  if (!ok) return <>{fallback}</>;
  return <img src={src} alt={alt} className={className} loading="lazy" decoding="async" />;
}
