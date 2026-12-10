import React, { useEffect } from 'react';
import ExperienceNav from '../experience/ExperienceNav';
import Hero from '../home/Hero';
import WhoWeAre from '../home/WhoWeAre';
import BrandsPeople from '../home/BrandsPeople';
import ThreeThings from '../home/ThreeThings';
import BrandCarousel from '../home/BrandCarousel';
import FinalCta from '../home/FinalCta';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';

// The homepage, in black. One idea per screen, a lot of air between them,
// and every picture melting into the dark instead of ending on an edge:
// film → who we are → the people behind the brands → three things we take
// seriously → find the brand that fits → the last word.

export default function Home() {
  useLenis();
  // black behind the page and a dark scrollbar, only while the homepage is up
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);
  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip">
      <div className="grain" aria-hidden />
      <ExperienceNav />
      <Hero />
      <WhoWeAre />
      <BrandsPeople />
      <ThreeThings />
      <BrandCarousel />
      <FinalCta />
      <HomeFooter />
    </div>
  );
}
