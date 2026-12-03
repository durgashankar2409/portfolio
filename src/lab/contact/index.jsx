/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import Contact from '../../components/Contact';
import { up, inView, rise, Reveal, Marquee } from '../kit';
import { LightBlinds } from '../backgrounds';
import './contact.css';

const EMAIL = 'durga369shankar@gmail.com';
const MAILTO = `mailto:${EMAIL}`;

// [label, text, href] — same destinations as the production Contact.
const links = [
  ['Email', EMAIL, MAILTO],
  ['Phone', '+91 63034 49205', 'tel:+916303449205'],
  ['GitHub', 'shankar379', 'https://github.com/shankar379'],
  ['LinkedIn', 'durga-shankar', 'https://www.linkedin.com/in/durga-shankar-react-native-developer/'],
  ['YouTube', 'Code and Create', 'https://www.youtube.com/@CodeAndCreate369'],
  ['Résumé', 'Download PDF', '/Profile.pdf'],
];
export const socials = links.slice(2);

export const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});
const Label = () => <span className="lx-label lx-mono">( 05 )&ensp;Connect</span>;

const Socials = () => (
  <motion.div className="ct-socials lx-mono" {...inView(0.08, 0.4)}>
    {socials.map(([label, , href]) => (
      <motion.a key={label} variants={up} href={href} {...ext(href)}>
        {label} <FiArrowUpRight aria-hidden="true" />
      </motion.a>
    ))}
  </motion.div>
);

/* ── B · Giant mail ──────────────────────────────────────────────────────── */

const ContactMail = ({ blinds }) => (
  <section className={`lx lx-dark lx-full ctb ${blinds ? 'lx-fx' : ''}`}>
    {blinds && <LightBlinds />}
    <div className="lx-wrap">
      <Label />
      <Reveal as="h2">Have an idea? *Let&apos;s *build *it.</Reveal>
      <motion.a className="ctb-mail" href={MAILTO} {...rise}>
        {EMAIL} <FiArrowUpRight aria-hidden="true" />
      </motion.a>
      <Socials />
    </div>
  </section>
);

/* ── C · Orange belt ─────────────────────────────────────────────────────── */

const ContactBelt = () => (
  <section className="lx lx-full ctc">
    <div className="ctc-inner">
      <div className="lx-wrap"><Label /></div>
      <Marquee speed={28}>LET&apos;S TALK ✦ OPEN TO WORK ✦ </Marquee>
      <div className="lx-wrap ctc-row">
        <motion.p {...rise}>
          Have an idea, a role, or a product that needs shipping? I&apos;m open to work.
        </motion.p>
        <motion.a className="ctc-button" href={MAILTO} {...rise}>
          Say hello <FiArrowUpRight aria-hidden="true" />
        </motion.a>
      </div>
      <div className="lx-wrap"><Socials /></div>
    </div>
  </section>
);

/* ── D · Link list ───────────────────────────────────────────────────────── */

const ContactList = () => (
  <section className="lx lx-full ctd">
    <div className="lx-wrap">
      <div>
        <Label />
        <Reveal as="h2">Let&apos;s build something *meaningful.</Reveal>
        <motion.p {...rise}>
          Have an idea, a role, or a product that needs shipping? I&apos;m open to work.
        </motion.p>
      </div>
      <motion.ul {...inView(0.07, 0.2)}>
        {links.map(([label, text, href]) => (
          <motion.li key={label} variants={up}>
            <a href={href} {...ext(href)}>
              <span className="lx-mono">{label}</span>
              <b>{text}</b>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  </section>
);

/* ── E · Light blinds ────────────────────────────────────────────────────── */

const ContactBlinds = () => <ContactMail blinds />;

/* ── F · Studio ──────────────────────────────────────────────────────────── */
// Centred sign-off: giant title, underlined mail, a row of small mono links with
// a copy-email button, then the name as a giant wordmark — the pointer drags a
// glowing accent outline along its letters.

const ContactStudio = () => {
  const [copied, setCopied] = useState(false);
  const mark = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* clipboard blocked — the mail link above still works */ }
  };
  const glow = (e) => {
    const r = mark.current.getBoundingClientRect();
    mark.current.style.setProperty('--gx', `${e.clientX - r.left}px`);
    mark.current.style.setProperty('--gy', `${e.clientY - r.top}px`);
  };

  return (
    <section className="lx cts">
      <div className="lx-wrap">
        <Label />
        <Reveal as="h2">Let&apos;s *talk.</Reveal>
        <motion.p {...rise}>
          Open to full-stack roles and freelance projects — web, mobile, desktop and backend.
        </motion.p>
        <motion.a className="cts-mail" href={MAILTO} {...rise}>{EMAIL}</motion.a>
        <motion.div className="cts-row lx-mono" {...rise}>
          <button onClick={copy} aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</button>
          {socials.map(([label, , href]) => (
            <a key={label} href={href} {...ext(href)}>{label} ↗</a>
          ))}
        </motion.div>
      </div>
      <div className="cts-mark" ref={mark} onMouseMove={glow} aria-hidden="true">
        Durga&nbsp;Shankar
        <span>Durga&nbsp;Shankar</span>
      </div>
    </section>
  );
};

export default {
  label: 'Contact',
  variants: [
    { name: 'Current', note: 'Current production Contact — the control', Component: Contact },
    { name: 'Giant Mail', note: 'One question, one giant email link', Component: ContactMail },
    { name: 'Orange Belt', note: 'Full orange, a belt of giant type and one round button', Component: ContactBelt },
    { name: 'Link List', note: 'Headline on the left, every way to reach me on the right', Component: ContactList },
    { name: 'Light Blinds', note: 'The giant mail design over soft bars of light', Component: ContactBlinds },
    { name: 'Studio', note: 'Centred sign-off with a giant name — move your mouse over the name', Component: ContactStudio },
  ],
};
