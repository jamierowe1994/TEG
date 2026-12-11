import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { EASE } from '../experience/motion';

// The story, told sideways. The section holds the window still while you
// scroll, and the scroll carries a row of full-screen panels across it, one
// chapter each. Every chapter after the first is set the same way: its
// name on the left, the telling of it on the right, and a picture across
// the top where there is one. The last panel does not stop: it is pulled
// slowly off the left edge, and its hard black edge uncovers the podcast,
// Sean in conversation with his son Tyler, in colour. From there the page
// carries on down.
//
// To add a chapter, add it to CHAPTERS: the row, the counter and the scroll
// length all follow.
//
// With reduced motion there is no sideways travel: the panels are simply
// stacked, and the podcast follows them.

const WORDS = '#D8D8D8';
const DIM = 'rgba(216,216,216,0.62)';
const TELL = 'rgba(216,216,216,0.76)';
const PAD = 'px-6 md:px-10';
const BW = 'grayscale contrast-[1.06] brightness-[0.92]';

const VIDEO = 'jaoYYrKQ3Mk';

const CHAPTERS = [
  {
    mark: 'The first job',
    title: 'A wet Saturday in Northampton',
    body: 'He got the bus in and walked into every estate agent on the high street asking for a job. One was left: Taylor’s. The man who came down the stairs was Bob Butler, who had already turned him down in Daventry. He liked the determination. Start Monday.',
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
    photo: { src: '/media/z63-0884.jpg', alt: 'The people of The Experts Group', pos: '50% 62%' },
  },
];

const N = CHAPTERS.length + 1; // panels: the opening, then the chapters
const SLOW = 1.7; // screens of scroll the last panel takes to leave
const HOLD = 0.5; // screens the podcast is held for once it is uncovered
const RUN = N - 1 + SLOW + HOLD; // screens of scroll in all

const LABEL = 'text-[0.72rem] md:text-[0.78rem] tracking-[0.08em] uppercase';
const SHORT = '[@media(max-height:600px)]:hidden md:[@media(max-height:600px)]:block';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: 0.9, ease: EASE, delay },
});

// A photograph in a panel. It sits a little wide of its frame and drifts
// against the travel, so the picture moves slower than the page.
function Shot({ src, alt = '', pos = 'center', className, travel, i }) {
  const x = useTransform(travel, [i - 1, i + 1], ['6%', '-6%']);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ x, objectPosition: pos }}
        className={`absolute inset-0 w-full h-full object-cover scale-[1.14] ${BW}`}
      />
    </div>
  );
}

function Mark({ n, children, accent = false }) {
  return (
    <p className={`${LABEL} flex items-center gap-3`}>
      <span className="tabular-nums" style={{ color: DIM }}>{String(n).padStart(2, '0')}</span>
      <span style={accent ? { color: '#9565FF' } : undefined}>{children}</span>
    </p>
  );
}

// every panel is one screen: room at the top for the nav, room at the
// bottom for the counter
const PANEL = `relative shrink-0 w-full h-full bg-black ${PAD} pt-[5.75rem] md:pt-[7rem] pb-[4.25rem] md:pb-[5rem] flex flex-col`;

// 01: where it all started
function Started({ travel, stacked }) {
  return (
    <div className={stacked ? `${PAD} py-16` : PANEL}>
      <div className="flex-1 min-h-0 flex flex-col justify-center md:grid md:grid-cols-12 md:gap-x-8 md:items-center gap-y-7">
        <Shot
          src="/media/sean.jpg"
          alt="Sean Newman"
          pos="58% 30%"
          travel={travel}
          i={0}
          className={`order-1 md:order-2 md:col-span-4 md:col-start-9 w-[56%] md:w-full ml-auto h-[24svh] md:h-auto md:aspect-[4/5] md:max-h-[72svh] ${SHORT}`}
        />
        <div className="order-2 md:order-1 md:col-span-7">
          <motion.div {...rise(0)}><Mark n={1}>Where it all started</Mark></motion.div>
          <motion.p {...rise(0.08)} className="mt-6 md:mt-9 type-tight text-[1.4rem] md:text-[clamp(1.7rem,3.3vw,3.8rem)] !leading-[1.06] md:indent-[6vw]">
            This is Sean. He started his career in 1994 and has grown this business into a brand of more than 250
            self-employed experts, each of them running a business of their own.
          </motion.p>
          <motion.p {...rise(0.16)} className={`mt-7 md:mt-10 ${LABEL} leading-[1.5]`} style={{ color: DIM }}>
            Sean Newman
            <br />
            CEO, The Experts Group
          </motion.p>
        </div>
      </div>
    </div>
  );
}

// A chapter. Always the same: the name of it on the left, set large, and
// the telling of it on the right, starting level with the name. A picture,
// where there is one, runs across the top.
function Chapter({ c, n, i, travel, stacked }) {
  const big = !c.photo;
  return (
    <div className={stacked ? `${PAD} py-16` : PANEL}>
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-y-7 md:gap-y-[4.5svh]">
        {c.photo && (
          <Shot
            {...c.photo}
            travel={travel}
            i={i}
            className={`w-full h-[22svh] md:h-auto md:flex-1 md:min-h-[24svh] md:max-h-[50svh] ${SHORT}`}
          />
        )}
        <div className="md:grid md:grid-cols-12 md:gap-x-8 md:items-start">
          <div className="md:col-span-6">
            <motion.div {...rise(0)}><Mark n={n} accent={c.mark === 'Today'}>{c.mark}</Mark></motion.div>
            <motion.h3
              {...rise(0.08)}
              className={`mt-5 md:mt-7 type-tight [text-wrap:balance] !leading-[1.02] ${
                big ? 'text-[2.1rem] md:text-[clamp(2.8rem,5.4vw,6.2rem)]' : 'text-[1.75rem] md:text-[clamp(2.2rem,3.9vw,4.4rem)]'
              }`}
            >
              {c.title}
            </motion.h3>
          </div>
          <div className="mt-6 md:mt-0 md:col-span-5 md:col-start-8 md:pt-[2.9rem]">
            <motion.p
              {...rise(0.16)}
              className={`leading-[1.48] ${big ? 'text-[1rem] md:text-[clamp(1.12rem,1.5vw,1.6rem)]' : 'text-[0.95rem] md:text-[clamp(1.02rem,1.2vw,1.3rem)]'}`}
              style={{ color: TELL }}
            >
              {c.body}
            </motion.p>
            {c.quote && (
              <motion.p {...rise(0.24)} className="mt-5 md:mt-6 type-tight text-[1.2rem] md:text-[clamp(1.25rem,1.75vw,1.95rem)] !leading-[1.16]">
                “{c.quote}”
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// The podcast, in colour, set into the middle of the screen at a size the
// picture holds up at. `shown` (0 to 1) is how far it has been uncovered.
function Podcast({ shown, stacked }) {
  const [playing, setPlaying] = useState(false);
  const scale = useTransform(shown, [0, 1], [1.1, 1]);
  return (
    <div
      className={`${stacked ? 'relative min-h-[100svh]' : 'absolute inset-0'} bg-black flex flex-col items-center justify-center text-center ${PAD} pt-[5.75rem] md:pt-[6.5rem] pb-8 md:pb-10`}
      style={{ color: WORDS }}
    >
      <p className={LABEL}>In his own words</p>
      <h2 className="mt-3 md:mt-4 type-tight text-[2.1rem] md:text-[clamp(2.4rem,4vw,4.4rem)]">Hear the whole story</h2>

      <div
        className="relative mt-6 md:mt-8 w-full aspect-video overflow-hidden bg-[#0a0a0a]"
        style={{ maxWidth: 'min(72rem, calc((100svh - 21rem) * 16 / 9))' }}
      >
        {playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1`}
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
            <motion.img
              src={`https://i.ytimg.com/vi/${VIDEO}/maxresdefault.jpg`}
              alt=""
              style={stacked ? undefined : { scale }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-14 h-14 md:w-[4.5rem] md:h-[4.5rem] rounded-full bg-[#D8D8D8] text-black transition-transform duration-500 group-hover:scale-110">
              <Play size={20} strokeWidth={1.5} fill="currentColor" className="translate-x-[1px]" />
            </span>
          </button>
        )}
      </div>

      <p className="mt-5 md:mt-6 max-w-[33em] text-[0.95rem] md:text-[1.02rem] leading-[1.42]" style={{ color: TELL }}>
        Two hours with Sean and his son Tyler: the family, the first job, the crash, the business, and what he wants to
        leave behind.
      </p>
    </div>
  );
}

export default function StoryScroll() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // how many screens the row has travelled: 0 is the first panel square on,
  // N is the last one gone. One screen of scroll moves the row one panel,
  // until the last panel, which leaves slowly.
  const travel = useTransform(scrollYProgress, [0, (N - 1) / RUN, (N - 1 + SLOW) / RUN], [0, N - 1, N], { clamp: true });
  const x = useTransform(travel, (v) => `${-v * 100}%`);
  const shown = useTransform(travel, [N - 1, N], [0, 1], { clamp: true });
  const line = useTransform(travel, [0, N - 1], [0, 1], { clamp: true });
  const railOpacity = useTransform(travel, [N - 1, N - 0.8], [1, 0], { clamp: true });

  const [at, setAt] = useState(0);
  useMotionValueEvent(travel, 'change', (v) => setAt(Math.max(0, Math.min(N - 1, Math.round(v)))));

  const panels = (stacked) => (
    <>
      <Started travel={travel} stacked={stacked} />
      {CHAPTERS.map((c, k) => (
        <Chapter key={c.mark} c={c} n={k + 2} i={k + 1} travel={travel} stacked={stacked} />
      ))}
    </>
  );

  if (reduced) {
    return (
      <section id="story" style={{ color: WORDS }}>
        {panels(true)}
        <div id="podcast"><Podcast shown={shown} stacked /></div>
      </section>
    );
  }

  return (
    <section id="story" ref={ref} className="relative" style={{ height: `calc(${RUN + 1} * 100svh)`, color: WORDS }}>
      {/* where "In his own words" lands: the point the podcast is fully uncovered */}
      <span id="podcast" className="absolute left-0 w-px h-px" style={{ top: `calc(${N - 1 + SLOW} * 100svh)` }} aria-hidden="true" />

      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Podcast shown={shown} />

        {/* the row of panels: the last one's right-hand edge is a hard black
            line that draws back across the podcast */}
        <motion.div style={{ x }} className="absolute inset-0 z-10 flex will-change-transform">
          {panels(false)}
        </motion.div>

        {/* where you are in the row */}
        <motion.div style={{ opacity: railOpacity }} className={`absolute inset-x-0 bottom-0 z-20 ${PAD} pb-6 md:pb-8 flex items-center gap-5 pointer-events-none`}>
          <p className={`${LABEL} tabular-nums whitespace-nowrap`}>
            {String(at + 1).padStart(2, '0')} <span style={{ color: DIM }}>/ {String(N).padStart(2, '0')}</span>
          </p>
          <div className="relative flex-1 h-px bg-white/15">
            <motion.div style={{ scaleX: line }} className="absolute inset-0 origin-left bg-[#9565FF]" />
          </div>
          <p className={`${LABEL} hidden sm:flex items-center gap-2 whitespace-nowrap`} style={{ color: DIM }}>
            Keep scrolling <ArrowRight size={13} strokeWidth={1.5} />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
