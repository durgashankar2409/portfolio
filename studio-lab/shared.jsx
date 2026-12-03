import React, { useEffect, useRef, useState } from "react";
/* shared lab pieces: the flat colour panel, text + motion helpers */

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const touch = () => window.matchMedia("(hover: none), (pointer: coarse)").matches;

/* ── shared pieces ──────────────────────────────────────── */
/* the full page's intro drives the hero's own canvas through this */
export const introBus = { active: false, apis: new Set() };

/* ── blue fire ──────────────────────────────────────────
   A tiny canvas (96×54, stretched soft by CSS) of layered noise that rises like
   flame. Colour ramps per look, cold → hot. Runs only while on screen. */
const RAMPS = {
  dark:   [[10, 13, 31], [16, 28, 104], [43, 75, 255], [52, 150, 255], [140, 210, 255]], // hot tips kept below white so text on top still reads
  bright: [[30, 44, 196], [43, 75, 255], [58, 122, 255], [84, 176, 255]], // stays mid-tone so white text reads
  light:  [[250, 248, 243], [226, 232, 255], [150, 176, 255], [43, 75, 255]],
};
RAMPS.hero = RAMPS.dark; RAMPS.mist = RAMPS.light;
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => (noise(x, y) * 0.5 + noise(x * 2, y * 2) * 0.25 + noise(x * 4, y * 4) * 0.125) / 0.875;
const W = 96, H = 54;
function paintFire(ctx, img, ramp, t) {
  const d = img.data, last = ramp.length - 1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const nx = (x / W) * 3, ny = (y / H) * 2.2;
    const w = fbm(nx + t * 0.05, ny + t * 0.3);                       // slow swirl that bends the flames
    let v = fbm(nx + (w - 0.5) * 1.6, ny * 1.3 + t * 0.55 + w);       // + t on y = the pattern climbs
    v *= 0.4 + 0.9 * (y / H);                                          // hotter towards the bottom
    v = Math.min(Math.max((v - 0.18) / 0.7, 0), 1); v = v * v * (3 - 2 * v);
    const f = v * last, k = Math.min(Math.floor(f), last - 1), m = f - k, A = ramp[k], B = ramp[k + 1], o = (y * W + x) * 4;
    d[o] = A[0] + (B[0] - A[0]) * m; d[o + 1] = A[1] + (B[1] - A[1]) * m; d[o + 2] = A[2] + (B[2] - A[2]) * m; d[o + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}
export function Grain({ look = "dark", className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    if (!ctx) return; // the CSS gradient behind stays as the fallback
    const img = ctx.createImageData(W, H), ramp = RAMPS[look] || RAMPS.dark, seed = Math.random() * 50;
    paintFire(ctx, img, ramp, seed);
    if (reduced()) return;
    let raf, on = false, prev = 0;
    const loop = now => {
      if (now - prev > 33) { prev = now; paintFire(ctx, img, ramp, seed + now / 1000); } // ~30fps is plenty at this size
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      if (on) raf = requestAnimationFrame(loop); else cancelAnimationFrame(raf);
    });
    io.observe(cv);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [look]);
  return <canvas className={`grain-cv grain-${look} ${className}`} width={W} height={H} ref={ref} aria-hidden="true" />;
}

/* letters rise out of a mask, one after another */
export function Chars({ text, start = 0 }) {
  return (
    <span className="chars" aria-label={text}>
      {[...text].map((c, i) => (
        <span className="ch" aria-hidden="true" key={i} style={{ "--i": start + i }}>{c === " " ? " " : c}</span>
      ))}
    </span>
  );
}

export function useMagnet(strength = 0.14) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || touch() || reduced()) return;
    el.style.transition = "transform 0.3s cubic-bezier(0.22,1,0.36,1)";
    const move = e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength * 1.2}px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, [strength]);
  return ref;
}

/* a strip that drifts on its own and surges with scroll speed */
export function useMarquee(dir = 1, base = 0.045) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let x = 0, raf, lastY = window.scrollY, lastT = performance.now(), vel = 0;
    const loop = t => {
      const dt = Math.min(t - lastT, 50); lastT = t;
      const y = window.scrollY;
      vel += ((y - lastY) / Math.max(dt, 1) - vel) * 0.12;
      lastY = y;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        x = (x + (base + Math.min(Math.abs(vel) * 0.9, 2.2)) * dt) % half;
        el.style.transform = `translate3d(${dir > 0 ? -x : x - half}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dir, base]);
  return ref;
}

/* words ink in one by one as the block scrolls through the viewport */
export function useScrub() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll(".w")];
    if (reduced()) { words.forEach(w => (w.style.opacity = 1)); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.88 - r.top) / (vh * 0.48 + r.height * 0.55), 0), 1);
      if (Math.abs(p - last) > 0.002) {
        last = p;
        const n = words.length;
        words.forEach((w, i) => {
          const k = Math.min(Math.max(p * (n + 2) - i, 0), 1);
          w.style.opacity = 0.13 + 0.87 * k;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return ref;
}

export function useISTClock() {
  const [time, setTime] = useState("00:00:00");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}
