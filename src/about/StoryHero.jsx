import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE } from '../experience/motion';

// The opening of Our Story: the whole story as one sentence, with the
// pictures set into the line, in colour, beside the words they belong to. The quiet
// words sit back, the three facts come forward.

const WORDS = '#D8D8D8';
const QUIET = 'rgba(216,216,216,0.42)';
const PAD = 'px-6 md:px-10';

function Action({ href, children }) {
  return (
    <a
      href={href}
      className="group flex items-center justify-between gap-10 w-full sm:w-[15.5rem] pb-3 border-b border-current text-[0.78rem] tracking-[0.08em] uppercase transition-colors duration-300 hover:text-[#9565FF]"
    >
      <span>{children}</span>
      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

// A picture set into the line. It opens from its middle as the words reach
// it, drifts slowly so it is never still, and widens a little under the
// pointer.
function Pill({ src, film, pos = '50% 30%', delay }) {
  const reduced = useReducedMotion();
  const fill = 'absolute inset-0 w-full h-full object-cover';
  return (
    <motion.span
      aria-hidden="true"
      className="group/pill relative inline-block align-middle top-[-0.07em] mx-[0.12em] h-[0.8em] w-[1.75em] md:hover:w-[2.4em] overflow-hidden rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      initial={reduced ? false : { clipPath: 'inset(0% 50% 0% 50% round 999px)', opacity: 0 }}
      animate={{ clipPath: 'inset(0% 0% 0% 0% round 999px)', opacity: 1 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {film ? (
        <video src={film} poster={src} autoPlay muted loop playsInline className={fill} />
      ) : (
        <motion.img
          src={src}
          alt=""
          style={{ objectPosition: pos }}
          className={fill}
          animate={reduced ? undefined : { scale: [1.04, 1.16, 1.04] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </motion.span>
  );
}

// The sentence, line by line. From tablet up each line is held whole so it
// always breaks in the same places; on a phone it simply runs on and wraps.
const LINES = [
  [
    { t: 'It started with', quiet: true },
    { pill: { src: '/media/sean.jpg', pos: '60% 28%' } },
    { t: 'one person', accent: true },
  ],
  [
    { t: 'in 1994.', quiet: true },
    { t: 'Today it is', quiet: true },
    { pill: { src: '/media/hero/sean.jpg', film: '/media/hero/sean.mp4' } },
  ],
  [
    { t: 'more than 250 of us,' },
    { t: 'across', quiet: true },
    { pill: { src: '/media/z63-5220.jpg', pos: '50% 40%' } },
  ],
  [{ t: 'seven brands.' }],
];

export default function StoryHero() {
  const reduced = useReducedMotion();
  const rise = (delay) =>
    reduced ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } };
  let beat = 0;
  return (
    <section className="relative min-h-[100svh] flex flex-col overflow-hidden" style={{ color: WORDS }}>
      <div className={`${PAD} flex-1 flex items-center pt-[7.25rem] pb-10`}>
        <h1
          className="type-tight text-[clamp(1.9rem,9.8vw,2.45rem)] md:text-[clamp(2.9rem,min(6.4vw,11.5svh),8.5rem)]"
          style={{ lineHeight: 1.13 }}
        >
          {LINES.map((line, l) => (
            <span key={l} className="md:block md:whitespace-nowrap">
              {line.map((run, r) => {
                const delay = 0.35 + beat++ * 0.11;
                return (
                  <React.Fragment key={r}>
                    {run.pill ? (
                      <Pill {...run.pill} delay={delay} />
                    ) : (
                      <motion.span
                        className="inline-block"
                        style={run.accent ? { color: '#9565FF' } : run.quiet ? { color: QUIET } : undefined}
                        initial={reduced ? false : { opacity: 0, y: '0.35em' }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay }}
                      >
                        {run.t}
                      </motion.span>
                    )}{' '}
                  </React.Fragment>
                );
              })}
            </span>
          ))}
        </h1>
      </div>

      <div className={`${PAD} pb-9 md:pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8`}>
        <motion.div {...rise(1.5)} className="flex flex-col gap-5">
          <Action href="#story">From the start</Action>
          <Action href="#podcast">In his own words</Action>
        </motion.div>
        <motion.p {...rise(1.55)} className="md:w-[17.5rem] text-[1rem] md:text-[1.02rem] leading-[1.38] md:text-justify">
          Self-employed experts across property, lettings, mortgages, auctions, commercial and marketing.
        </motion.p>
      </div>
    </section>
  );
}
