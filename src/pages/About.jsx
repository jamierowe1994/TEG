import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ExperienceNav from '../experience/ExperienceNav';
import FinalCta from '../home/FinalCta';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import { EASE } from '../experience/motion';
import StoryHero from '../about/StoryHero';
import StoryScroll from '../about/StoryScroll';

// About, in black. It opens on the whole story as one sentence with the
// pictures set into the line (src/about/StoryHero.jsx). Then the story
// told sideways, panel by panel, ending on the podcast in colour
// (src/about/StoryScroll.jsx). Then the people, the brands, and the last
// word.

const WORDS = '#D8D8D8'; // the pale off-white every word is set in

// one page margin, shared with the homepage
const PAD = 'px-6 md:px-10';

const PHOTO = 'w-full object-cover grayscale contrast-[1.06] brightness-[0.92]';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.9, ease: EASE, delay },
});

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
      <StoryHero />
      <StoryScroll />
      {CHAPTERS.map((c) => (
        <Chapter key={c.key} chapter={c} />
      ))}
      <FinalCta />
      <HomeFooter />
    </div>
  );
}
