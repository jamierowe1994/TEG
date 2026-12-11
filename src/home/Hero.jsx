import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { EASE } from '../experience/motion';

// The opening. The words sit tight in the top left on clean black, two quiet
// actions beneath them, and a line of plain talk in the bottom right. Between
// them runs a wide band of film from the Success Summit, in black and white,
// cut as one reel: every shot dissolves into the next, nothing snaps.
//
// The film does not scroll. It is pinned to the window, so the words leave
// and the next section arrives over a picture that stays where it is and
// fades to black as you go.
//
// The opening is sized to the window, not to fixed numbers: the headline
// grows with the screen (width and height both), and the film always starts
// the same measured distance under the two actions, so a tall monitor does
// not open a hole between the words and the picture.

const FILM = '/media/hero/room.mp4';
const POSTER = '/media/hero/room.jpg';

// the light grey the words are set in
const WORDS = '#D8D8D8';

// where the words end, measured, so the film can start just beneath them
function useFoot(ref) {
  const [foot, setFoot] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const read = () => setFoot(Math.round(el.offsetTop + el.offsetHeight));
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    window.addEventListener('resize', read);
    return () => { ro.disconnect(); window.removeEventListener('resize', read); };
  }, [ref]);
  return foot;
}

function useViewportHeight() {
  const [vh, setVh] = useState(() => window.innerHeight);
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return vh;
}

export default function Hero() {
  const reduced = useReducedMotion();
  const videoRef = useRef(null);
  const copyRef = useRef(null);
  const foot = useFoot(copyRef);
  const vh = useViewportHeight();

  // the pinned film is gone just before the next section's words reach it
  const { scrollY } = useScroll();
  const filmOpacity = useTransform(scrollY, [vh * 0.02, vh * 0.27], [1, 0]);
  // the foot of the hero lets go first, so it never rides up over the film
  const footOpacity = useTransform(scrollY, [0, vh * 0.14], [1, 0]);
  // no point decoding a film nobody can see
  useMotionValueEvent(filmOpacity, 'change', (v) => {
    const el = videoRef.current;
    if (!el) return;
    if (v <= 0.01 && !el.paused) el.pause();
    else if (v > 0.01 && el.paused) el.play().catch(() => {});
  });

  return (
    <section className="relative h-screen text-white">
      {/* the pinned picture */}
      <motion.div
        style={{ opacity: filmOpacity }}
        className="fixed inset-0 z-0 overflow-hidden bg-black pointer-events-none"
      >
        {/* the band: under the headline and its actions, above the plain
            talk. It comes up out of the black, it never snaps on. */}
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.15 }}
          style={foot ? { top: `calc(${foot}px + var(--hero-gap))` } : undefined}
          className="absolute left-6 right-6 md:left-10 md:right-10 top-[max(46svh,23rem)] md:top-[max(49vh,27.5rem)] bottom-[8rem] md:bottom-[7.75rem] overflow-hidden [--hero-gap:clamp(3.5rem,7.5svh,5rem)] md:[--hero-gap:clamp(4.5rem,10svh,8rem)]"
        >
          <video
            ref={videoRef}
            src={FILM}
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover md:object-[50%_30%] contrast-[1.1] brightness-[0.9]"
          />
        </motion.div>
      </motion.div>

      <HeroCopy animated={!reduced} leave={footOpacity} copyRef={copyRef} />
    </section>
  );
}

function Action({ to, href, children }) {
  const cls =
    'group flex items-center justify-between gap-10 w-full sm:w-[15.5rem] pb-3 border-b border-current text-[0.78rem] tracking-[0.08em] uppercase transition-colors duration-300 hover:text-[#9565FF]';
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return to ? (
    <Link to={to} className={cls}>{inner}</Link>
  ) : (
    <a href={href} className={cls}>{inner}</a>
  );
}

function HeroCopy({ animated = false, leave, copyRef }) {
  const rise = (delay) =>
    animated
      ? {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: EASE, delay },
        }
      : {};
  const start = animated ? 0.55 : 0;
  return (
    <div className="absolute inset-0 z-20 pointer-events-none" style={{ color: WORDS }}>
      {/* top left: the line, and two quiet actions */}
      <div ref={copyRef} className="absolute left-6 md:left-10 top-[7.5rem] md:top-[9.5rem] right-6">
        <motion.h1
          {...rise(start)}
          className="type-tight text-[2.7rem] md:text-[clamp(3.2rem,min(4.9vw,8svh),7rem)]"
        >
          Let&rsquo;s do something
          <br />
          <span className="font-brittany tracking-normal text-[1.25em] align-middle mr-[0.22em] text-[#B78AF7]">
            {'Brave'.split('').map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={animated ? { clipPath: 'inset(-60% 100% -40% -10%)', opacity: 0 } : false}
                animate={{ clipPath: 'inset(-60% -20% -40% -10%)', opacity: 1 }}
                transition={{ duration: 0.32, ease: 'easeInOut', delay: start + 0.25 + i * 0.34 }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          together.
        </motion.h1>
        <motion.div
          {...rise(start + 0.3)}
          className="mt-9 md:mt-10 flex flex-col sm:flex-row gap-5 sm:gap-6 pointer-events-auto"
        >
          <Action to="/partnership">Join the group</Action>
          <Action href="#brands">Explore our brands</Action>
        </motion.div>
      </div>

      {/* bottom: a way down on the left, the plain talk on the right */}
      <motion.div style={{ opacity: leave }} className="absolute inset-0">
      <motion.a
        {...rise(start + 0.5)}
        href="#brands"
        aria-label="Scroll down"
        className="hidden md:grid absolute left-10 bottom-10 place-items-center w-9 h-9 rounded-full bg-white/[0.08] pointer-events-auto hover:bg-white/[0.16] transition-colors"
      >
        <ArrowDown size={15} strokeWidth={1.5} />
      </motion.a>
      <motion.p
        {...rise(start + 0.45)}
        className="absolute right-6 md:right-10 left-6 md:left-auto bottom-9 md:bottom-10 md:w-[17.5rem] text-[1rem] md:text-[1.02rem] leading-[1.38] md:text-justify"
      >
        Leave the 9-to-5 and build a business of your own, backed by 250+
        experts who already have.
      </motion.p>
      </motion.div>
    </div>
  );
}
