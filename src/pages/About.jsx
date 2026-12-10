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
// (src/about/StoryScroll.jsx). Then one thought about the people, and the
// last word.

const WORDS = '#D8D8D8'; // the pale off-white every word is set in

// one page margin, shared with the homepage
const PAD = 'px-6 md:px-10';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.9, ease: EASE, delay },
});

// ── their stories ─────────────────────────────────────────────────────
// One thought, alone in the middle of the screen. The words are held to the
// width of the title, so the two read as a single block.
function TheirStories() {
  return (
    <section className={`relative ${PAD} min-h-[100svh] flex items-center justify-center py-[16vh]`} style={{ color: WORDS }}>
      <div className="w-fit max-w-full text-center">
        <motion.h2 {...rise(0)} className="type-tight whitespace-nowrap text-[clamp(3rem,15vw,4.6rem)] md:text-[clamp(5.5rem,10.5vw,12rem)]">
          Their stories
        </motion.h2>
        <motion.p {...rise(0.1)} className="mt-7 md:mt-11 w-0 min-w-full text-[1.05rem] md:text-[clamp(1.2rem,1.65vw,1.85rem)] leading-[1.45]">
          Every person in the Group has a version of the same story: a moment where staying put stopped making sense.
          Some left branch management. Some left a desk they had sat at for a decade. Some had never worked for
          themselves for a single day before they did.
        </motion.p>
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
      <TheirStories />
      <FinalCta />
      <HomeFooter />
    </div>
  );
}
