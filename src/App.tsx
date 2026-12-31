import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'motion/react';
import SplitText from './bits/SplitText';
import ScrollReveal from './bits/ScrollReveal';
import ScrollVelocity from './bits/ScrollVelocity';
import CountUp from './bits/CountUp';
import TiltedCard from './bits/TiltedCard';
import SpotlightCard from './bits/SpotlightCard';
import Magnet from './bits/Magnet';
import Threads from './bits/Threads';
import { linkedin, email, interests, works, jobs, skills } from './data';

const files = import.meta.glob('./img/*.webp', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>;
const pic = (n: string) => files[`./img/${n}.webp`];
const strong = (navigator.hardwareConcurrency || 4) > 4; // the woven threads are skipped on slow computers

// Headings rise letter by letter. Reduced motion gets plain text.
function Title({ text, tag = 'h2', load }: { text: string; tag?: 'h1' | 'h2'; load?: boolean }) {
  const still = useReducedMotion(); const Tag = tag;
  return still ? <Tag>{text}</Tag> : <SplitText tag={tag} text={text} textAlign="left" splitType={load ? 'chars' : 'words, chars'} delay={load ? 45 : 22} duration={.9} effect="rise" trigger={load ? 'load' : 'view'} rootMargin="-60px" className="split" />;
}
const Btn = ({ href, plain, children }: { href: string; plain?: boolean; children: ReactNode }) => <Magnet padding={36} magnetStrength={5} maxOffset={9}><a className={`btn ${plain ? 'o' : ''}`} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a></Magnet>;
const Photo = ({ src, alt, className, children }: { src: string; alt: string; className?: string; children?: ReactNode }) => <figure className={className}><motion.div className="mask" initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '9999px 0px -12% 0px' }} transition={{ duration: 1.2, ease: [.7, 0, .2, 1] }}><img src={pic(src)} alt={alt} /></motion.div>{children}</figure>;
function Jamdani({ back }: { back?: boolean }) {
  const ref = useRef<HTMLDivElement>(null); const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] }); const x = useTransform(scrollYProgress, [0, 1], back ? [-190, 0] : [0, -190]);
  return <div className="jam" ref={ref} aria-hidden="true"><motion.i style={{ x }} /></div>;
}

function Shelf() {
  const [open, setOpen] = useState(0);
  return <div className="stack">{works.map((w, i) => <motion.div className="vol" key={w.title} initial={{ opacity: 0, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '9999px 9999px -8% 9999px' }} transition={{ duration: .9, delay: i * .12, ease: [.2, .7, .2, 1] }}>
    <h3 className="hd3"><button type="button" className="spine" aria-expanded={open === i} aria-controls={`w${i}`} onClick={() => setOpen(open === i ? -1 : i)}><span className="band" /><b>{w.title}</b><i>{w.kind}<em>{w.year}</em></i><span className="band" /></button></h3>
    <AnimatePresence initial={false}>{open === i && <motion.div id={`w${i}`} className="fold" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: .55, ease: [.3, .7, .2, 1] }}><div className="page"><div><p className="q">{w.lead}</p><div className="cols"><div><h4>What it looks at</h4><p>{w.about}</p></div><div><h4>What it argues</h4><p>{w.argues}</p></div><div><h4>Built on</h4><ul>{w.built.map(s => <li key={s}>{s}</li>)}</ul></div></div><p className="ro">{w.role}</p></div></div></motion.div>}</AnimatePresence></motion.div>)}</div>;
}

export default function App() {
  const still = useReducedMotion(); const [here, setHere] = useState('top');
  useEffect(() => { const o = new IntersectionObserver(v => v.forEach(x => { if (x.isIntersecting) setHere(x.target.id); }), { rootMargin: '-45% 0px -50% 0px' }); document.querySelectorAll('header[id],section[id]').forEach(s => o.observe(s)); return () => o.disconnect(); }, []);
  const num = (n: number) => still ? n.toFixed(2) : <CountUp to={n} decimals={2} duration={1.6} />;
  const rise = (d: number) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: .9, delay: d, ease: [.2, .7, .2, 1] as const } });
  return <>
    <nav className="nav"><a href="#top">Sajuti Ahmad</a><div>{[['work', 'Writing'], ['experience', 'Experience'], ['study', 'Education'], ['contact', 'Contact']].map(([id, t]) => <a key={id} href={`#${id}`} className={`${here === id ? 'here' : ''} ${id === 'study' ? 'hide' : ''}`}>{t}</a>)}</div></nav>
    <header className="hero" id="top"><div className="txt"><Title tag="h1" load text="Sajuti Ahmad" /><motion.p className="lead" {...rise(.45)}>I study law in Dhaka and write about human rights, migration and the Constitution.</motion.p><motion.div className="btns" {...rise(.6)}><Btn href="#work">Read my work</Btn><Btn plain href={linkedin}>LinkedIn</Btn></motion.div>
      <motion.div className="facts" {...rise(.75)}><b className="num">{num(3.93)}</b><span>CGPA out of 4.00<br />LLB (Honours), 3rd year, Asa University Bangladesh</span></motion.div></div><figure><motion.img initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.14 }} animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }} transition={{ duration: 1.4, ease: [.7, 0, .2, 1] }} src={pic('hero')} alt="Sajuti Ahmad taking a volume of law reports from a library shelf" /></figure></header>
    <Jamdani />
    <section id="about"><div className="in about"><div className="face"><TiltedCard imageSrc={pic('face')} altText="Portrait of Sajuti Ahmad in the library" containerWidth="100%" containerHeight="100%" imageWidth="100%" imageHeight="100%" radius={3} rotateAmplitude={7} scaleOnHover={1.02} glare={.18} shadow={.3} showTooltip={false} gyroscope={false} /></div><div><Title text="Closing the gap between law and humanity" />
      {still ? <p>I am a law student at Asa University Bangladesh. In my research I look at how the law meets human behaviour and social justice, and most of it so far has been about refugees, minorities and people who had to leave home.</p> : <ScrollReveal baseOpacity={.28} baseRotation={0} blurStrength={0} containerClassName="tell">I am a law student at Asa University Bangladesh. In my research I look at how the law meets human behaviour and social justice, and most of it so far has been about refugees, minorities and people who had to leave home.</ScrollReveal>}
      <p>I have also taken part in debate and moot court. What I want to do next is research-driven advocacy and social engagement.</p></div></div></section>
    <div className="run">{still ? <p className="int">{interests.join(', ')}</p> : <ScrollVelocity texts={[<span key="i">{interests.map(x => <span key={x} className="word">{x}<i /></span>)}</span>]} velocity={38} numCopies={6} fontWeight={400} />}</div>
    <section id="work"><div className="in"><Title text="Selected writing" /><Shelf /></div></section>
    <section id="experience"><div className="in exp"><div><Title text="Experience" /><ol className="jobs">{jobs.map(([d, t, o, x]) => <motion.li key={t + d} initial="a" whileInView="b" viewport={{ once: true, margin: '9999px 0px -12% 0px' }}><motion.i className="rule" variants={{ a: { scaleX: 0 }, b: { scaleX: 1 } }} transition={{ duration: 1.1, ease: [.2, .7, .2, 1] }} /><small>{d}</small><div><h3>{t}</h3><strong>{o}</strong><p>{x}</p></div></motion.li>)}</ol></div><Photo src="brac" alt="Sajuti Ahmad holding her certificate at the BRAC Learning Centre"><figcaption>With my Amra Notun certificate at the BRAC Learning Centre, Gulshan</figcaption></Photo></div></section>
    <section id="study"><div className="in"><Title text="Education" /><div className="edu">{([[num(3.93), 'LLB (Honours)', 'Asa University Bangladesh, Dhaka. 3rd year, since 2023. CGPA out of 4.00.'], [num(5), 'HSC, Humanities', 'Chandpur Government Women’s College, 2023. GPA out of 5.00.'], ['2021', 'SSC, Humanities', 'Al-Amin Academy School and College, Chandpur.']] as [ReactNode, string, string][]).map(([n, t, x]) => <SpotlightCard key={t} className="card" spotlightColor="#f0c878" intensity={.2} spotlightSize={320} borderGlow={.5} style={{ '--spotlight-card-surface': '#6a3043', '--spotlight-card-shadow': 'none' } as CSSProperties}><b className="num">{n}</b><h3>{t}</h3><p>{x}</p></SpotlightCard>)}</div>
      <div className="tr">{skills.map(([t, l]) => <div key={t}><h4>{t}</h4><ul>{l.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></div></section>
    <Jamdani back />
    <section id="contact">{!still && strong && <div className="weave" aria-hidden="true"><Threads color="#f0c878" lineCount={46} amplitude={1.2} speed={.35} opacity={.8} brightness={1.7} /></div>}<div className="con"><div><Title text="Let’s work together" /><p>I am looking for legal internships and for work with law firms and NGOs. Write to me or find me on LinkedIn.</p><a className="mail" href={`mailto:${email}`}>{email}</a><div className="btns"><Btn href={`mailto:${email}`}>Email me</Btn><Btn plain href={linkedin}>LinkedIn</Btn></div></div><Photo src="read" alt="Sajuti Ahmad reading in the library" /></div></section>
    <footer>Sajuti Ahmad, Dhaka, Bangladesh</footer></>;
}
