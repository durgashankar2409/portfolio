/* eslint-disable react-refresh/only-export-components */
import { motion } from 'framer-motion';
import Skills from '../../components/Skills';
import { up, inView, rise, Head, Marquee, Steps } from '../kit';
import './skills.css';

// From the résumé's Technical Skills block.
const groups = [
  ['Mobile', ['React Native', 'Expo', 'React Navigation', 'Android Studio', 'Gradle', 'EAS Build & Submit']],
  ['Backend', ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'FastAPI']],
  ['Languages', ['JavaScript', 'TypeScript', 'Java', 'Kotlin', 'Python']],
  ['Databases', ['Firestore', 'MongoDB', 'PostgreSQL', 'SQLite']],
  ['Cloud & DevOps', ['AWS EC2', 'AWS S3', 'GitHub Actions', 'CI/CD']],
  ['Auth & Security', ['JWT', 'OAuth2', 'OTP', 'Face ID', 'Fingerprint', 'Secure Storage']],
  ['Payments', ['Razorpay', 'Stripe', 'Google Pay', 'Apple Pay']],
  ['Hardware', ['Bluetooth', 'NFC', 'QR Scanner', 'Camera APIs', 'ML Kit']],
  ['Realtime & APIs', ['WebSockets', 'Push Notifications', 'Twilio', 'Gemini API']],
  ['3D & Creative', ['Three.js', 'Blender', 'Unreal Engine', 'Figma']],
  ['AI Tools', ['Claude Code', 'Cursor', 'GitHub Copilot']],
];
const all = groups.flatMap(([, items]) => items);

const LABEL = '( 02 ) Skills';
const TITLE = 'The full stack, *front *to *back.';

/* ── B · Stack index ─────────────────────────────────────────────────────── */

const SkillsIndex = () => (
  <section className="lx skb">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <ul>
        {groups.map(([name, items], n) => (
          <motion.li key={name} {...rise}>
            <span className="lx-mono">{String(n + 1).padStart(2, '0')}</span>
            <h3>{name}</h3>
            <p>{items.join(' · ')}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── C · Headline skills ─────────────────────────────────────────────────── */

// Only the headline skills, a few tools each — the full list lives in B and D.
const main = [
  ['Mobile App Development', 'Android and iOS apps from one React Native codebase, shipped to both stores.', ['React Native', 'Expo', 'TypeScript']],
  ['Website Development', 'Fast, responsive websites and web apps with smooth interactions.', ['React', 'Next.js', 'Three.js']],
  ['Desktop App Development', 'Desktop applications, designed and built end to end.', []],
  ['Backend Development', 'APIs, authentication and databases behind every product.', ['Node.js', 'Express', 'PostgreSQL', 'MongoDB']],
  ['AI-Powered Development', 'Every build accelerated with the most advanced AI tools.', ['Claude Code', 'Cursor', 'GitHub Copilot']],
];

const SkillsBento = () => (
  <section className="lx skc">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <ul>
        {main.map(([name, line, tools], n) => (
          <motion.li key={name} {...inView(0.1)}>
            <motion.span variants={up} className="lx-mono">0{n + 1}</motion.span>
            <motion.h3 variants={up}>{name}</motion.h3>
            <motion.p variants={up}>{line}</motion.p>
            <motion.div variants={up} className="lx-mono">{tools.join(' · ')}</motion.div>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── D · Giant ticker ────────────────────────────────────────────────────── */

const third = Math.ceil(all.length / 3);
const belts = [0, 1, 2].map((n) => all.slice(n * third, (n + 1) * third).join(' ✦ ') + ' ✦ ');

const SkillsTicker = () => (
  <section className="lx lx-dark skd">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
    </div>
    <motion.div className="skd-belts" {...inView(0.12)}>
      {belts.map((text, n) => (
        <motion.div key={n} variants={up}>
          <Marquee reverse={n === 1} speed={60}>{text}</Marquee>
        </motion.div>
      ))}
    </motion.div>
    <div className="lx-wrap">
      <motion.p className="skd-count lx-mono" {...rise}>
        {all.length} tools across {groups.length} areas — hover a belt to pause it
      </motion.p>
    </div>
  </section>
);

/* ── Studio ──────────────────────────────────────────────────────────────── */
// The headline skills as a step list: outlined number, name, tools in mono,
// one line — with a line drawn by scroll.

const SkillsStudio = () => (
  <section className="lx">
    <div className="lx-wrap">
      <Head label={LABEL}>{TITLE}</Head>
      <Steps items={main.map(([name, line, tools], n) => [`0${n + 1}`, name, tools.join(' · '), line])} />
    </div>
  </section>
);

export default {
  label: 'Skills',
  variants: [
    { name: 'Watch', note: 'Current production Skills — the control', Component: Skills },
    { name: 'Stack Index', note: 'Every area as one big row that lights up on hover', Component: SkillsIndex },
    { name: 'Headline Skills', note: 'Five headline skills in big type — no cards, just the words', Component: SkillsBento },
    { name: 'Giant Ticker', note: 'Three belts of giant type sliding past each other', Component: SkillsTicker },
    { name: 'Studio', note: 'The main skills on a line that draws as you scroll', Component: SkillsStudio },
  ],
};
