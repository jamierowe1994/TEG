import React, { useEffect } from 'react';
import ExperienceNav from '../experience/ExperienceNav';
import FinalCta from '../home/FinalCta';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import StoryHero from '../about/StoryHero';
import StoryScroll from '../about/StoryScroll';
import TheirStories from '../about/TheirStories';

// About, in black. It opens on the whole story as one sentence with the
// pictures set into the line (src/about/StoryHero.jsx). Then the story
// told sideways, panel by panel, ending on the podcast in colour
// (src/about/StoryScroll.jsx). Then one thought about the people, who turn up as you move
// around it (src/about/TheirStories.jsx), and the last word.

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
