import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { EASE } from '../experience/motion';

// The story, told sideways. The section holds the window still while you
// scroll, and the scroll carries a row of full-screen panels across it, one
// chapter each, in black and white. The last panel does not stop: it is
// pulled on across and off the left edge, and what it uncovers is the
// podcast, Sean in conversation with his son Tyler, in colour. From there
// the page carries on down.
//
// With reduced motion there is no sideways travel: the panels are simply
// stacked, and the podcast follows them.

const WORDS = '#D8D8D8';
const DIM = 'rgba(216,216,216,0.62)';
const PURPLE = '#B78AF7';
const PAD = 'px-6 md:px-10';
const BW = 'grayscale contrast-[1.06] brightness-[0.92]';

const VIDEO = 'jaoYYrKQ3Mk';

const N = 5; // panels
const HOLD = 0.4; // screens of scroll the podcast is held for once it is uncovered
const TAIL = 0.14; // the soft edge trailing the last panel, in screens

const LABEL = 'text-[0.72rem] md:text-[0.78rem] tracking-[0.08em] uppercase';
const TITLE = 'type-tight text-[1.75rem] md:text-[clamp(2.2rem,3.9vw,4.4rem)] !leading-[1.03] [text-wrap:balance]';
const BODY = 'text-[0.95rem] md:text-[clamp(1.02rem,1.15vw,1.25rem)] leading-[1.5] max-w-[31em]';
const SCRIPT = 'font-script leading-[1.2]';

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

function Mark({ n, children }) {
  return (
    <p className={`${LABEL} flex items-center gap-3`}>
      <span className="tabular-nums" style={{ color: DIM }}>{String(n).padStart(2, '0')}</span>
      <span>{children}</span>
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
          className="order-1 md:order-2 md:col-span-4 md:col-start-9 w-[56%] md:w-full ml-auto h-[24svh] md:h-auto md:aspect-[4/5] md:max-h-[72svh] [@media(max-height:600px)]:hidden md:[@media(max-height:600px)]:block"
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

// 02: the first job. No picture: the line he was told carries it.
function FirstJob({ stacked }) {
  return (
    <div className={stacked ? `${PAD} py-16` : PANEL}>
      <div className="flex-1 min-h-0 flex flex-col justify-center md:grid md:grid-cols-12 md:gap-x-8 md:items-center gap-y-9">
        <div className="md:col-span-5">
          <motion.div {...rise(0)}><Mark n={2}>The first job</Mark></motion.div>
          <motion.h3 {...rise(0.08)} className={`mt-6 md:mt-9 ${TITLE}`}>A wet Saturday in Northampton</motion.h3>
          <motion.p {...rise(0.16)} className={`mt-6 md:mt-8 ${BODY}`} style={{ color: DIM }}>
            He got the bus in and walked into every estate agent on the high street asking for a job. One was left:
            Taylor’s. The man who came down the stairs was Bob Butler, who had already turned him down in Daventry. He
            liked the determination. Start Monday.
          </motion.p>
        </div>
        <motion.p
          {...rise(0.24)}
          className={`md:col-span-6 md:col-start-7 ${SCRIPT} text-[1.9rem] md:text-[clamp(2.6rem,4.9vw,5.6rem)]`}
          style={{ color: PURPLE }}
        >
          Get rid of that disco suit. Get rid of the white socks.
        </motion.p>
      </div>
    </div>
  );
}

// 03: the franchise
function Franchise({ travel, stacked }) {
  return (
    <div className={stacked ? `${PAD} py-16` : PANEL}>
      <div className="flex-1 min-h-0 flex flex-col justify-center md:grid md:grid-cols-12 md:gap-x-8 md:items-center gap-y-7">
        <Shot
          src="/media/office-placeholder.jpg"
          travel={travel}
          i={2}
          className="md:col-span-7 w-full h-[26svh] md:h-auto md:aspect-[3/2] md:max-h-[70svh] [@media(max-height:600px)]:hidden md:[@media(max-height:600px)]:block"
        />
        <div className="md:col-span-4 md:col-start-9 md:self-end md:pb-[4svh]">
          <motion.div {...rise(0)}><Mark n={3}>The franchise</Mark></motion.div>
          <motion.h3 {...rise(0.08)} className={`mt-6 md:mt-9 ${TITLE}`}>His name above the door</motion.h3>
          <motion.p {...rise(0.16)} className={`mt-6 md:mt-8 ${BODY}`} style={{ color: DIM }}>
            The owner offered him the business as a franchise: £500 a month, starting in month three, because Sean did
            not have £500. Soon he was outperforming the other offices. So he bought the building, bought out the
            franchise, and Newman Estate Agents opened in Rugby.
          </motion.p>
        </div>
      </div>
    </div>
  );
}

// 04: 1997. The picture runs the full height of the screen down the right.
function Ninety7({ travel, stacked }) {
  return (
    <div className={stacked ? `${PAD} py-16` : `${PANEL} md:!pr-0`}>
      <div className="flex-1 min-h-0 flex flex-col justify-center md:flex-row md:justify-start md:items-center gap-y-7 md:gap-x-[6vw]">
        <div className="order-2 md:order-1 md:w-[40vw]">
          <motion.div {...rise(0)}><Mark n={4}>1997</Mark></motion.div>
          <motion.h3 {...rise(0.08)} className={`mt-6 md:mt-9 ${TITLE}`}>Bigger premises, and a son</motion.h3>
          <motion.p {...rise(0.16)} className={`mt-6 md:mt-8 ${BODY}`} style={{ color: DIM }}>
            The grand opening on 1 January 1997 brought the Gladiators to Rugby. The queue closed the road and the police
            wanted it stopped. Tyler was born a week or two later.
          </motion.p>
        </div>
        <Shot
          src="/media/sean-2.png"
          pos="55% 40%"
          travel={travel}
          i={3}
          className={`order-1 md:order-2 w-full h-[28svh] md:flex-1 md:self-stretch [@media(max-height:600px)]:hidden md:[@media(max-height:600px)]:block ${
            stacked ? 'md:h-[60svh]' : 'md:h-auto md:-mt-[7rem] md:-mb-[5rem]'
          }`}
        />
      </div>
    </div>
  );
}

// 05: today. One wide picture of everybody, the words underneath.
function Today({ travel, stacked }) {
  return (
    <div className={stacked ? `${PAD} py-16` : PANEL}>
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-y-7 md:gap-y-[4.5svh]">
        <Shot
          src="/media/z63-0884.jpg"
          alt="The people of The Experts Group"
          pos="50% 62%"
          travel={travel}
          i={4}
          className="w-full h-[22svh] md:h-auto md:flex-1 md:min-h-[26svh] [@media(max-height:600px)]:hidden md:[@media(max-height:600px)]:block"
        />
        <div className="md:grid md:grid-cols-12 md:gap-x-8 md:items-start">
          <div className="md:col-span-5">
            <motion.div {...rise(0)}><Mark n={5}>Today</Mark></motion.div>
            <motion.h3 {...rise(0.08)} className={`mt-5 md:mt-6 ${TITLE}`}>The Experts Group</motion.h3>
          </div>
          <div className="mt-5 md:mt-0 md:col-span-6 md:col-start-7">
            <motion.p {...rise(0.16)} className={BODY} style={{ color: DIM }}>
              More than 250 people running businesses of their own, with the brand, the marketing and the tools behind
              them. Or, as Sean puts it, helping people be their own boss.
            </motion.p>
            <motion.p {...rise(0.24)} className={`mt-5 md:mt-6 ${SCRIPT} text-[1.45rem] md:text-[clamp(1.5rem,2.1vw,2.3rem)]`} style={{ color: PURPLE }}>
              If you want happiness, give happiness. The more you give, the more you get back.
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}

// The podcast, in colour. `shown` (0 to 1) is how far it has been uncovered.
function Podcast({ shown, stacked }) {
  const [playing, setPlaying] = useState(false);
  const scale = useTransform(shown, [0, 1], [1.14, 1]);
  const wordsOpacity = useTransform(shown, [0.5, 0.95], [0, 1]);
  const wordsY = useTransform(shown, [0.5, 0.95], [26, 0]);
  return (
    <div className={stacked ? 'relative h-[100svh] overflow-hidden' : 'absolute inset-0 overflow-hidden'} style={{ color: WORDS }}>
      {playing ? (
        <div className="absolute inset-0 grid place-items-center bg-black pt-[5.5rem] pb-6 px-4 md:px-10">
          <div className="relative w-full max-w-[calc((100svh-8rem)*16/9)] aspect-video">
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${VIDEO}?autoplay=1`}
              title="Sean Newman in conversation with his son Tyler"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      ) : (
        <>
          <motion.img
            src={`https://i.ytimg.com/vi/${VIDEO}/maxresdefault.jpg`}
            alt="Sean Newman in conversation with his son Tyler"
            style={stacked ? undefined : { scale }}
            className="absolute inset-0 w-full h-full object-cover object-[31%_50%] md:object-center"
          />
          {/* shade under the words only: the picture itself stays in full colour */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/85 via-black/45 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent" aria-hidden="true" />

          <motion.div
            style={stacked ? undefined : { opacity: wordsOpacity, y: wordsY }}
            className={`absolute inset-x-0 bottom-0 ${PAD} pb-9 md:pb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-7`}
          >
            <div>
              <p className={LABEL}>In his own words</p>
              <h2 className="mt-4 md:mt-5 type-tight text-[2.3rem] md:text-[clamp(2.6rem,4.6vw,5rem)]">Hear the whole story</h2>
              <p className="mt-4 md:mt-5 text-[0.98rem] md:text-[1.02rem] leading-[1.42] max-w-[27em]">
                Two hours with Sean and his son Tyler: the family, the first job, the crash, the business, and what he
                wants to leave behind.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play: Sean Newman in conversation with his son Tyler"
              className={`group flex items-center gap-4 ${LABEL} cursor-pointer shrink-0`}
            >
              <span className="grid place-items-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#D8D8D8] text-black transition-transform duration-500 group-hover:scale-110">
                <Play size={18} strokeWidth={1.5} fill="currentColor" className="translate-x-[1px]" />
              </span>
              Play the conversation
            </button>
          </motion.div>
        </>
      )}
    </div>
  );
}

export default function StoryScroll() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // how many screens the row has travelled: 0 is the first panel square on,
  // N is the last one gone
  // one screen of scroll moves the row one panel; the soft trailing edge
  // clears during the hold
  const travel = useTransform(scrollYProgress, [0, N / (N + HOLD), (N + TAIL) / (N + HOLD)], [0, N, N + TAIL], { clamp: true });
  const x = useTransform(travel, (v) => `${-v * 100}%`);
  const shown = useTransform(travel, [N - 1, N], [0, 1], { clamp: true });
  const line = useTransform(travel, [0, N - 1], [0, 1], { clamp: true });
  const railOpacity = useTransform(travel, [N - 1, N - 0.7], [1, 0], { clamp: true });

  const [at, setAt] = useState(0);
  useMotionValueEvent(travel, 'change', (v) => setAt(Math.max(0, Math.min(N - 1, Math.round(v)))));

  if (reduced) {
    return (
      <section id="story" style={{ color: WORDS }}>
        <Started travel={travel} stacked />
        <FirstJob stacked />
        <Franchise travel={travel} stacked />
        <Ninety7 travel={travel} stacked />
        <Today travel={travel} stacked />
        <div id="podcast"><Podcast shown={shown} stacked /></div>
      </section>
    );
  }

  return (
    <section id="story" ref={ref} className="relative" style={{ height: `calc(${N + 1 + HOLD} * 100svh)`, color: WORDS }}>
      {/* where "In his own words" lands: the point the podcast is fully uncovered */}
      <span id="podcast" className="absolute left-0 w-px h-px" style={{ top: `calc(${N} * 100svh)` }} aria-hidden="true" />

      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Podcast shown={shown} />

        {/* the row of panels */}
        <motion.div style={{ x }} className="absolute inset-0 z-10 flex will-change-transform">
          <Started travel={travel} />
          <FirstJob />
          <Franchise travel={travel} />
          <Ninety7 travel={travel} />
          <Today travel={travel} />
          {/* the trailing edge of the last panel, soft rather than a hard line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 bg-gradient-to-r from-black to-transparent"
            style={{ left: `calc(${N * 100}% - 1px)`, width: `${TAIL * 100}%` }}
          />
        </motion.div>

        {/* where you are in the row */}
        <motion.div style={{ opacity: railOpacity }} className={`absolute inset-x-0 bottom-0 z-20 ${PAD} pb-6 md:pb-8 flex items-center gap-5 pointer-events-none`}>
          <p className={`${LABEL} tabular-nums whitespace-nowrap`}>
            {String(at + 1).padStart(2, '0')} <span style={{ color: DIM }}>/ {String(N).padStart(2, '0')}</span>
          </p>
          <div className="relative flex-1 h-px bg-white/15">
            <motion.div style={{ scaleX: line }} className="absolute inset-0 origin-left bg-[#D8D8D8]" />
          </div>
          <p className={`${LABEL} hidden sm:flex items-center gap-2 whitespace-nowrap`} style={{ color: DIM }}>
            Keep scrolling <ArrowRight size={13} strokeWidth={1.5} />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
