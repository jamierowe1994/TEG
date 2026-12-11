import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Megaphone, MonitorSmartphone, ShieldCheck,
  GraduationCap, Compass, FolderCog, UsersRound,
} from 'lucide-react';
import ExperienceNav from '../experience/ExperienceNav';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import { EASE } from '../experience/motion';
import HeroVisual from '../partnership/HeroVisuals';
import WhatChanges from '../components/WhatChanges';
import '../partnership/partnership.css';

// Partnership, in the Midday rhythm: every section is a centred title, one
// or two lines under it, then the thing itself. The hero ends in a light
// textured box holding the photograph, which drifts inside its frame while
// the box scrolls. After that, hairline boxes, an icon grid of what the group
// carries, the brands as plain photo cards, and the last word.

const PAD = 'px-6 md:px-16 lg:px-24 xl:px-32';

const BRANDS = [
  {
    key: 'tpe',
    photo: '/media/tpe-1.jpg',
    n: '01',
    name: 'The Property Experts',
    craft: 'Estate agency',
    why: 'For the agent who has outgrown the branch. Your patch, your name above the door.',
    to: '/partnership/property',
  },
  {
    key: 'fc',
    photo: '/media/bbs-239.jpg',
    n: '02',
    name: 'Fine & Country',
    craft: 'Premium and luxury homes',
    why: 'For the agent whose market is the one everyone else gets nervous about.',
    to: '/partnership/fine-and-country',
  },
  {
    key: 'tle',
    photo: '/media/tle-1.jpg',
    n: '03',
    name: 'The Letting Experts',
    craft: 'Lettings and property management',
    why: 'For the letting agent tired of being the afterthought in someone else’s agency.',
    to: '/partnership/lettings',
    ready: true,
  },
  {
    key: 'tme',
    photo: '/media/bbs-30.jpg',
    n: '04',
    name: 'The Mortgage Experts',
    craft: 'Mortgages and protection',
    why: 'For the adviser who wants the whole market, and none of the politics.',
    to: '/partnership/mortgages',
  },
  {
    key: 'tac',
    photo: '/media/bbs-242.jpg',
    n: '05',
    name: 'The Auction Company',
    craft: 'Property auctions',
    why: 'For the agent who works best against a deadline and a room full of bidders.',
    to: '/partnership/auctions',
  },
  {
    key: 'tcpe',
    photo: '/media/bbs-162.jpg',
    n: '06',
    name: 'The Commercial Property Experts',
    craft: 'Commercial sales, lettings and investment',
    why: 'For the agent who talks in yield and lease terms, not kerb appeal.',
    to: '/partnership/commercial',
  },
  {
    key: 'tmk',
    photo: '/media/eass-63.jpg',
    n: '07',
    name: 'The Marketing Experts',
    craft: 'Brand and marketing',
    why: 'For the marketer tired of making someone else’s brand look good.',
    to: '/partnership/marketing',
  },
  {
    key: 'teg',
    photo: '/media/eass-18.jpg',
    n: '08',
    name: 'The Experts Group',
    craft: 'The group itself',
    why: 'What all of them stand on: the brand, the technology, the back-office and the people.',
    to: '/about',
    ready: true,
    cta: 'Our story',
  },
];

// what the group carries, so the person doesn't have to
const CARRY = [
  { Icon: BadgeCheck, name: 'The brand', sub: 'A name people trust' },
  { Icon: Megaphone, name: 'Marketing', sub: 'Done with you' },
  { Icon: MonitorSmartphone, name: 'Technology', sub: 'One joined-up system' },
  { Icon: ShieldCheck, name: 'Compliance', sub: 'Kept on the right side' },
  { Icon: GraduationCap, name: 'Induction', sub: 'Five days to start' },
  { Icon: Compass, name: 'Coaching', sub: 'Your own Success Coach' },
  { Icon: FolderCog, name: 'Back-office', sub: 'Admin taken care of' },
  { Icon: UsersRound, name: 'The people', sub: '250+ across the group' },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.85, ease: EASE, delay },
});

// on load rather than on scroll, for the hero
const enter = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

function Hero() {
  return (
    <section className="relative bg-black pt-[16vh] md:pt-[max(19vh,128px)]">
      <div className="px-6 text-center flex flex-col items-center">
        <motion.a
          {...enter(0.1)}
          href="#brands"
          className="inline-flex items-center gap-2 border border-white/20 rounded-full px-3.5 py-1
            text-[0.75rem] font-light text-white/70 hover:text-white hover:border-white/50 transition-colors"
        >
          Seven brands, one group <ArrowRight size={13} strokeWidth={1.5} />
        </motion.a>

        <h1 className="mt-4 type-quiet text-white text-[1.7rem] min-[400px]:text-[1.9rem] sm:text-[3.2rem] md:text-[min(4rem,6.6vh)] lg:text-[min(4.6rem,6.8vh)] leading-[1.02]">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.05, ease: EASE, delay: 0.2 }}
            >
              Run Your Own Business,
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.05, ease: EASE, delay: 0.32 }}
            >
              with a Group Behind You.
            </motion.span>
          </span>
        </h1>

        <motion.p
          {...enter(0.6)}
          className="mt-3 max-w-[36em] text-white/55 font-light text-[0.95rem] md:text-[1rem] leading-[1.55]"
        >
          Seven specialist brands across property, finance and marketing. Keep{' '}
          <span className="whitespace-nowrap">50-80%</span> of the fee. We carry the brand, the tech and the back-office.
        </motion.p>

        <motion.div {...enter(0.75)} className="mt-6 flex flex-col items-center">
          <a href="mailto:hello@theexpertsgroup.co.uk?subject=Partnership" className="btn-plain is-purple !py-[0.8rem] !px-[1.5rem] !text-[0.9rem]">
            Start a conversation
          </a>
          <p className="mt-2.5 text-[0.75rem] font-light text-white/40">
            No premises to fund &middot; Talk it through first
          </p>
        </motion.div>
      </div>

      {/* the light box runs almost edge to edge, landscape, with the
          photograph centred in it. On load the box flashes up white and
          settles, then the photograph settles in after it. */}
      <div className="mt-[8vh] md:mt-[5vh] px-3 sm:px-5 md:px-7">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut', delay: 0.7 }}
          className="texture-box w-full aspect-[5/4] sm:aspect-[4/3] md:aspect-[16/9] grid place-items-center"
        >
          <span aria-hidden className="tb-film" />
          <span aria-hidden className="tb-grain" />
          {/* the flash: white blooms over the surface, then falls away */}
          <motion.span
            aria-hidden
            className="absolute inset-0 bg-white pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.45, 0] }}
            transition={{ duration: 1.7, times: [0, 0.12, 0.45, 1], ease: 'easeOut', delay: 0.72 }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 1.035, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EASE, delay: 1.25 }}
            className="relative w-[86%] sm:w-[78%] md:w-[64%] aspect-[3/2]"
          >
            <HeroVisual />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Carry() {
  return (
    <section className={`relative bg-black pt-[6vh] pb-[16vh] ${PAD}`}>
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-[16vh]">
        <div className="text-center">
          <motion.h2 {...rise(0)} className="type-quiet text-white text-[2.2rem] md:text-[3.2rem] leading-[1.08] text-balance">
            Everything Behind You,
            <br className="hidden sm:block" />{' '}
            Already Built.
          </motion.h2>
          <motion.p {...rise(0.08)} className="mt-5 mx-auto max-w-[34em] text-white/55 font-light text-[1rem] md:text-[1.1rem] leading-[1.6]">
            The brand, the tools and the people are in place on day one, so the
            fee you earn goes on your business, not on building one.
          </motion.p>
        </div>

        <div className="mt-[9vh] mx-auto max-w-[920px] grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-y-14">
          {CARRY.map(({ Icon, name, sub }, i) => (
            <motion.div key={name} {...rise(0.04 * i)} className="flex flex-col items-center text-center">
              <span className="grid place-items-center w-14 h-14 bg-white/[0.07]">
                <Icon size={20} strokeWidth={1.4} className="text-[#9565FF]" aria-hidden="true" />
              </span>
              <span className="mt-5 text-[0.98rem] font-light text-white">{name}</span>
              <span className="mt-1 text-[0.86rem] font-light text-white/45">{sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandCard({ b, index }) {
  const Inner = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900">
        <img
          src={b.photo}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-[1.05rem] font-light text-white leading-[1.3]">{b.name}</span>
          <span className="text-[0.75rem] font-light text-white/30 shrink-0">{b.n}</span>
        </div>
        <span className="mt-1 block text-[0.82rem] font-light text-white/40">{b.craft}</span>
        <p className="mt-3 text-[0.9rem] leading-[1.6] font-light text-white/55 max-w-[30em]">{b.why}</p>
        <span
          className={`mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-light ${
            b.ready ? 'text-white group-hover:gap-2.5 transition-all' : 'text-white/35'
          }`}
        >
          {b.ready ? (b.cta || 'See the brand') : 'Coming soon'}
          {b.ready && <ArrowUpRight size={14} strokeWidth={1.5} />}
        </span>
      </div>
    </>
  );

  return (
    <motion.div {...rise(0.06 * (index % 4))}>
      {b.ready ? (
        <Link to={b.to} className="group block">{Inner}</Link>
      ) : (
        <div className="group block">{Inner}</div>
      )}
    </motion.div>
  );
}

function Brands() {
  return (
    <section id="brands" className={`relative bg-black pb-[16vh] ${PAD}`}>
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-[16vh]">
        <div className="text-center">
          <motion.h2 {...rise(0)} className="type-quiet text-white text-[2.2rem] md:text-[3.2rem] leading-[1.08] text-balance">
            Seven Brands.
            <br className="hidden sm:block" />{' '}
            Pick the One That Fits.
          </motion.h2>
          <motion.p {...rise(0.08)} className="mt-5 mx-auto max-w-[34em] text-white/55 font-light text-[1rem] md:text-[1.1rem] leading-[1.6]">
            Each one is led by someone who has already made the move, and every
            one of them has the whole group behind it.
          </motion.p>
        </div>

        <div className="mt-[9vh] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-6 gap-y-14">
          {BRANDS.map((b, i) => (
            <BrandCard key={b.key} b={b} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Closer() {
  return (
    <section className={`relative bg-black pb-[8vh] ${PAD}`}>
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-[18vh] text-center">
        <motion.h2 {...rise(0)} className="type-quiet text-white text-[2.4rem] md:text-[3.8rem] leading-[1.06] text-balance">
          You Already Know
          <br className="hidden sm:block" />{" "}
          How to Do the Work.
        </motion.h2>
        <motion.p {...rise(0.08)} className="mt-6 mx-auto max-w-[32em] text-white/55 font-light text-[1rem] md:text-[1.1rem] leading-[1.6]">
          The rest - the brand, the technology, the compliance and the people who
          pick up the phone when it goes wrong - is what we are for.
        </motion.p>
        <motion.div {...rise(0.16)} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          <a href="mailto:hello@theexpertsgroup.co.uk?subject=Partnership" className="btn-plain is-purple">
            Start a conversation
          </a>
          <a
            href="mailto:hello@theexpertsgroup.co.uk?subject=Information%20pack"
            className="link-quiet inline-flex items-center gap-2 text-[0.95rem]"
          >
            Or just take the pack <ArrowUpRight size={15} strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Partnership() {
  useLenis();

  // the same black page, scrollbar and grain as the homepage
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);
  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip">
      <div className="grain" aria-hidden />
      <ExperienceNav />
      <Hero />
      <WhatChanges />
      <Carry />
      <Brands />
      <Closer />
      <HomeFooter />
    </div>
  );
}
