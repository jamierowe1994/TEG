import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Play } from 'lucide-react';
import ExperienceNav from '../experience/ExperienceNav';
import FinalCta from '../home/FinalCta';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import { EASE } from '../experience/motion';

// About, in black. It opens the way the homepage does: a tight line top
// left, plain talk bottom right, and a band of black-and-white film between
// them. Then the story: one sentence set large, Sean and the first office,
// his timeline drawn in a single thin line, the podcast, the people, the
// brands, and the last word.

const WORDS = '#D8D8D8'; // the pale off-white every word is set in
const DIM = 'rgba(216,216,216,0.62)';
const PURPLE = '#B78AF7';

// one page margin, shared with the homepage
const PAD = 'px-6 md:px-10';

const PHOTO = 'w-full object-cover grayscale contrast-[1.06] brightness-[0.92]';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.9, ease: EASE, delay },
});

// ── the opening ───────────────────────────────────────────────────────
function useViewportHeight() {
  const [vh, setVh] = useState(() => window.innerHeight);
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return vh;
}

function Action({ href, children }) {
  return (
    <a
      href={href}
      className="group flex items-center justify-between gap-10 w-full sm:w-[15.5rem] pb-3 border-b border-current text-[0.78rem] tracking-[0.08em] uppercase transition-opacity hover:opacity-70"
    >
      <span>{children}</span>
      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const videoRef = useRef(null);
  const vh = useViewportHeight();
  const { scrollY } = useScroll();
  // the pinned film is gone just before the next words reach it
  const filmOpacity = useTransform(scrollY, [vh * 0.02, vh * 0.27], [1, 0]);
  const footOpacity = useTransform(scrollY, [0, vh * 0.14], [1, 0]);
  useMotionValueEvent(filmOpacity, 'change', (v) => {
    const el = videoRef.current;
    if (!el) return;
    if (v <= 0.01 && !el.paused) el.pause();
    else if (v > 0.01 && el.paused) el.play().catch(() => {});
  });
  const up = (delay) =>
    reduced
      ? {}
      : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } };

  return (
    <section className="relative h-screen" style={{ color: WORDS }}>
      <motion.div style={{ opacity: filmOpacity }} className="fixed inset-0 z-0 overflow-hidden bg-black pointer-events-none">
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.15 }}
          className="absolute left-6 right-6 md:left-10 md:right-10 top-[max(40svh,19rem)] md:top-[max(44vh,24rem)] bottom-[9.5rem] md:bottom-[7.75rem] overflow-hidden"
        >
          <video
            ref={videoRef}
            src="/media/hero/sean.mp4"
            poster="/media/hero/sean.jpg"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover md:object-[50%_32%] contrast-[1.1] brightness-[0.9]"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute left-6 md:left-10 top-[7.5rem] md:top-[9.5rem] right-6">
          <motion.h1 {...up(0.45)} className="type-tight text-[2.7rem] md:text-[4.9vw] xl:text-[4.9rem]">
            Our story
          </motion.h1>
          <motion.div {...up(0.7)} className="mt-9 md:mt-10 flex flex-col sm:flex-row gap-5 sm:gap-6 pointer-events-auto">
            <Action href="#story">From the start</Action>
            <Action href="#podcast">In his own words</Action>
          </motion.div>
        </div>

        <motion.div style={{ opacity: footOpacity }} className="absolute inset-0">
          <motion.a
            {...up(0.95)}
            href="#started"
            aria-label="Scroll down"
            className="hidden md:grid absolute left-10 bottom-10 place-items-center w-9 h-9 rounded-full bg-white/[0.08] pointer-events-auto hover:bg-white/[0.16] transition-colors"
          >
            <ArrowDown size={15} strokeWidth={1.5} />
          </motion.a>
          <motion.p
            {...up(0.9)}
            className="absolute right-6 md:right-10 left-6 md:left-auto bottom-9 md:bottom-10 md:w-[17.5rem] text-[1rem] md:text-[1.02rem] leading-[1.38]"
          >
            One person, one idea. More than 250 self-employed experts. Seven brands, one group.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

// ── where it all started ──────────────────────────────────────────────
// The homepage's About block again: a small label, one sentence set large
// and stepped in, lighting up word by word, then a single hairline.
const STARTED =
  'This is Sean. He started his career in 1994 and has grown this business into a brand of more than 250 self-employed experts, each of them running a business of their own.';
const STARTED_WORDS = STARTED.split(' ');

function FillWord({ word, index, total, progress }) {
  const start = 0.08 + (index / total) * 0.5;
  const opacity = useTransform(progress, [start, start + 0.06], [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

function Started() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const restOpacity = useTransform(scrollYProgress, [0.5, 0.68], [0, 1]);
  const restY = useTransform(scrollYProgress, [0.5, 0.68], [18, 0]);
  const rule = useTransform(scrollYProgress, [0.42, 0.66], [0, 1]);

  return (
    <section id="started" ref={ref} className="relative h-[175vh]" style={{ color: WORDS }}>
      <div className={`sticky top-0 h-screen flex items-center ${PAD}`}>
        <div className="relative w-full">
          <h2 className="md:absolute md:left-0 md:top-[0.7vw] md:w-[7rem] mb-6 md:mb-0 !font-sans !tracking-[0.04em] text-[0.8rem] uppercase leading-[1.35] font-normal">
            Where it all started
          </h2>

          <div className="md:pl-[max(12vw,9.5rem)] md:pr-[2vw]">
            <p className="type-tight text-[1.8rem] md:text-[3.7vw] md:indent-[8vw] !leading-[1.02]">
              {STARTED_WORDS.map((w, i) => (
                <FillWord key={i} word={w} index={i} total={STARTED_WORDS.length} progress={scrollYProgress} />
              ))}
            </p>

            <motion.div style={{ scaleX: rule }} className="mt-[5vh] md:mt-[6vh] h-px bg-white/15 origin-left md:mr-[12vw]" />

            <motion.div
              style={{ opacity: restOpacity, y: restY }}
              className="mt-[4vh] md:mt-[6vh] flex justify-between gap-10 md:mr-[12vw] text-[0.8rem] tracking-[0.04em] uppercase leading-[1.35]"
            >
              <p>Since 1994</p>
              <p className="text-right">
                Sean Newman
                <br />
                CEO, The Experts Group
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sean, and the first office: two photographs of different sizes, set at
// different heights, with nothing boxing them in.
function StartedPhotos() {
  return (
    <section className={`relative ${PAD} pb-[10vh] md:pb-[14vh]`} style={{ color: WORDS }}>
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-10 items-start">
        <motion.figure {...rise(0)} className="col-span-9 md:col-span-4 md:col-start-2 md:mt-[22vh]">
          <img src="/media/office-placeholder.jpg" alt="The first office" loading="lazy" className={`${PHOTO} aspect-[3/2]`} />
          <figcaption className="mt-3 text-[0.72rem] tracking-[0.04em] uppercase" style={{ color: DIM }}>The first office</figcaption>
        </motion.figure>
        <motion.figure {...rise(0.12)} className="col-span-10 col-start-3 md:col-span-5 md:col-start-8">
          <img
            src="/media/sean.jpg"
            alt="Sean Newman"
            loading="lazy"
            style={{ objectPosition: '58% 30%' }}
            className={`${PHOTO} aspect-[4/5]`}
          />
          <figcaption className="mt-3 text-[0.72rem] tracking-[0.04em] uppercase" style={{ color: DIM }}>Sean Newman</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

// ── the timeline ──────────────────────────────────────────────────────
// Sean's story, as he told it to his son Tyler on their podcast. Every
// step is a full screen and the page settles on it. A thin pale line runs
// from stop to stop: it wanders down while you read, and as the page
// pings to the next screen it loops the loop and lands on the next mark.
const STEPS = [
  {
    mark: 'The first job',
    title: 'A wet Saturday in Northampton',
    body: 'He got the bus in and walked into every estate agent on the high street asking for a job. One was left: Taylor’s. The man who came down the stairs was Bob Butler, who had already turned him down in Daventry. He liked the determination. Start Monday.',
    quote: 'Get rid of that disco suit. Get rid of the white socks.',
  },
  {
    mark: 'The franchise',
    title: 'His name above the door',
    body: 'The owner offered him the business as a franchise: £500 a month, starting in month three, because Sean did not have £500. Soon he was outperforming the other offices. So he bought the building, bought out the franchise, and Newman Estate Agents opened in Rugby.',
  },
  {
    mark: '1997',
    title: 'Bigger premises, and a son',
    body: 'The grand opening on 1 January 1997 brought the Gladiators to Rugby. The queue closed the road and the police wanted it stopped. Tyler was born a week or two later.',
  },
  {
    mark: 'Today',
    title: 'The Experts Group',
    body: 'More than 250 people running businesses of their own, with the brand, the marketing and the tools behind them. Or, as Sean puts it, helping people be their own boss.',
    quote: 'If you want happiness, give happiness. The more you give, the more you get back.',
  },
];

const NODE = 11; // the dot on the line, px

// Where each stop sits on its screen, as percentages of the screen. The
// mark (dot and label) and the text live in different corners so the eye
// travels, and the line has somewhere to go between them.
const LAYOUTS = [
  { node: [0, 40], text: [48, 38], w: 46 },
  { node: [58, 52], text: [2, 46], w: 44 },
  { node: [16, 64], text: [50, 28], w: 44 },
  { node: [40, 42], text: [2, 64], w: 44 },
];
const MOBILE = { node: [0, 30], text: [0, 42], w: 100 };

function useIsDesktop() {
  const [is, setIs] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const on = (e) => setIs(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return is;
}

// settle the page on the nearest step once the scroll comes to rest
function useSnap(ref) {
  useEffect(() => {
    let lenis = null;
    let timer = null;
    let snapping = false;
    const onScroll = () => {
      clearTimeout(timer);
      if (snapping) return;
      timer = setTimeout(() => {
        const steps = [...(ref.current?.querySelectorAll('[data-step]') || [])];
        if (!steps.length) return;
        const y = window.scrollY;
        const tops = steps.map((el) => el.getBoundingClientRect().top + y);
        const inside = y > tops[0] - window.innerHeight * 0.5 && y < tops[tops.length - 1] + window.innerHeight * 0.5;
        if (!inside) return;
        const nearest = tops.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
        const d = Math.abs(nearest - y);
        if (d < 4 || d > window.innerHeight * 0.55) return;
        snapping = true;
        lenis.scrollTo(nearest, { duration: 0.75, onComplete: () => { snapping = false; } });
      }, 140);
    };
    // Lenis is created by the page after this effect runs, so wait for it
    const wait = setInterval(() => {
      if (!window.__lenis) return;
      clearInterval(wait);
      lenis = window.__lenis;
      lenis.on('scroll', onScroll);
    }, 50);
    return () => {
      clearInterval(wait);
      clearTimeout(timer);
      lenis?.off('scroll', onScroll);
    };
  }, [ref]);
}

// The line from one stop to the next: a wandering run most of the way,
// then a loop and a short drop onto the mark. Two paths, so the run can
// draw while you read and the loop can flash in as the page pings over.
function segment([x0, y0], [x1, y1], i) {
  const pts = [];
  const N = 48;
  const mx = x0 + (x1 - x0) * 0.55;
  const my = y0 + (y1 - y0) * 0.6;
  const dx = mx - x0;
  const dy = my - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len; // a unit normal, for the wobble
  const ny = dx / len;
  for (let k = 0; k <= N; k++) {
    const t = k / N;
    const e = t * t * (3 - 2 * t); // ease so it leaves and arrives softly
    const wob = Math.sin(t * Math.PI * 2.5 + i) * 26 * Math.sin(t * Math.PI);
    pts.push([x0 + dx * e + nx * wob, y0 + dy * e + ny * wob]);
  }
  const descent = 'M' + pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' L');

  // the loop, thrown to whichever side has the room. It starts exactly
  // where the run ends and keeps turning until it is pointing at the next
  // stop, then eases onto it, so there is never a kink.
  const side = x1 >= x0 ? 1 : -1;
  const r = 58 + (i % 3) * 16;
  const cx = mx + side * r;
  const cy = my;
  const target = [x1, y1];
  const loop = [];
  const step = (Math.PI * 2) / 72;
  const minTurn = Math.PI * 2 * (i % 2 === 0 ? 1 : 1.3);
  const maxTurn = minTurn + Math.PI * 1.6;
  for (let a = 0; a <= maxTurn; a += step) {
    const phi = Math.PI + side * a;
    const rr = r * (1 + 0.16 * Math.min(1, a / (Math.PI * 2)));
    const pt = [cx + side * rr * Math.cos(phi), cy - rr * Math.sin(phi)];
    loop.push(pt);
    if (a >= minTurn && loop.length > 1) {
      const prev = loop[loop.length - 2];
      const tx = pt[0] - prev[0];
      const ty = pt[1] - prev[1];
      const vx = target[0] - pt[0];
      const vy = target[1] - pt[1];
      const cos = (tx * vx + ty * vy) / ((Math.hypot(tx, ty) || 1) * (Math.hypot(vx, vy) || 1));
      if (cos > 0.985) break;
    }
  }
  // leave along the tangent and bend onto the stop
  const [lx, ly] = loop[loop.length - 1];
  const [px, py] = loop[loop.length - 2];
  const tl = Math.hypot(lx - px, ly - py) || 1;
  const dist = Math.hypot(x1 - lx, y1 - ly);
  const c1 = [lx + ((lx - px) / tl) * dist * 0.45, ly + ((ly - py) / tl) * dist * 0.45];
  const R = 20;
  for (let k = 1; k <= R; k++) {
    const t = k / R;
    const q = (a, b, c) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
    loop.push([q(lx, c1[0], x1), q(ly, c1[1], y1)]);
  }
  const swirl = 'M' + loop.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' L');
  return { descent, swirl };
}

function Timeline() {
  const ref = useRef(null);
  const desktop = useIsDesktop();
  const [active, setActive] = useState(-1);
  const [segs, setSegs] = useState([]);
  const pathRefs = useRef([]);
  const marks = useRef([]);
  const texts = useRef([]);
  useSnap(ref);

  // measure the dots and build the line between them, again on resize
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const build = () => {
      const box = el.getBoundingClientRect();
      const dots = [...el.querySelectorAll('[data-dot]')].map((d) => {
        const r = d.getBoundingClientRect();
        return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
      });
      setSegs(dots.slice(0, -1).map((p, i) => segment(p, dots[i + 1], i)));
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [desktop]);

  // size every dash to its path, then drive the drawing and the parallax
  // straight from the scroll position, with no React in the loop
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    pathRefs.current.forEach((pair) => {
      (pair || []).forEach((node) => {
        if (!node) return;
        const len = node.getTotalLength();
        node.dataset.len = len;
        node.style.strokeDasharray = len;
        node.style.strokeDashoffset = len;
      });
    });
    let raf = 0;
    const draw = () => {
      raf = 0;
      const steps = [...el.querySelectorAll('[data-step]')];
      if (steps.length < 2) return;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const tops = steps.map((st) => st.getBoundingClientRect().top + y);
      const gap = tops[1] - tops[0];
      const p = (y - tops[0]) / gap; // in screens, from the first stop
      pathRefs.current.forEach((pair, g) => {
        if (!pair) return;
        const u = Math.max(0, Math.min(1, p - g));
        const d = Math.min(1, u / 0.6);
        const w = Math.max(0, (u - 0.6) / 0.4);
        const [de, sw] = pair;
        if (de) de.style.strokeDashoffset = de.dataset.len * (1 - d);
        if (sw) sw.style.strokeDashoffset = sw.dataset.len * (1 - w);
      });
      // each stop rises to meet you and carries on up past you
      steps.forEach((st, i) => {
        const c = (tops[i] + st.offsetHeight / 2 - (y + vh / 2)) / vh; // 0 when centred
        const t = texts.current[i];
        const m = marks.current[i];
        if (t) {
          t.style.transform = `translateY(${(c * 220).toFixed(1)}px)`;
          t.style.opacity = Math.max(0, 1 - Math.abs(c) * 1.4).toFixed(3);
        }
        if (m) {
          m.style.transform = `translateY(${(c * 90).toFixed(1)}px)`;
          m.style.opacity = Math.max(0.15, 1 - Math.abs(c) * 1.2).toFixed(3);
        }
      });
      const i = Math.min(STEPS.length - 1, Math.floor(p + 0.45));
      setActive((prev) => (prev === i ? prev : i));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [segs]);

  // stable ref callbacks, so a re-render never touches the paths
  const pathRef = useMemo(
    () => STEPS.map((_, g) => [0, 1].map((which) => (node) => {
      if (!pathRefs.current[g]) pathRefs.current[g] = [null, null];
      pathRefs.current[g][which] = node;
    })),
    [],
  );

  return (
    <section id="story" className={`relative ${PAD}`} style={{ color: WORDS }}>
      {/* the way in: a small arrow under the year */}
      <div className="flex items-center gap-4 pt-6 md:pt-10">
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="grid place-items-center w-9 h-9 rounded-full bg-white/[0.08]"
        >
          <ArrowDown size={15} strokeWidth={1.5} />
        </motion.span>
        <span className="text-[0.78rem] tracking-[0.08em] uppercase" style={{ color: DIM }}>The story, from the start</span>
      </div>

      <div ref={ref} className="relative mt-6">
        {/* the line, drawn stop to stop */}
        <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" aria-hidden="true">
          {segs.map((sg, g) => (
            <g key={g} fill="none" stroke={WORDS} strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path ref={pathRef[g][0]} d={sg.descent} />
              <path ref={pathRef[g][1]} d={sg.swirl} />
            </g>
          ))}
        </svg>

        {STEPS.map((step, i) => {
          const on = i <= active;
          const L = desktop ? LAYOUTS[i % LAYOUTS.length] : MOBILE;
          return (
            <div key={step.mark} data-step className="relative min-h-screen overflow-visible">
              {/* the dot stays put: the line lands on it */}
              <motion.span
                data-dot
                animate={{ scale: on ? 1 : 0.6, backgroundColor: on ? WORDS : '#000000' }}
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute rounded-full border z-10"
                style={{ left: `${L.node[0]}%`, top: `${L.node[1]}%`, width: NODE, height: NODE, marginLeft: -NODE / 2, marginTop: -NODE / 2, borderColor: WORDS }}
              />

              {/* the mark, beside its dot */}
              <div
                ref={(n) => { marks.current[i] = n; }}
                className="absolute will-change-transform"
                style={{ left: `calc(${L.node[0]}% + 24px)`, top: `${L.node[1]}%`, transform: 'translateY(0)' }}
              >
                <p className="text-[0.8rem] tracking-[0.08em] uppercase leading-none -translate-y-1/2 whitespace-nowrap">
                  {step.mark}
                </p>
              </div>

              {/* the words, in their own corner */}
              <div
                ref={(n) => { texts.current[i] = n; }}
                className="absolute will-change-transform pl-12 md:pl-0"
                style={{ left: `${L.text[0]}%`, top: `${L.text[1]}%`, width: `${L.w}%` }}
              >
                <h3 className="type-tight text-[1.9rem] md:text-[3.1vw] !leading-[1.02]">
                  {step.title}
                </h3>
                <p className="mt-6 text-[1rem] md:text-[1.02rem] leading-[1.5] max-w-[30em]" style={{ color: DIM }}>
                  {step.body}
                </p>
                {step.quote && (
                  <p className="mt-6 font-script text-[1.5rem] md:text-[1.9rem] leading-[1.25]" style={{ color: PURPLE }}>
                    {step.quote}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ── the podcast ───────────────────────────────────────────────────────
// A still from the film in black and white until you press play; then the
// real thing, in its own colour.
const VIDEO = 'jaoYYrKQ3Mk';

function Podcast() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="podcast" className={`relative ${PAD} pt-[14vh] md:pt-[20vh]`} style={{ color: WORDS }}>
      <div className="grid grid-cols-12 gap-x-6 gap-y-8 items-end">
        <motion.div {...rise(0)} className="col-span-12 md:col-span-7">
          <p className="text-[0.8rem] tracking-[0.04em] uppercase">In his own words</p>
          <h2 className="mt-6 type-tight text-[2.4rem] md:text-[4.6vw]">Hear the whole story</h2>
        </motion.div>
        <motion.p {...rise(0.1)} className="col-span-12 md:col-span-4 md:col-start-9 text-[1rem] md:text-[1.02rem] leading-[1.38] md:pb-[0.6vw]">
          Two hours with Sean and his son Tyler: the family, the first job, the crash,
          the business, and what he wants to leave behind.
        </motion.p>
      </div>

      <motion.div {...rise(0.15)} className="mt-10 md:mt-14">
        <div className="relative w-full aspect-video overflow-hidden bg-[#0a0a0a]">
          {playing ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${VIDEO}?autoplay=1`}
              title="Sean Newman in conversation with his son Tyler"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play: Sean Newman in conversation with his son Tyler"
              className="group absolute inset-0 w-full h-full cursor-pointer"
            >
              <img
                src={`https://i.ytimg.com/vi/${VIDEO}/maxresdefault.jpg`}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-[1.06] brightness-[0.72] transition-[filter] duration-500 group-hover:brightness-[0.86]"
              />
              <span className="absolute left-6 bottom-6 md:left-10 md:bottom-10 flex items-center gap-4 text-[0.78rem] tracking-[0.08em] uppercase" style={{ color: WORDS }}>
                <span className="grid place-items-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/[0.14] backdrop-blur-sm transition-colors group-hover:bg-white/[0.26]">
                  <Play size={16} strokeWidth={1.5} className="translate-x-[1px]" />
                </span>
                Play the conversation
              </span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}

// ── the people and the brands ─────────────────────────────────────────
// Two chapters, laid out as mirror images so the page never repeats itself:
// one leads with the words and puts the big picture on the right, the other
// leads with the picture.
const CHAPTERS = [
  {
    key: 'stories',
    heading: 'Their stories',
    big: { src: '/media/z63-5220.jpg', alt: 'The people of The Experts Group', pos: 'center', ratio: 'aspect-[3/2]' },
    small: { src: '/media/eass-63.jpg', alt: '', pos: 'center', ratio: 'aspect-[4/5]' },
    copy: 'Every person in the Group has a version of the same story: a moment where staying put stopped making sense. Some left branch management. Some left a desk they had sat at for a decade. Some had never worked for themselves for a single day before they did.',
  },
  {
    key: 'brands',
    heading: 'Seven brands',
    flip: true,
    big: { src: '/media/bbs-239.jpg', alt: '', pos: 'center', ratio: 'aspect-[4/5]' },
    small: { src: '/media/tpe-1.jpg', alt: '', pos: 'center', ratio: 'aspect-[3/2]' },
    copy: 'Specialists across estate agency, lettings, mortgages, auctions, commercial property and marketing, each brand led by someone who has made that discipline their life’s work. They share the technology and the community, but not a script.',
  },
];

function Chapter({ chapter }) {
  const { flip } = chapter;
  const words = (
    <div className={flip ? 'col-span-12 md:col-span-5 md:col-start-8 md:pt-[12vh]' : 'col-span-12 md:col-span-5'}>
      <motion.h2 {...rise(0)} className="type-tight text-[2.4rem] md:text-[4.6vw]">
        {chapter.heading}
      </motion.h2>
      <motion.p {...rise(0.08)} className="mt-7 md:mt-9 text-[1rem] md:text-[1.02rem] leading-[1.5] max-w-[27em]">
        {chapter.copy}
      </motion.p>
      <motion.div {...rise(0.16)} className={`mt-12 md:mt-[12vh] w-[58%] md:w-[52%] ${flip ? '' : 'ml-auto md:mr-[8%]'}`}>
        <img src={chapter.small.src} alt={chapter.small.alt} loading="lazy" style={{ objectPosition: chapter.small.pos }} className={`${PHOTO} ${chapter.small.ratio}`} />
      </motion.div>
    </div>
  );
  const picture = (
    <motion.div {...rise(0.05)} className={flip ? 'col-span-12 md:col-span-6' : 'col-span-12 md:col-span-6 md:col-start-7 md:mt-[9vh]'}>
      <img src={chapter.big.src} alt={chapter.big.alt} loading="lazy" style={{ objectPosition: chapter.big.pos }} className={`${PHOTO} ${chapter.big.ratio}`} />
    </motion.div>
  );
  return (
    <section className={`relative ${PAD} pt-[14vh] md:pt-[22vh]`} style={{ color: WORDS }}>
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-10 items-start">
        {flip ? <>{picture}{words}</> : <>{words}{picture}</>}
      </div>
    </section>
  );
}

export default function About() {
  useLenis();
  // black behind the page and a dark scrollbar while it is up
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);
  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip">
      <div className="grain" aria-hidden />
      <ExperienceNav />
      <Hero />
      <Started />
      <StartedPhotos />
      <Timeline />
      <Podcast />
      {CHAPTERS.map((c) => (
        <Chapter key={c.key} chapter={c} />
      ))}
      <FinalCta />
      <HomeFooter />
    </div>
  );
}
