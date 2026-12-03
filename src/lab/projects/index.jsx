/* eslint-disable react-refresh/only-export-components */
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import Projects from '../../components/Projects';
import { projects } from '../../data/projects';
import { rise, Head } from '../kit';
import './projects.css';

const LABEL = '( 03 ) Work';
const TITLE = 'Shipped, *not *just *built.';

const href = (p) => `/project/${p.id}`;
const art = (p) => [...(p.icons || []), p.icon].filter(Boolean);

/* ── B · Metric wall ─────────────────────────────────────────────────────── */

const ProjectsWall = () => (
  <section className="lx pjb">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <ul>
        {projects.map((p) => (
          <motion.li key={p.id} {...rise}>
            <Link to={href(p)}>
              <strong>{p.metric.value}</strong>
              <div>
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
              </div>
              <span className="lx-mono">{p.technologies.join(' · ')}</span>
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── C · Horizontal scroll ───────────────────────────────────────────────── */

const ProjectsRail = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="lx pjc" ref={ref} style={{ height: `${projects.length * 80}vh` }}>
      <div className="pjc-pin">
        <div className="pjc-head">
          <Head label={LABEL}>{TITLE}</Head>
        </div>
        {/* --p drives translateX in CSS: 0 → (viewport width − track width) */}
        <motion.ul style={{ '--p': scrollYProgress }}>
          {projects.map((p, n) => (
            <li key={p.id}>
              <Link to={href(p)}>
                <span className="lx-mono">
                  {String(n + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                {p.image
                  ? <img className="pjc-shot" src={p.image} alt="" loading="lazy" />
                  : <div className="pjc-icons">{art(p).map((src) => <img key={src} src={src} alt="" />)}</div>}
                <strong>{p.metric.value}</strong>
                <em>{p.metric.label}</em>
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

/* ── D · Stacking cards ──────────────────────────────────────────────────── */

const ProjectsStack = () => (
  <section className="lx pjd">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <ul>
        {projects.map((p, n) => (
          <li key={p.id} style={{ '--n': n }}>
            <Link to={href(p)}>
              <div>
                <strong>{p.metric.value}</strong>
                <em>{p.metric.label}</em>
              </div>
              <div>
                <span className="lx-mono">{p.status || p.category} · {p.platforms || 'Web'}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="lx-mono pjd-tech">{p.technologies.join(' · ')}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Studio ──────────────────────────────────────────────────────────────── */
// Big cards that travel sideways as you scroll down (same pinned mechanics and
// classes as C), alternating dark and light, each with a giant outlined number
// in the corner, the title and the project's headline figure.

const ProjectsCards = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="lx pjc pjs" ref={ref} style={{ height: `${projects.length * 80}vh` }}>
      <div className="pjc-pin">
        <div className="pjc-head">
          <Head label={LABEL}>{TITLE}</Head>
          <div className="pjs-bar" aria-hidden="true"><motion.i style={{ scaleX: scrollYProgress }} /></div>
        </div>
        <motion.ul style={{ '--p': scrollYProgress }}>
          {projects.map((p, n) => (
            <li key={p.id}>
              <Link to={href(p)}>
                <span className="lx-mono">N°0{n + 1} / 0{projects.length} · {p.category}</span>
                <strong aria-hidden="true">0{n + 1}</strong>
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
                <div className="pjs-stat">
                  <b>{p.metric.value}</b>
                  <em className="lx-mono">{p.metric.label}</em>
                </div>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default {
  label: 'Projects',
  variants: [
    { name: 'Showcase', note: 'Current production Projects — the control', Component: Projects },
    { name: 'Metric Wall', note: 'The number first — one giant row per project', Component: ProjectsWall },
    { name: 'Side Scroll', note: 'Pinned — scrolling down slides the cards sideways', Component: ProjectsRail },
    { name: 'Stacking Cards', note: 'Each card pins and the next one slides over it', Component: ProjectsStack },
    { name: 'Studio', note: 'Big numbered cards that travel sideways as you scroll down', Component: ProjectsCards },
  ],
};
