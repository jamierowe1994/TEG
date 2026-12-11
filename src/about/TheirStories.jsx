import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../experience/motion';

// "Their stories": one thought, alone in the middle of the page. Move
// anywhere outside the words and the people turn up where you are, one
// after another, each a different face until everyone has been seen. The
// words themselves are never covered: nothing appears over them, and a
// picture that would touch them is pushed clear. On a phone, where there
// is no pointer, the people come and go above and below the words.

const WORDS = '#D8D8D8';
const PAD = 'px-6 md:px-10';

// one picture per person, all cut to the same 4:5
const PEOPLE = Array.from({ length: 24 }, (_, i) => `/media/stories/s${String(i + 1).padStart(2, '0')}.jpg`);

const GAP = 28; // clear space kept around the words
const STEP = 120; // how far the pointer travels between pictures
const LIFE = 1150; // how long a picture stays, with a pointer
const MOST = 6; // the most pictures up at once
const BEAT = 850; // phone: time between pictures
const LIFE_AUTO = 1650; // phone: how long each one stays
const FADE = 380; // how long a picture takes to leave

const shuffle = (a) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.9, ease: EASE, delay },
});

export default function TheirStories() {
  const reduce = useReducedMotion();
  const section = useRef(null);
  const words = useRef(null);
  const [shown, setShown] = useState([]);

  useEffect(() => {
    if (reduce) return undefined;
    const el = section.current;
    const box = words.current;
    if (!el || !box) return undefined;

    let deck = [];
    let up = []; // who is on the page now
    let count = 0;
    let last = null; // where the last picture was dropped
    let pointer = null; // the pointer, in the window
    let flip = 0;
    let beat = null;
    const timers = new Set();

    // the next person: nobody comes round twice until everyone has been
    const next = () => {
      if (!deck.length) {
        deck = shuffle(PEOPLE);
        if (up.some((u) => u.src === deck[deck.length - 1])) deck.reverse();
      }
      return deck.pop();
    };

    const later = (fn, ms) => {
      const t = setTimeout(() => { timers.delete(t); fn(); }, ms);
      timers.add(t);
    };

    // a picture leaves by fading, then is taken off the page
    const leave = (key) => {
      if (!up.some((u) => u.key === key)) return;
      up = up.filter((u) => u.key !== key);
      setShown((now) => now.map((s) => (s.key === key ? { ...s, out: true } : s)));
      later(() => setShown((now) => now.filter((s) => s.key !== key)), FADE + 40);
    };

    const drop = (x, y, w, life) => {
      count += 1;
      const tile = { key: count, src: next(), x, y, w, out: false };
      up = [...up, tile];
      setShown((now) => [...now, tile]);
      if (up.length > MOST) leave(up[0].key);
      later(() => leave(tile.key), life);
    };

    const measure = () => {
      const s = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      const w = Math.round(Math.min(240, Math.max(132, s.width * 0.155)));
      return {
        s,
        w,
        h: w * 1.25,
        // the words, in the section's own space, with clear space around
        l: b.left - s.left - GAP,
        r: b.right - s.left + GAP,
        t: b.top - s.top - GAP,
        b: b.bottom - s.top + GAP,
      };
    };

    // with a pointer: a picture where you are, unless you are on the words
    const follow = () => {
      if (!pointer) return;
      const m = measure();
      const px = pointer.x - m.s.left;
      const py = pointer.y - m.s.top;
      if (px < 0 || py < 0 || px > m.s.width || py > m.s.height) return;
      if (px > m.l && px < m.r && py > m.t && py < m.b) { last = null; return; }
      if (last && Math.hypot(px - last.x, py - last.y) < STEP) return;
      last = { x: px, y: py };

      let x = px - m.w / 2;
      let y = py - m.h / 2;
      // touching the words: push it clear, the shorter way
      if (x < m.r && x + m.w > m.l && y < m.b && y + m.h > m.t) {
        const dx = px <= m.l ? m.l - (x + m.w) : px >= m.r ? m.r - x : null;
        const dy = py <= m.t ? m.t - (y + m.h) : py >= m.b ? m.b - y : null;
        if (dx !== null && (dy === null || Math.abs(dx) <= Math.abs(dy))) x += dx;
        else if (dy !== null) y += dy;
      }
      x = Math.max(8, Math.min(m.s.width - m.w - 8, x));
      drop(x, y, m.w, LIFE);
    };

    // without one: above the words, then below, left then right
    const auto = () => {
      const m = measure();
      if (m.s.bottom < m.s.height * 0.35 || m.s.top > window.innerHeight * 0.65) return;
      const side = 16;
      const bands = [
        [84, m.t - m.h],
        [m.b, m.s.height - m.h - 24],
      ].filter(([a, z]) => z - a >= 0);
      if (!bands.length) return;
      flip += 1;
      const [a, z] = bands[flip % bands.length];
      const room = Math.max(0, m.s.width - m.w - side * 2);
      const half = Math.floor(flip / bands.length) % 2;
      const x = side + (half ? room / 2 : 0) + Math.random() * (room / 2);
      drop(x, a + Math.random() * (z - a), m.w, LIFE_AUTO);
    };

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 768;

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      pointer = { x: e.clientX, y: e.clientY };
      follow();
    };
    const onLeave = () => { pointer = null; last = null; };

    // fetch the pictures a screen before they are needed
    const warm = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      PEOPLE.forEach((src) => { const i = new Image(); i.src = src; });
      warm.disconnect();
    }, { rootMargin: '100% 0px' });
    warm.observe(el);

    if (fine) {
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      window.addEventListener('scroll', follow, { passive: true });
    } else {
      beat = setInterval(auto, BEAT);
    }

    return () => {
      warm.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', follow);
      if (beat) clearInterval(beat);
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <section
      ref={section}
      className={`relative overflow-hidden ${PAD} min-h-[100svh] flex items-center justify-center py-[16vh]`}
      style={{ color: WORDS }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {shown.map((s) => (
          <img
            key={s.key}
            src={s.src}
            alt=""
            draggable={false}
            className={`story-face absolute object-cover select-none${s.out ? ' is-out' : ''}`}
            style={{ width: s.w, height: s.w * 1.25, left: s.x, top: s.y }}
          />
        ))}
      </div>

      <div ref={words} className="relative z-10 w-fit max-w-full text-center">
        <motion.h2 {...rise(0)} className="type-tight whitespace-nowrap text-[clamp(2.6rem,12vw,3.6rem)] md:text-[clamp(3.8rem,7vw,8rem)]">
          Their stories
        </motion.h2>
        <motion.p {...rise(0.1)} className="mt-6 md:mt-8 w-0 min-w-full text-[1rem] md:text-[clamp(1.05rem,1.25vw,1.4rem)] leading-[1.45]">
          Every person in the Group has a version of the same story: a moment where staying put stopped making sense.
          Some left branch management. Some left a desk they had sat at for a decade. Some had never worked for
          themselves for a single day before they did.
        </motion.p>
      </div>
    </section>
  );
}
