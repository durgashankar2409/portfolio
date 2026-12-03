/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { FiRotateCw } from 'react-icons/fi';
import './lab.css'; // first, so section styles can override the shared kit
import backgrounds from './backgrounds';
import hero from './hero';
import about from './about';
import skills from './skills';
import projects from './projects';
import experience from './experience';
import contact from './contact';

// The page scrolls through every section in this order; each one carries its
// own bar to switch between its designs.
// Add a section: create src/lab/<name>/index.jsx exporting
// { label, variants: [{ name, note, Component }] } and list it here.
const sections = { backgrounds, hero, about, skills, projects, experience, contact };

// Colour themes. Main surface: bg / ink / accent. Contrast surface (the "dark"
// sections): bg2 / ink2 / accentd. on = text colour on top of the accent.
// The production "A" designs and the Bloom Poster keep their own colours.
const themes = {
  ember: { name: 'Ember', bg: '#FAFAF7', ink: '#111111', accent: '#FF5A1F', bg2: '#0C0C0D', ink2: '#FFFFFF', accentd: '#FF5A1F', on: '#FFFFFF' },
  gold: { name: 'Ink & Gold', bg: '#0E0E10', ink: '#F4EFE6', accent: '#D4A24C', bg2: '#17171A', ink2: '#F4EFE6', accentd: '#D4A24C', on: '#0E0E10' },
  forest: { name: 'Forest Bloom', bg: '#F3EFE2', ink: '#1F2A1C', accent: '#2F7D32', bg2: '#1F2A1C', ink2: '#F3EFE2', accentd: '#E2B93B', on: '#F3EFE2' },
  midnight: { name: 'Midnight Electric', bg: '#0B1020', ink: '#EAF0FF', accent: '#4F7CFF', bg2: '#121A33', ink2: '#EAF0FF', accentd: '#7CF5D4', on: '#0B1020' },
  clay: { name: 'Bone & Clay', bg: '#EFE9E1', ink: '#2A2420', accent: '#B5532F', bg2: '#2A2420', ink2: '#EFE9E1', accentd: '#D9825B', on: '#EFE9E1' },
};

const themeVars = (t) => ({
  '--bg': t.bg, '--ink': t.ink, '--accent': t.accent,
  '--bg2': t.bg2, '--ink2': t.ink2, '--accentd': t.accentd, '--on-accent': t.on,
});

const letter = (i) => String.fromCharCode(65 + i);
const still = () => window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches;

// Dot that trails the pointer: grows over links and buttons, and becomes an
// "OPEN" badge over project cards. Pointer devices only.
function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const dot = ref.current;
    if (still()) return undefined;
    let mx = -100, my = -100, x = -100, y = -100, raf;
    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const over = (e) => {
      const card = e.target.closest?.('.pjs a, .pjc a, .pjd a');
      dot.classList.toggle('is-open', !!card);
      dot.classList.toggle('is-link', !card && !!e.target.closest?.('a, button'));
    };
    const loop = () => {
      x += (mx - x) * 0.2;
      y += (my - y) * 0.2;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="lab-cursor" ref={ref} aria-hidden="true"><span>Open ↗</span></div>;
}

// Magnetic buttons: the hero buttons lean towards the pointer while it is over them.
const MAGNETS = '.hero-cta, .cts-row button';
const magnet = (e) => {
  const el = e.target.closest?.(MAGNETS);
  if (!el || still()) return;
  const r = el.getBoundingClientRect();
  el.style.transition = 'transform .25s cubic-bezier(.22, 1, .36, 1)';
  el.style.transform = e.type === 'mouseout'
    ? ''
    : `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
};

function LabSection({ id, number, label, variants }) {
  // The choice lives in the URL (?hero=b&about=c) so a combination can be reloaded or shared.
  const [params, setParams] = useSearchParams();
  const [run, setRun] = useState(0);
  const active = Math.max(0, variants.findIndex((_, i) => letter(i).toLowerCase() === params.get(id)));
  const { Component, note } = variants[active];

  const choose = (i) =>
    setParams((prev) => { prev.set(id, letter(i).toLowerCase()); return prev; }, { replace: true, preventScrollReset: true });

  // Switching designs plays a curtain: an accent band sweeps up, a dark band
  // follows carrying the new design's name, the design swaps underneath, then
  // both lift away.
  const [wipe, setWipe] = useState(null); // { i, phase: 'cover' | 'reveal' }
  const pick = (i) => {
    if (i === active || wipe) return;
    if (still()) { choose(i); return; }
    setWipe({ i, phase: 'cover' });
    setTimeout(() => { choose(i); setWipe({ i, phase: 'reveal' }); }, 720);
    setTimeout(() => setWipe(null), 1600);
  };

  return (
    <div className="lab-section" id={`lab-${id}`}>
      <nav className="lab-bar" aria-label={`${label} designs`}>
        <span className="lab-title"><b>{number}</b> {label}</span>
        {variants.map((v, i) => (
          <button
            key={v.name}
            className={`lab-pill ${i === active ? 'is-active' : ''}`}
            aria-pressed={i === active}
            onClick={() => pick(i)}
          >
            <b>{letter(i)}</b> {v.name}
          </button>
        ))}
        <span className="lab-note">{note}</span>
        <button className="lab-replay" onClick={() => setRun((r) => r + 1)}>
          <FiRotateCw aria-hidden="true" /> Replay
        </button>
      </nav>
      {/* key remounts the variant, so entrance animations replay */}
      <div className="lab-stage" key={`${active}-${run}`}>
        <Component />
      </div>
      {wipe && (
        <div className={`lab-wipe ${wipe.phase}`} aria-hidden="true">
          <div />
          <div>
            <span>{number} {label} — Design {letter(wipe.i)}</span>
            <b>{variants[wipe.i].name}</b>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Lab() {
  const [params, setParams] = useSearchParams();
  const themeId = themes[params.get('theme')] ? params.get('theme') : 'ember';
  const pickTheme = (id) =>
    setParams((prev) => { prev.set('theme', id); return prev; }, { replace: true, preventScrollReset: true });

  return (
    <MotionConfig reducedMotion="user">
      <div className="lab" style={themeVars(themes[themeId])} onMouseMove={magnet} onMouseOut={magnet}>
        <Cursor />
        <nav className="lab-themes" aria-label="Colour theme">
          {Object.entries(themes).map(([id, t]) => (
            <button
              key={id}
              className={id === themeId ? 'is-active' : ''}
              aria-pressed={id === themeId}
              onClick={() => pickTheme(id)}
            >
              <i style={{ background: t.bg, borderColor: t.accent }} aria-hidden="true" /> {t.name}
            </button>
          ))}
        </nav>
        {Object.entries(sections).map(([id, section], n) => (
          <LabSection key={id} id={id} number={String(n + 1).padStart(2, '0')} {...section} />
        ))}
      </div>
    </MotionConfig>
  );
}
