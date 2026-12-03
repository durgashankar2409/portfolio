/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import About from '../../components/About';
import { ease, up, inView, rise, Reveal } from '../kit';
import { socials, ext } from '../contact';
import './about.css';

/* ── shared content ──────────────────────────────────────────────────────── */

const INTRO = "I'm Durga Shankar Guttula — an *AI-native *full-stack *developer.";
const BODY =
  'I use the most advanced AI tools to design, build and ship complete products — websites, Android and iOS apps, desktop apps and the Node.js backends behind them.';

const builds = [
  ['Web', 'Websites and web apps in React'],
  ['Mobile', 'Android and iOS apps in React Native'],
  ['Desktop', 'Desktop applications'],
  ['Backend', 'Node.js APIs, auth and databases'],
];
const tools = ['Claude Code', 'Cursor', 'Codex'];

const Label = () => <span className="lx-label lx-mono">( 01 )&ensp;About</span>;

const Builds = ({ delay }) => (
  <motion.ul className="ab-builds" {...inView(0.09, delay)}>
    {builds.map(([title, line], n) => (
      <motion.li key={title} variants={up}>
        <span className="lx-mono">0{n + 1}</span>
        <h3>{title}</h3>
        <p>{line}</p>
      </motion.li>
    ))}
  </motion.ul>
);

const Tools = ({ delay }) => (
  <motion.div className="ab-tools lx-mono" {...inView(0.08, delay)}>
    <motion.span variants={up}>Built with</motion.span>
    {tools.map((t) => <motion.b key={t} variants={up}>{t}</motion.b>)}
  </motion.div>
);

/* ── B · Word reveal ─────────────────────────────────────────────────────── */

const AboutReveal = () => (
  <section className="lx lx-full abb">
    <div className="lx-wrap">
      <Label />
      <Reveal as="h2">{INTRO}</Reveal>
      <Reveal className="abb-body" delay={0.45}>{BODY}</Reveal>
      <Builds delay={0.9} />
      <Tools delay={1.3} />
    </div>
  </section>
);

/* ── C · Scroll ink ──────────────────────────────────────────────────────── */

const INK =
  "I'm *Durga *Shankar *Guttula. A full-stack developer who builds with the most advanced AI — websites, Android and iOS apps, desktop apps and Node.js backends. *Give *me *an *idea. *I'll *build *it.".split(' ');

const InkWord = ({ progress, n, children }) => {
  // the last 15% of the scroll is left free so the finished text can be read
  const opacity = useTransform(progress, [(n / INK.length) * 0.85, ((n + 1) / INK.length) * 0.85], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={children[0] === '*' ? 'lx-accent' : undefined}>
      {children.replace('*', '')}{' '}
    </motion.span>
  );
};

const AboutInk = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="lx lx-full lx-dark abc" ref={ref}>
      <div className="abc-pin">
        <div className="lx-wrap">
          <Label />
          <p>{INK.map((w, n) => <InkWord key={n} n={n} progress={scrollYProgress}>{w}</InkWord>)}</p>
          <span className="abc-hint lx-mono">Scroll to read ↓</span>
        </div>
      </div>
    </section>
  );
};

/* ── D · Split intro ─────────────────────────────────────────────────────── */

const AboutSplit = () => (
  <section className="lx lx-full lx-dark abd">
    <div className="lx-wrap">
      <div>
        <Label />
        <Reveal as="h2">Durga Shankar *Guttula.</Reveal>
        <Reveal className="abd-role lx-mono" delay={0.4}>AI-native full-stack developer</Reveal>
      </div>
      <div>
        <Reveal className="abd-body" delay={0.3}>{BODY}</Reveal>
        <Builds delay={0.8} />
        <Tools delay={1.2} />
      </div>
    </div>
  </section>
);

/* ── E · Role rotator ────────────────────────────────────────────────────── */

const roles = ['websites', 'Android apps', 'iOS apps', 'desktop apps', 'Node.js backends'];

const AboutRotator = () => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => (x + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="lx lx-full abe">
      <div className="lx-wrap">
        <Label />
        <Reveal className="abe-name">I&apos;m Durga Shankar Guttula, a full-stack developer.</Reveal>
        <motion.h2 {...inView(0.12, 0.3)}>
          <motion.span variants={up}>I build</motion.span>
          <motion.span variants={up} className="abe-slot" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={roles[n]}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.5, ease }}
              >
                {roles[n]}
              </motion.span>
            </AnimatePresence>
          </motion.span>
          <span className="sr-only">{roles.join(', ')}</span>
          <motion.span variants={up}>with the most advanced AI.</motion.span>
        </motion.h2>
        <Tools delay={0.8} />
      </div>
    </section>
  );
};

/* ── Studio ──────────────────────────────────────────────────────────────── */
// Editorial statement: big intro line, one paragraph, then three hairline
// columns of small mono lines (an accent line draws across each on hover).

const AboutStudio = () => (
  <section className="lx abs">
    <div className="lx-wrap">
      <Label />
      <Reveal as="h2">{INTRO}</Reveal>
      <motion.p className="abs-p" {...rise}>{BODY}</motion.p>
      <motion.div className="st-cols lx-mono" {...inView(0.1)}>
        <motion.div variants={up}>
          <h4>/ Builds</h4>
          {builds.map(([title, line]) => <p key={title}>{line}</p>)}
        </motion.div>
        <motion.div variants={up}>
          <h4>/ Built with</h4>
          {tools.map((t) => <p key={t}>{t}</p>)}
        </motion.div>
        <motion.div variants={up}>
          <h4>/ Elsewhere</h4>
          {socials.map(([label, , href]) => <a key={label} href={href} {...ext(href)}>{label} ↗</a>)}
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default {
  label: 'About',
  variants: [
    { name: 'Current', note: 'Current production About — the control', Component: About },
    { name: 'Word Reveal', note: 'The introduction rises in word by word, then what I build', Component: AboutReveal },
    { name: 'Scroll Ink', note: 'Pinned — the words ink in as you scroll', Component: AboutInk },
    { name: 'Split Intro', note: 'Name on the left, the story and stack on the right', Component: AboutSplit },
    { name: 'Role Rotator', note: 'One sentence, the thing I build keeps changing', Component: AboutRotator },
    { name: 'Studio', note: 'Editorial statement with three hairline columns — hover a column', Component: AboutStudio },
  ],
};
