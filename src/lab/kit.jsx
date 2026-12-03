/* eslint-disable react/prop-types, react-refresh/only-export-components */
// Shared motion + building blocks for every lab section (styles: lab.css, "lx-" classes).
import { Fragment, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

export const ease = [0.2, 0, 0.1, 1];
export const word = { hide: { y: '110%' }, show: { y: 0, transition: { duration: 0.75, ease } } };
export const up = { hide: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } } };

// Parent trigger that staggers its children (children use `variants={up}` / `word`).
// The trigger sits on the parent: a word translated out of its own mask is fully
// clipped, so it would never count as "in view" by itself.
export const inView = (stagger = 0.08, delay = 0) => ({
  initial: 'hide',
  whileInView: 'show',
  viewport: { once: true, amount: 0.3 },
  transition: { staggerChildren: stagger, delayChildren: delay },
});

// One element fading up by itself when it scrolls in.
export const rise = { ...inView(), variants: up };

// Words rise out of a mask one after another. Prefix a word with * to accent it.
export const Reveal = ({ as = 'p', children, className, delay }) => {
  const Tag = motion[as];
  return (
    <Tag className={className} {...inView(0.035, delay)}>
      {children.split(' ').map((w, n) => (
        <Fragment key={n}>
          <span className="lx-word">
            <motion.span variants={word} className={w[0] === '*' ? 'lx-accent' : undefined}>
              {w.replace('*', '')}
            </motion.span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
};

// Section header: mono label + word-revealed headline.
export const Head = ({ label, children }) => (
  <>
    <span className="lx-label lx-mono">{label}</span>
    <Reveal as="h2" className="lx-h2">{children}</Reveal>
  </>
);

// "Studio" step list (styles: .st-steps in lab.css): an accent line draws down the
// left edge as you scroll, and each row — big outlined number, name, mono
// sub-line, description — rises in. items = [[number, name, sub, body], …]
export const Steps = ({ items }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 62%', 'end 62%'] });
  return (
    <ol className="st-steps" ref={ref}>
      <motion.i className="st-rail" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
      {items.map(([no, name, sub, body]) => (
        <motion.li key={name} {...inView(0.12)}>
          <motion.strong variants={up} aria-hidden="true">{no}</motion.strong>
          <motion.div variants={up}>
            <h3>{name}</h3>
            <span className="lx-mono">{sub}</span>
          </motion.div>
          <motion.p variants={up}>{body}</motion.p>
        </motion.li>
      ))}
    </ol>
  );
};

// Endless belt. The text must be wider than the screen (it is repeated twice).
export const Marquee = ({ children, reverse, speed = 36, className = '' }) => (
  <div className={`lx-marquee ${className}`} aria-hidden="true">
    <div style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      <span>{children}</span>
      <span>{children}</span>
    </div>
  </div>
);
