import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { EASE } from '../experience/motion';

// Three things we take seriously. Set like the sections around it: a small
// label, the three words centred on one line, a wide film below and the
// words' meaning centred under that. The lit word is the film that is
// playing; when a film ends the next word takes over. Health also carries
// four people, as plain names: choose one and the film gives way to them
// and their story. Happiness carries the top performers trip the same way:
// its film is a cut of the whole trip, and each part of it can be chosen
// by name.

const THINGS = [
  {
    key: 'health',
    label: 'Health',
    // the film was shot upright, so it has two cuts, each reframed shot by
    // shot to keep its subject centred (whole body at the finish line, the
    // golfer in the middle): a wide one for the wide panel, a 4:5 for phones
    video: '/media/health-tall.mp4',
    poster: '/media/health-tall.jpg',
    wide: '/media/health-wide.mp4',
    widePoster: '/media/health-wide.jpg',
    pos: 'center',
    blurb:
      'Success is not just the P&L. When you run your own diary, training runs, school pick-ups and actual lunch breaks fit inside it.',
  },
  {
    key: 'wealth',
    label: 'Wealth',
    video: '/media/film-awards-reel.mp4',
    poster: '/media/poster-awards.jpg',
    pos: 'center',
    blurb: 'Better money than employment ever paid, earned on your own name and celebrated loudly when it lands.',
  },
  {
    key: 'happiness',
    label: 'Happiness',
    // cut from the Top Performers Trip 2026 film: a wide one, and a 4:5
    // taken from its middle for phones
    video: '/media/happiness-reel-tall.mp4',
    poster: '/media/happiness-reel-tall.jpg',
    wide: '/media/happiness-reel.mp4',
    widePoster: '/media/happiness-reel.jpg',
    pos: 'center',
    blurb: 'The unscientific measure that matters most. If the work is not making life better, what is it for?',
  },
];

const PEOPLE = [
  {
    key: 'sean',
    name: 'Sean',
    video: '/media/health-clip.mp4',
    role: 'Founder, The Recruitment Experts',
    story:
      'Sean loves a bit of last-minute spontaneity, so naturally he entered an Ironman with less than three months to train. As all good things do, it started with a poor decision. This was his third time crossing the line at Frankfurt, and the second time doing it alongside his son, Tyler.',
  },
  {
    key: 'lee',
    name: 'Lee',
    src: '/media/health-medal.jpg',
    role: 'Managing Director, Fine & Country Midlands',
    story:
      'Lee describes his marathon pace as a leisurely stroll, which the finish photos generously support. What he actually does is keep signing up for harder and harder challenges, and keep finishing them. We wish him luck. Break a leg, Lee. Not literally.',
  },
  {
    key: 'gareth',
    name: 'Gareth',
    pair: ['/media/gareth-1.jpg', '/media/gareth-2.jpg'],
    role: 'Managing Director, The Mortgage Experts',
    story:
      'Gareth is an avid rugby player and runs The Mortgage Experts. In 2024 he decided enough was enough and set out to lose more than 30kg. He set the task, he did the work, and he got there. He looks fantastic, and he knows it.',
  },
  {
    key: 'james',
    name: 'James',
    video: '/media/james-walk.mp4',
    role: 'Managing Director, The Recruitment Experts',
    story:
      'James loves to challenge himself with long-distance events. Here he is making his way up a very mild hill, visibly struggling. In September 2025, after nineteen weeks of training, he ran 100km in one go and completed an ultra marathon. Well done, James.',
  },
];

// The trip, part by part. Each is a clip that fills the panel, with a line
// about it underneath.
const TRIP = 'Top Performers Trip, Dubai 2026';
const MOMENTS = [
  { key: 'water', name: 'On the water', story: 'A day on a yacht off the coast, and straight into the sea.' },
  { key: 'zipline', name: 'The zip line', story: 'Head first across the marina as the light went.' },
  { key: 'jetskis', name: 'Jet skis', story: 'Day two started on the water again, a little faster.' },
  { key: 'beach', name: 'The beach club', story: 'Then an afternoon doing very little, together.' },
  { key: 'dunes', name: 'The dunes', story: 'Day three in the desert: up the dunes on foot, then over them by buggy.' },
  { key: 'camels', name: 'Camels and fire', story: 'Camels, dinner in the desert and a fire show after dark.' },
  { key: 'waterpark', name: 'The water park', story: 'Slides, tubes and nobody acting their age.' },
  { key: 'dinner', name: 'Dinner at the fountains', story: 'A long table by the fountains, under the Burj Khalifa.' },
].map((m) => ({ ...m, cover: true, title: m.name, role: TRIP, video: `/media/happiness/${m.key}.mp4` }));

// the shared behaviour: which word is lit, which person is open, and the
// films only playing while on screen, moving to the next word when one ends
function useThings() {
  const stageRef = useRef(null);
  const videoRefs = useRef({});
  const [activeKey, setActiveKey] = useState('health');
  const [inView, setInView] = useState(false);
  const [person, setPerson] = useState(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.3), {
      threshold: [0, 0.3, 0.6],
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([key, v]) => {
      if (!v) return;
      if (inView && key === activeKey && !person) v.play().catch(() => {});
      else v.pause();
    });
  }, [activeKey, inView, person]);

  const choose = (key) => {
    setPerson(null);
    const v = videoRefs.current[key];
    if (v) v.currentTime = 0;
    setActiveKey(key);
  };
  const next = (key) => {
    const i = THINGS.findIndex((t) => t.key === key);
    choose(THINGS[(i + 1) % THINGS.length].key);
  };
  const active = THINGS.find((t) => t.key === activeKey);
  const who = person ? [...PEOPLE, ...MOMENTS].find((p) => p.key === person) : null;
  return { stageRef, videoRefs, activeKey, active, who, person, setPerson, choose, next };
}

// wide screens get the wide cut where a film has one
const isWide = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches;

function Film({ t, s, className = '' }) {
  const [wide] = useState(isWide);
  const useWide = wide && t.wide;
  return (
    <video
      ref={(el) => (s.videoRefs.current[t.key] = el)}
      src={useWide ? t.wide : t.video}
      poster={useWide ? t.widePoster : t.poster}
      muted
      playsInline
      preload="metadata"
      onEnded={() => s.next(t.key)}
      style={{ objectPosition: useWide ? 'center' : t.pos }}
      className={`absolute inset-0 w-full h-full object-cover grayscale contrast-125 ${className}`}
    />
  );
}

// People were shot upright, so they are shown whole, centred in the panel,
// over a soft, dark, blurred copy of the same picture that fills the rest
function PersonMedia({ who, className = '' }) {
  // a part of the trip was shot wide: it simply fills the panel, treated
  // like the films
  if (who.cover) {
    return (
      <motion.div
        key={who.key}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
        className={`absolute inset-0 overflow-hidden bg-black ${className}`}
      >
        <video
          src={who.video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-[0.85]"
        />
      </motion.div>
    );
  }
  const media = (fill) => {
    const cls = fill
      ? 'absolute inset-0 w-full h-full object-cover grayscale blur-2xl brightness-[0.45] scale-110'
      : 'h-full w-auto max-w-none grayscale';
    if (who.pair) {
      return fill ? (
        <img src={who.pair[0]} alt="" className={cls} />
      ) : (
        <span className="flex h-full">
          {who.pair.map((src) => (
            <img key={src} src={src} alt="" className={cls} />
          ))}
        </span>
      );
    }
    if (who.video) return <video src={who.video} autoPlay muted loop playsInline className={cls} />;
    return <img src={who.src} alt={fill ? '' : who.name} className={cls} />;
  };
  return (
    <motion.div
      key={who.key}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className={`absolute inset-0 overflow-hidden bg-black ${className}`}
    >
      {media(true)}
      <span className="absolute inset-0 flex justify-center">{media(false)}</span>
    </motion.div>
  );
}

// what the lit word means, or the story of the person chosen
function Story({ s, center = false, big = true }) {
  const { who, active } = s;
  return (
    <AnimatePresence mode="wait">
      {who ? (
        <motion.div
          key={who.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="font-brittany text-4xl md:text-5xl text-[#B78AF7] leading-none">{who.title || `Meet ${who.name}`}</p>
          <p className="mt-3 text-white/45 font-light text-sm">{who.role}</p>
          <p className="mt-5 text-white/75 font-light leading-relaxed">{who.story}</p>
          <button
            type="button"
            onClick={() => s.setPerson(null)}
            className="link-quiet mt-6 inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={15} strokeWidth={1.5} /> Back to the film
          </button>
        </motion.div>
      ) : (
        <motion.div
          key={active.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className={`text-white/75 font-light leading-[1.55] ${big ? 'text-lg md:text-[1.25rem]' : 'text-base md:text-[1.1rem]'}`}>
            {active.blurb}
          </p>
          {active.key === 'health' && (
            <p className={`mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 font-light ${center ? 'justify-center' : ''}`}>
              <span className="text-white/35">Their stories</span>
              {PEOPLE.map((p) => (
                <button key={p.key} type="button" onClick={() => s.setPerson(p.key)} className="link-quiet cursor-pointer">
                  {p.name}
                </button>
              ))}
            </p>
          )}
          {active.key === 'happiness' && (
            <p className={`mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 font-light ${center ? 'justify-center' : ''}`}>
              <span className="text-white/35">The top performers trip</span>
              {MOMENTS.map((m) => (
                <button key={m.key} type="button" onClick={() => s.setPerson(m.key)} className="link-quiet cursor-pointer">
                  {m.name}
                </button>
              ))}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Words({ s, className = '' }) {
  return THINGS.map((t) => (
    <button
      key={t.key}
      type="button"
      onClick={() => s.choose(t.key)}
      className={`type-quiet transition-colors duration-700 cursor-pointer ${className} ${
        s.activeKey === t.key ? 'text-white' : 'text-white/25 hover:text-white/55'
      }`}
    >
      {t.label.toLowerCase()}<span className="text-[#9565FF]">.</span>
    </button>
  ));
}

const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-15%' },
  transition: { duration: 1.1, ease: EASE },
};

/* ── the section ───────────────────────────────────────────────────── */

export default function ThreeThings() {
  const s = useThings();
  return (
    <section className="relative bg-black text-white py-[14vh] md:py-[18vh]">
      <motion.div {...rise} className="px-6 text-center">
        <h2 className="font-light text-white/45 text-base md:text-lg">Three things we take seriously</h2>
        <div className="mt-5 flex flex-wrap justify-center gap-x-[0.3em] text-[2.5rem] sm:text-[3.6rem] md:text-[5rem] lg:text-[5.8rem] leading-[1.02]">
          <Words s={s} />
        </div>
      </motion.div>

      <motion.div {...rise} className="mt-10 md:mt-14 px-3 sm:px-5 md:px-7">
        <div ref={s.stageRef} className="relative w-full aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9] overflow-hidden bg-[#0a0a0a]">
          {THINGS.map((t) => (
            <Film
              key={t.key}
              t={t}
              s={s}
              className={`brightness-[0.85] transition-opacity duration-1000 ${s.activeKey === t.key && !s.who ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <AnimatePresence>{s.who && <PersonMedia who={s.who} />}</AnimatePresence>
        </div>
      </motion.div>

      <div className="mt-10 md:mt-12 px-6 mx-auto max-w-[34em] text-center min-h-[13rem]">
        <Story s={s} center />
      </div>
    </section>
  );
}
