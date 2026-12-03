/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { useEffect, useRef } from 'react';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import Hero from '../../components/Hero';
import { LightBlinds } from '../backgrounds';
import './hero.css';

/* ── shared bits ─────────────────────────────────────────────────────────── */

const i = (n) => ({ '--i': n }); // stagger index for .hl-up

const Ctas = ({ n = 0 }) => (
  <div className="hero-ctas hl-up" style={i(n)}>
    <a href="#projects" className="hero-cta hero-cta--primary">
      Selected Work <FiArrowDown aria-hidden="true" />
    </a>
    <a href="/Profile.pdf" download="Durga_Shankar_Resume.pdf" className="hero-cta hero-cta--secondary">
      Résumé <FiDownload aria-hidden="true" />
    </a>
  </div>
);

/* ── B · Kinetic marquee ─────────────────────────────────────────────────── */

const Marquee = ({ children, reverse, n }) => (
  <div className="hc-row hl-up" style={i(n)} aria-hidden="true">
    <div className="hc-track" style={reverse ? { animationDirection: 'reverse' } : undefined}>
      <span>{children}</span>
      <span>{children}</span>
    </div>
  </div>
);

const HeroMarquee = () => (
  <section className="hl hl-dark hc">
    <h1 className="sr-only">Durga Shankar — React Native Developer</h1>
    <div className="hc-rows">
      <Marquee n={0}>REACT NATIVE ✦ ANDROID ✦ iOS ✦ </Marquee>
      <Marquee n={1} reverse>
        <b>LIMITLESS <em>CREATION</em> ✦ LIMITLESS <em>CREATION</em> ✦ </b>
      </Marquee>
      <Marquee n={2}>EXPO ✦ TYPESCRIPT ✦ BOTH STORES ✦ </Marquee>
    </div>
    <div className="hl-wrap hc-bottom">
      <p className="hl-up" style={i(4)}>
        I&apos;m <strong>Durga Shankar</strong> — I build React Native apps
        that <em>ship to both stores</em>.
      </p>
      <Ctas n={5} />
    </div>
  </section>
);

/* ── C · Editorial index ─────────────────────────────────────────────────── */

const stats = [
  ['7', 'apps from one codebase'],
  ['35+', 'screens shipped'],
  ['100+', 'reusable components'],
  ['2', 'stores — Play & App Store'],
];

const HeroEditorial = () => (
  <section className="hl he">
    <div className="hl-wrap">
      <div className="he-meta hl-mono hl-up">
        <span>React Native Developer</span>
        <span>Hyderabad, India</span>
        <span><i className="hero-status-dot" aria-hidden="true" /> Open to work</span>
      </div>

      <h1>
        <span className="he-line"><span>Durga</span></span>
        <span className="he-line"><span style={i(1)}>Shankar<em>.</em></span></span>
      </h1>

      <div className="he-row">
        <p className="hl-up" style={i(5)}>
          Mobile apps built end to end — designed, engineered and
          <em> shipped to both stores</em>.
        </p>
        <Ctas n={6} />
      </div>

      <dl className="he-stats">
        {stats.map(([value, label], n) => (
          <div key={label} style={i(n)}>
            <dt>{value}</dt>
            <dd className="hl-mono">{label}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ── D · Curtain reveal ──────────────────────────────────────────────────── */

const HeroCurtain = () => (
  <section className="hl hf">
    <div className="hf-curtain hl-mono" aria-hidden="true"><span>Durga Shankar Guttula</span></div>
    <div className="hl-wrap">
      <div className="he-meta hl-mono hl-up">
        <span>Durga Shankar Guttula</span>
        <span>Full-Stack Developer</span>
        <span><i className="hero-status-dot" aria-hidden="true" /> Open to work</span>
      </div>

      <h1>
        <span className="he-line"><span>Give me an idea.</span></span>
        <span className="he-line"><span style={i(1)}><em>I&apos;ll build it.</em></span></span>
      </h1>

      <div className="hf-rule" />
      <div className="he-row">
        <p className="hl-up" style={i(3)}>
          Websites, Android and iOS apps, desktop apps and the Node.js backends behind
          them — designed, built and shipped with the most advanced AI.
        </p>
        <Ctas n={4} />
      </div>
    </div>
  </section>
);

/* ── E · Bloom poster ────────────────────────────────────────────────────── */

// Halftone flower drawn on a canvas: every grid cell inside the petals becomes
// a dot, a dash or a plus depending on how bright that spot is. It opens from
// the centre on load, then keeps shimmering slowly.
const Bloom = () => {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = 62; // cells per side
    const start = performance.now();
    let raf;

    const draw = (now) => {
      const px = Math.round(cv.clientWidth * Math.min(window.devicePixelRatio, 2));
      if (cv.width !== px) cv.width = cv.height = px;
      const t = still ? 9 : (now - start) / 1000;
      const open = 1 - (1 - Math.min(1, Math.max(0, (t - 0.9) / 2.6))) ** 3; // ease-out bloom
      const cell = px / N;
      const bar = cell * 0.13;
      ctx.clearRect(0, 0, px, px);
      ctx.fillStyle = '#f6efd9';

      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const dx = ((x + 0.5) / N) * 2 - 1;
          const dy = ((y + 0.5) / N) * 2 - 1;
          const r = Math.hypot(dx, dy);
          const a = Math.atan2(dy, dx);
          const rim = (0.34 + 0.62 * Math.abs(Math.cos(2.5 * (a + t * 0.06)))) * open; // five petals
          if (r > rim) continue;
          const depth = 1 - r / rim; // 0 at the rim, 1 at the heart
          const k = depth * 0.65 + (0.5 + 0.5 * Math.sin(r * 15 - t * 1.4 + a * 3)) * 0.35;
          const cx = (x + 0.5) * cell;
          const cy = (y + 0.5) * cell;
          const s = cell * (0.2 + 0.6 * k);
          if (k > 0.62) { // plus
            ctx.fillRect(cx - s / 2, cy - bar / 2, s, bar);
            ctx.fillRect(cx - bar / 2, cy - s / 2, bar, s);
          } else if (k > 0.4) { // dash
            ctx.fillRect(cx - s / 2, cy - bar / 2, s, bar);
          } else { // dot
            ctx.fillRect(cx - s / 4, cy - s / 4, s / 2, s / 2);
          }
        }
      }
      if (!still) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} className="hg-bloom" aria-hidden="true" />;
};

// Each letter rises out of its own mask, one after another.
const Letters = ({ children, from = 0 }) =>
  [...children].map((ch, n) => (
    <span className="hg-ch" key={n}><span style={i(from + n)}>{ch}</span></span>
  ));

const Words = ({ children, from = 0 }) => (
  <p className="hg-words">
    {children.split(' ').map((w, n) => <span key={n} style={i(from + n)}>{w}</span>)}
  </p>
);

const HeroPoster = () => (
  <section className="hl hl-dark hg hg-serif">
    <div className="hg-bg" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="hl-wrap">
      <Words>Give me an idea and</Words>
      <h1 aria-label="Limitless.">
        <span aria-hidden="true"><Letters>Limit</Letters></span>
        <span aria-hidden="true"><Letters from={5}>less.</Letters></span>
      </h1>
      <Words from={5}>I will build it for you</Words>
      <div className="he-row">
        <p className="hl-up" style={i(3)}>
          Durga Shankar Guttula — full-stack developer. Websites, Android and iOS apps,
          desktop apps and Node.js backends, built with the most advanced AI.
        </p>
        <Ctas n={4} />
      </div>
    </div>
    <Bloom />
  </section>
);

/* ── F · Light blinds ────────────────────────────────────────────────────── */

const HeroBlinds = () => (
  <section className="hl hl-dark lx-fx hn">
    <LightBlinds />
    <div className="hl-wrap">
      <div className="he-meta hl-mono hl-up">
        <span>Portfolio</span>
        <span>Full-Stack Developer</span>
        <span><i className="hero-status-dot" aria-hidden="true" /> Open to work</span>
      </div>

      <h1>
        <span className="he-line"><span>Durga Shankar</span></span>
        <span className="he-line"><span style={i(1)}>Guttula<em>.</em></span></span>
      </h1>

      <div className="he-row">
        <p className="hl-up" style={i(3)}>
          Websites, Android and iOS apps, desktop apps and Node.js backends —
          designed, built and shipped with the most advanced AI.
        </p>
        <Ctas n={4} />
      </div>
    </div>
  </section>
);

/* ── G · Studio ──────────────────────────────────────────────────────────── */
// Two giant bold lines (the pay-off sits in a solid accent block), the intro and
// buttons in one row, a strip of what I build, and accent glows drifting behind.

const practice = ['Websites', 'Android & iOS apps', 'Desktop apps', 'Node.js backends'];

const HeroStudio = () => (
  <section className="hl hs">
    <div className="hs-glow" aria-hidden="true"><i /><i /><i /></div>
    <div className="hl-wrap">
      <p className="hs-eyebrow hl-mono hl-up">
        <i className="hero-status-dot" aria-hidden="true" /> Durga Shankar Guttula · Full-stack developer · Open to work
      </p>

      <h1>
        <span className="he-line"><span>Give me an idea.</span></span>
        <span className="he-line"><span style={i(1)}>I&apos;ll <em>build it.</em></span></span>
      </h1>

      <div className="he-row">
        <p className="hl-up" style={i(4)}>
          Websites, apps and backends — designed, built and shipped with the most advanced AI.
        </p>
        <Ctas n={5} />
      </div>

      <ul className="hs-base hl-mono hl-up" style={i(7)}>
        {practice.map((line, n) => <li key={line}><b>0{n + 1}</b> {line}</li>)}
      </ul>
    </div>
  </section>
);

export default {
  label: 'Hero',
  variants: [
    { name: 'Ribbon', note: 'Current production hero — the control', Component: Hero },
    { name: 'Kinetic Marquee', note: 'Three rows of giant type drifting in opposite directions', Component: HeroMarquee },
    { name: 'Editorial Index', note: 'Name as the headline, numbers as the proof', Component: HeroEditorial },
    { name: 'Curtain Reveal', note: 'A black curtain lifts, then each line rises slowly into place', Component: HeroCurtain },
    { name: 'Bloom Poster', note: 'Serif poster on a soft colour field, with a halftone flower that blooms', Component: HeroPoster },
    { name: 'Light Blinds', note: 'The name over soft bars of light and a sphere sliced into bars', Component: HeroBlinds },
    { name: 'Studio', note: 'Two giant bold lines with the pay-off in a solid colour block', Component: HeroStudio },
  ],
};
