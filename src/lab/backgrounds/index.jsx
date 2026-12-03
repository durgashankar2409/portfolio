/* eslint-disable react/prop-types */
// Animated backgrounds to choose from. Each one is a small draw function run by
// <CanvasBg>; colours come from the lab theme (--ink / --accent), so the theme
// switch recolours them. The pointer position is passed in for the reactive ones.
import { useEffect, useRef } from 'react';
import { Reveal } from '../kit';
import './backgrounds.css';

const TAU = Math.PI * 2;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
// stable pseudo-random 0..1 for a grid cell
const hash = (i, j) => { const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return s - Math.floor(s); };

// Runs draw(ctx, w, h, t, colors, mouse) every frame, in CSS pixels.
// `soft` blurs the canvas slightly (CSS), for backgrounds made of glowing shapes.
const CanvasBg = ({ draw, soft }) => {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    const css = getComputedStyle(cv); // live: follows the theme switch
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999 };
    let raf;
    let visible = false;

    const move = (e) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const frame = (now) => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      const colors = {
        bg: css.getPropertyValue('--bg').trim(),
        ink: css.getPropertyValue('--ink').trim(),
        accent: css.getPropertyValue('--accent').trim(),
      };
      draw(ctx, w, h, still ? 3 : now / 1000, colors, mouse);
      ctx.globalAlpha = 1;
      if (!still && visible) raf = requestAnimationFrame(frame);
    };
    // only animate while on screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, [draw]);
  return <canvas ref={ref} className={`bgx-canvas ${soft ? 'bgx-soft' : ''}`} aria-hidden="true" />;
};

/* ── A · Dot wave ────────────────────────────────────────────────────────── */
// The halftone marks from the Bloom Poster, across the whole background: every
// cell is a dot, a dash or a plus depending on a slow wave, and swells near the pointer.
const dotWave = (ctx, w, h, t, c, m) => {
  const cell = 24;
  const bar = 2;
  for (let y = cell / 2; y < h; y += cell) {
    for (let x = cell / 2; x < w; x += cell) {
      const wave = 0.5 + 0.5 * Math.sin(x * 0.011 + t * 0.7) * Math.cos(y * 0.014 - t * 0.5);
      const near = clamp01(1 - Math.hypot(x - m.x, y - m.y) / 220);
      const k = clamp01(wave * 0.8 + near * 0.7);
      const s = cell * (0.12 + 0.55 * k);
      ctx.fillStyle = k > 0.82 ? c.accent : c.ink;
      ctx.globalAlpha = 0.12 + 0.75 * k;
      if (k > 0.62) { // plus
        ctx.fillRect(x - s / 2, y - bar / 2, s, bar);
        ctx.fillRect(x - bar / 2, y - s / 2, bar, s);
      } else if (k > 0.4) { // dash
        ctx.fillRect(x - s / 2, y - bar / 2, s, bar);
      } else { // dot
        ctx.fillRect(x - s / 4, y - s / 4, s / 2, s / 2);
      }
    }
  }
};

/* ── B · Colour tiles ────────────────────────────────────────────────────── */
// A fine mosaic of square tiles. Each one breathes at its own pace, a diagonal
// wave sweeps across, and tiles light up under the pointer.
const tiles = (ctx, w, h, t, c, m) => {
  const cell = 18;
  const gap = 1;
  for (let j = 0; j * cell < h; j++) {
    for (let i = 0; i * cell < w; i++) {
      const r = hash(i, j);
      const own = 0.5 + 0.5 * Math.sin(t * (0.35 + r) + r * TAU);
      const sweep = 0.5 + 0.5 * Math.sin((i + j) * 0.1 - t * 1.1);
      const near = clamp01(1 - Math.hypot((i + 0.5) * cell - m.x, (j + 0.5) * cell - m.y) / 200);
      const k = clamp01(own * sweep + near);
      const hot = r > 0.6 || near > 0.35; // which tiles take the accent colour
      ctx.fillStyle = hot ? c.accent : c.ink;
      ctx.globalAlpha = hot ? 0.08 + 0.85 * k * k : 0.03 + 0.1 * k;
      ctx.fillRect(i * cell + gap, j * cell + gap, cell - gap * 2, cell - gap * 2);
    }
  }
};

/* ── E · Light blinds ────────────────────────────────────────────────────── */
// Everything is built from soft horizontal bars, like light through blinds: a
// dark sphere sliced into bars (lit from above, smearing sideways), bright bars
// coming in from the right edge, faint accent bars on the left where the text
// sits, and an accent glow drifting behind. Bars brighten at the pointer's height.

// shortcut: theme colours are always 6-digit hex; parse other formats if that changes
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };

// one bar, fading out at both ends
const bar = (ctx, x0, x1, y, thick, hex, a) => {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, rgba(hex, 0));
  g.addColorStop(0.2, rgba(hex, a));
  g.addColorStop(0.8, rgba(hex, a));
  g.addColorStop(1, rgba(hex, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x0, y - thick / 2, x1 - x0, thick);
};

const blinds = (ctx, w, h, t, c, m) => {
  // accent glow behind everything
  const gx = w * (0.6 + 0.08 * Math.sin(t * 0.2));
  const gy = h * (0.6 + 0.1 * Math.cos(t * 0.17));
  const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.6);
  glow.addColorStop(0, rgba(c.accent, 0.6));
  glow.addColorStop(1, rgba(c.accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const pitch = 20;
  const R = Math.min(w * 0.2, h * 0.4);
  const cx = w * 0.68;
  const cy = h * 0.5;
  for (let j = 0; j * pitch < h; j++) {
    const y = j * pitch + pitch / 2;
    const near = clamp01(1 - Math.abs(y - m.y) / 150);

    // faint accent bars from the left
    const k2 = 0.5 + 0.5 * Math.sin(j * 0.33 + t * 0.5);
    bar(ctx, -w * 0.1, w * (0.1 + 0.25 * k2), y, pitch * 0.4, c.accent, 0.08 + 0.22 * k2);

    // bright bars from the right edge
    const k = 0.5 + 0.5 * Math.sin(j * 0.42 - t * 0.7);
    const len = w * (0.05 + 0.22 * (0.5 + 0.5 * Math.sin(j * 0.21 + t * 0.3)) * (0.5 + 0.5 * Math.sin(j * 0.9 - t * 0.5)));
    bar(ctx, w - len, w + len * 0.3, y, pitch * 0.45, c.ink, clamp01(0.12 + 0.75 * k * k + near * 0.2));

    // the sphere: one bar per row, as wide as the circle is at that height
    const dy = y - cy;
    if (Math.abs(dy) < R) {
      const half = Math.sqrt(R * R - dy * dy) * (1 + 0.18 * Math.sin(t * 0.6 + j * 0.31));
      const smear = Math.sin(t * 0.9 + j * 0.5) * R * 0.08;
      const x0 = cx - half + smear;
      const x1 = cx + half + smear;
      const lit = 1 - (dy / R + 1) / 2; // 1 at the top … 0 at the bottom
      bar(ctx, x0 - 20, x1 + 20, y, pitch, c.bg, 0.92); // dark body
      bar(ctx, x0, x1, y, pitch * 0.3, c.ink, clamp01(0.05 + 0.6 * lit * lit + near * 0.3)); // light from above
      bar(ctx, x0, x1, y, pitch * 0.3, c.accent, 0.4 * (1 - lit) * (1 - lit)); // accent glow from below
    }
  }
};

// Used behind the text in Hero F and Contact E.
export const LightBlinds = () => <CanvasBg draw={blinds} soft />;

/* ── C · Scan lines/* ── C · Scan lines ──────────────────────────────────────────────────────── */
// Thin horizontal streaks of different lengths drifting sideways at different
// speeds, a few of them in the accent colour.
const scanLines = (ctx, w, h, t, c, m) => {
  const step = 14;
  for (let row = 0; row * step < h; row++) {
    const y = row * step + step / 2;
    const r = hash(row, 1);
    const r2 = hash(row, 7);
    const len = w * (0.08 + 0.55 * r2);
    const span = w + len;
    const x = ((r * span + t * (18 + 90 * r)) % span) - len;
    const near = clamp01(1 - Math.abs(y - m.y) / 120);
    ctx.fillStyle = r2 > 0.8 ? c.accent : c.ink;
    ctx.globalAlpha = clamp01(0.08 + 0.5 * r * (0.6 + 0.4 * Math.sin(t * 1.3 + r * TAU)) + near * 0.5);
    ctx.fillRect(x, y - 1 - near * 2, len, 2 + near * 4);
  }
};

/* ── D · Dot sphere ──────────────────────────────────────────────────────── */
// A slowly turning globe made of dots, sitting to the right of the text.
// Moving the pointer left/right nudges the rotation.
const SPHERE = Array.from({ length: 1100 }, (_, n) => {
  const y = 1 - (2 * (n + 0.5)) / 1100; // even spread: Fibonacci lattice
  const ring = Math.sqrt(1 - y * y);
  const a = n * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * ring, y, Math.sin(a) * ring];
});

const dotSphere = (ctx, w, h, t, c, m) => {
  const R = Math.min(w * 0.36, h * 0.46);
  const cx = w * 0.7;
  const cy = h * 0.52;
  const spin = t * 0.22 + (m.x > 0 ? (m.x / w - 0.5) * 1.2 : 0);
  const tilt = 0.42;
  SPHERE.forEach(([x, y, z], n) => {
    const x1 = x * Math.cos(spin) + z * Math.sin(spin);
    const z1 = z * Math.cos(spin) - x * Math.sin(spin);
    const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = z1 * Math.cos(tilt) + y * Math.sin(tilt); // -1 back … 1 front
    const depth = (z2 + 1) / 2;
    const p = 1 + 0.28 * z2; // light perspective
    ctx.fillStyle = n % 11 === 0 ? c.accent : c.ink;
    ctx.globalAlpha = 0.1 + 0.85 * depth * depth;
    const s = 1 + 2.2 * depth;
    ctx.fillRect(cx + x1 * R * p - s / 2, cy + y1 * R * p - s / 2, s, s);
  });
};

/* ── stage ───────────────────────────────────────────────────────────────── */

const stage = (draw, title, line, soft) => function BackgroundStage() {
  return (
    <section className="lx lx-dark lx-full bgx">
      <CanvasBg draw={draw} soft={soft} />
      <div className="lx-wrap">
        <span className="lx-label lx-mono">Background sample</span>
        <Reveal as="h2">{title}</Reveal>
        <p>{line}</p>
      </div>
    </section>
  );
};

export default {
  label: 'Backgrounds',
  variants: [
    { name: 'Dot Wave', note: 'Dots, dashes and plus signs rolling in slow waves — move your mouse over it', Component: stage(dotWave, 'Dot *wave.', 'The halftone marks from the Bloom Poster, across the whole background.') },
    { name: 'Colour Tiles', note: 'A fine mosaic of tiles that breathe and change colour — move your mouse over it', Component: stage(tiles, 'Colour *tiles.', 'Small tiles fading in and out of the accent colour, with a wave sweeping through.') },
    { name: 'Scan Lines', note: 'Thin streaks of light drifting sideways at different speeds', Component: stage(scanLines, 'Scan *lines.', 'Horizontal streaks of different lengths, a few in the accent colour.') },
    { name: 'Dot Sphere', note: 'A slowly turning globe of dots — move your mouse left and right', Component: stage(dotSphere, 'Dot *sphere.', 'A globe made of dots that turns slowly beside the text.') },
    { name: 'Light Blinds', note: 'Soft bars of light and a sphere sliced into bars, like your reference image — move your mouse up and down', Component: stage(blinds, 'Light *blinds.', 'Everything is drawn from soft horizontal bars of light.', true) },
  ],
};
