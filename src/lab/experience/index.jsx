/* eslint-disable react-refresh/only-export-components */
import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Experience, { milestones } from '../../components/Experience';
import { ease, up, inView, Head, Steps } from '../kit';
import './experience.css';

const LABEL = '( 04 ) Trajectory';
const TITLE = 'Experience *& *milestones.';

const year = (m) => m.period.match(/\d{4}/)[0];

/* ── B · Ember rail ──────────────────────────────────────────────────────── */

const dot = {
  hide: { scale: 0.5, backgroundColor: 'var(--line)' },
  show: { scale: 1, backgroundColor: 'var(--accent)', transition: { duration: 0.5, ease } },
};

const ExperienceRail = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  return (
    <section className="lx lx-dark exb">
      <div className="lx-wrap">
        <Head label={LABEL}>{TITLE}</Head>
        <div className="exb-rail" ref={ref}>
          <motion.i style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          <ol>
            {milestones.map((m) => (
              <motion.li key={m.title} {...inView(0.08)} viewport={{ once: true, amount: 0.5 }}>
                <motion.b variants={dot} aria-hidden="true" />
                <motion.span variants={up} className="lx-mono">{m.period}</motion.span>
                <motion.h3 variants={up}>{m.title}</motion.h3>
                <motion.p variants={up} className="exb-place">{m.place}</motion.p>
                <motion.p variants={up}>{m.detail}</motion.p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ── C · Big years ───────────────────────────────────────────────────────── */

const slide = { hide: { opacity: 0, x: -80 }, show: { opacity: 1, x: 0, transition: { duration: 1, ease } } };

const ExperienceYears = () => (
  <section className="lx exc">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <ol>
        {milestones.map((m) => (
          <motion.li key={m.title} {...inView(0.1)}>
            <motion.strong variants={slide} aria-hidden="true">{year(m)}</motion.strong>
            <div>
              <motion.span variants={up} className="lx-mono">{m.period}</motion.span>
              <motion.h3 variants={up}>{m.title}</motion.h3>
              <motion.p variants={up} className="exc-place">{m.place}</motion.p>
              <motion.p variants={up}>{m.detail}</motion.p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);

/* ── D · Three columns ───────────────────────────────────────────────────── */

const ExperienceColumns = () => (
  <section className="lx exd">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <motion.ol {...inView(0.15)}>
        {milestones.map((m, n) => (
          <motion.li key={m.title} variants={up}>
            <span className="lx-mono">0{n + 1} — {m.period}</span>
            <h3>{m.title}</h3>
            <p className="exd-place">{m.place}</p>
            <p>{m.detail}</p>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  </section>
);

/* ── Studio ──────────────────────────────────────────────────────────────── */
// The same step list as Skills: outlined year, role, period and place in mono,
// and the detail — on a line that draws down as you scroll.

const ExperienceStudio = () => (
  <section className="lx">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <Steps items={milestones.map((m) => [year(m), m.title, `${m.period} · ${m.place}`, m.detail])} />
    </div>
  </section>
);

export default {
  label: 'Experience',
  variants: [
    { name: 'Timeline', note: 'Current production Experience — the control', Component: Experience },
    { name: 'Ember Rail', note: 'A line draws down, each step lights as it arrives', Component: ExperienceRail },
    { name: 'Big Years', note: 'Giant outlined years slide in beside each chapter', Component: ExperienceYears },
    { name: 'Three Columns', note: 'All three chapters side by side, rising in turn', Component: ExperienceColumns },
    { name: 'Studio', note: 'Outlined years on a line that draws as you scroll', Component: ExperienceStudio },
  ],
};
