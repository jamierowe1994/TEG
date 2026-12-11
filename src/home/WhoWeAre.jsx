import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// About. One sentence set large across the page, its first line stepped in
// beside a small "About" label, lighting up word by word as you scroll.
// Under a single hairline: three short lines on the left, the plain version
// and a way through to the full story on the right.

const STATEMENT =
  'The Experts Group backs brilliant people in property, finance and marketing to build a business of their own.';

const WORDS = STATEMENT.split(' ');

function FillWord({ word, index, progress }) {
  const start = 0.08 + (index / WORDS.length) * 0.5;
  const opacity = useTransform(progress, [start, start + 0.06], [0.18, 1]);
  return (
    <motion.span style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

export default function WhoWeAre() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const restOpacity = useTransform(scrollYProgress, [0.5, 0.68], [0, 1]);
  const restY = useTransform(scrollYProgress, [0.5, 0.68], [18, 0]);
  const rule = useTransform(scrollYProgress, [0.42, 0.66], [0, 1]);

  return (
    <section ref={ref} className="relative h-[175vh]" style={{ color: '#D8D8D8' }}>
      <div className="sticky top-0 h-screen flex items-center px-6 md:px-10">
        <div className="relative w-full">
          {/* the label, level with the first line */}
          <p className="md:absolute md:left-0 md:top-[1.1vw] mb-6 md:mb-0 text-[0.8rem] tracking-[0.04em] uppercase">
            About
          </p>

          <div className="md:pl-[9.5vw] md:pr-[2vw]">
            <p className="type-tight text-[2.2rem] md:text-[4.75vw] md:indent-[8vw]">
              {WORDS.map((w, i) => (
                <FillWord key={i} word={w} index={i} progress={scrollYProgress} />
              ))}
            </p>

            {/* the one hairline on the page */}
            <motion.div
              style={{ scaleX: rule }}
              className="mt-[6vh] md:mt-[7vh] h-px bg-white/15 origin-left md:mr-[12vw]"
            />

            <motion.div
              style={{ opacity: restOpacity, y: restY }}
              className="mt-[5vh] md:mt-[7vh] flex flex-col md:flex-row md:justify-between gap-10"
            >
              <p className="text-[0.8rem] tracking-[0.04em] uppercase leading-[1.35]">
                Your name above the door.
                <br />
                Your diary, your clients.
                <br />
                Our backing behind you.
              </p>

              <div className="md:w-[23rem] md:mr-[12vw]">
                <p className="text-[1.02rem] leading-[1.38]">
                  People do their best work when they are free to focus on what
                  they are really good at. We carry the brand, the technology
                  and the back-office, so they can.
                </p>
                <Link
                  to="/about"
                  className="group mt-9 flex items-center justify-between w-[11.5rem] pb-3 border-b border-current text-[#9565FF] text-[0.78rem] tracking-[0.08em] uppercase transition-opacity hover:opacity-75"
                >
                  <span>More about us</span>
                  <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
