import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { EASE } from '../experience/motion';

// Our brands: Sean mid-applause on the left, crisp and in colour, with the
// heading stepping across him and outline-only brand boxes on the right that
// blush their brand's pastel on hover. Clicking opens the brand story: the
// brand AND the person behind it, because round here the person IS the brand. TPE (Jim) and TLE (Sue) are built out; the rest
// follow as James labels the folders.

const PHOTO = '/media/eass-18.jpg';

const BRANDS = [
  {
    key: 'tpe',
    brand: 'The Property Experts',
    line: 'Meet the estate agents',
    pastel: '#FADFD6',
    accent: '#E8420D',
    md: 'Jim',
    mdPhoto: '/media/tpe-jim.jpg',
    story:
      "This is Jim. Twenty-plus years in estate agency, and still the first to pick up the phone. He built The Property Experts so brilliant agents could run their own patch with a proper business behind them - and he's usually the one showing them how.",
    photos: ['/media/tpe-1.jpg', '/media/tpe-2.jpg', '/media/tpe-3.jpg', '/media/tpe-4.jpg', '/media/tpe-5.jpg', '/media/tpe-6.jpg', '/media/tpe-7.jpg', '/media/tpe-8.jpg', '/media/tpe-9.jpg'],
  },
  {
    key: 'fc',
    brand: 'Fine & Country',
    line: 'Meet the high-end agents',
    pastel: '#E8E4E2',
    accent: '#8B7355',
    md: 'Lee',
    mdPhoto: '/media/fc-lee.jpg',
    // draft wording, for James to confirm
    story:
      "This is Lee. He leads Fine & Country across the Midlands, the end of the market that makes most agents nervous. His agents sell the homes people spend a lifetime working towards, and Lee makes sure each one is treated that way.",
    // the award shot first, then the Fine & Country bootcamp
    photos: [
      '/media/bbs-239.jpg',
      '/media/fc-bc-47.jpg',
      '/media/fc-bc-51.jpg',
      '/media/fc-bc-37.jpg',
      '/media/fc-bc-46.jpg',
      '/media/fc-bc-72.jpg',
      '/media/fc-bc-25.jpg',
      '/media/fc-bc-12.jpg',
      '/media/fc-bc-63.jpg',
    ],
  },
  {
    key: 'tle',
    brand: 'The Lettings Experts',
    line: 'Meet the letting agents',
    pastel: '#FBD9DB',
    accent: '#ED1C24',
    md: 'Sue',
    mdPhoto: '/media/tle-sue.jpg',
    story:
      "This is Sue. Lettings is a people business pretending to be a property business, and nobody knows that better. Sue leads The Lettings Experts: local agents who treat every landlord's property like their own book of business.",
    photos: [
      '/media/tle-1.jpg',
      '/media/tle-2.jpg',
      '/media/tle-3.jpg',
      '/media/tle-4.jpg',
      '/media/tle-5.jpg',
      '/media/tle-6.jpg',
      '/media/tle-7.jpg',
      '/media/tle-8.jpg',
      { video: '/media/md-susan.mp4' },
    ],
  },
  {
    key: 'tme',
    brand: 'The Mortgage Experts',
    line: 'Meet the mortgage advisors',
    pastel: '#D8E2F1',
    accent: '#2255A4',
    photos: ['/media/bbs-30.jpg'],
  },
  {
    key: 'tac',
    brand: 'The Auction Company',
    line: 'Meet the auctioneers',
    pastel: '#EEF6D6',
    accent: '#7A9A1F',
    photos: ['/media/bbs-242.jpg'],
  },
  {
    key: 'tmke',
    brand: 'The Marketing Experts',
    line: 'Meet the marketers',
    pastel: '#FBEBD3',
    accent: '#E8A33D',
    // placeholder pictures from group events until the marketing team's own arrive
    photos: ['/media/eass-63.jpg', '/media/eass-21.jpg', '/media/eass-9.jpg'],
  },
];

function BrandModal({ brand, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      data-lenis-prevent
      className="fixed inset-0 z-[90] bg-black text-white overflow-y-auto"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="fixed top-6 right-6 md:top-9 md:right-10 z-10 w-11 h-11 rounded-full bg-white/[0.08] hover:bg-white/[0.16] transition-colors flex items-center justify-center"
      >
        <X size={18} strokeWidth={1.5} />
      </button>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        className="max-w-6xl mx-auto px-6 md:px-10 py-[14vh]"
      >
        <p className="text-white/50 font-light">{brand.line}</p>
        <h3 className="mt-3 type-quiet type-quiet-thin text-[2.4rem] md:text-[4.2rem]">{brand.brand}</h3>

        {brand.md ? (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-[1.15fr,320px] gap-12 md:gap-16 items-start">
            <div className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: 9 }, (_, i) => brand.photos[i % brand.photos.length]).map((m, i) =>
                typeof m === 'object' ? (
                  <video key={i} src={m.video} controls playsInline className="w-full aspect-square object-cover bg-black grayscale" />
                ) : (
                  <img key={i} src={m} alt="" loading="lazy" className="w-full aspect-square object-cover grayscale" />
                )
              )}
            </div>

            <div>
              <p className="font-brittany text-4xl md:text-5xl text-[#B78AF7] mb-5">Meet {brand.md}</p>
              <motion.img
                src={brand.mdPhoto}
                alt={brand.md}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
                className="w-full aspect-[3/4] object-cover grayscale"
              />
              <p className="mt-6 font-light leading-relaxed text-white/65">{brand.story}</p>
            </div>
          </div>
        ) : (
          <div className="mt-14">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
              {brand.photos.map((m, i) =>
                typeof m === 'object' ? (
                  <video key={i} src={m.video} controls playsInline className="w-full aspect-square object-cover bg-black grayscale" />
                ) : (
                  <img key={i} src={m} alt="" loading="lazy" className="w-full aspect-square object-cover grayscale" />
                )
              )}
            </div>
            <p className="mt-8 font-light text-white/45">
              The full story, and the person behind it, lands here soon.
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function BrandsPeople() {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // heavier, layered parallax — heading, subtext and boxes each at their own speed
  const headingY = useTransform(scrollYProgress, [0, 1], [64, -64]);
  const subY = useTransform(scrollYProgress, [0, 1], [96, -96]);
  const boxesY = useTransform(scrollYProgress, [0, 1], [140, -140]);

  const active = open !== null ? BRANDS[open] : null;
  useEffect(() => {
    if (open === null) return undefined;
    window.__lenis?.stop();
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <motion.section
      ref={ref}
      id="brands"
      className="relative bg-black text-white pt-[12vh] pb-[12vh] overflow-hidden"
    >
      <div className="relative flex flex-col md:flex-row items-center gap-10 md:gap-14 px-6 md:px-10 lg:px-14 max-w-[1700px] mx-auto">
        <div className="relative w-full md:w-[36vw] shrink-0">
          <div className="relative h-[48vh] md:h-[68vh] overflow-hidden rounded-lg">
            <img src={PHOTO} alt="One of ours, mid-applause" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>

        <div className="relative z-10 flex-1 min-w-0">
          <motion.h2
            style={{ y: headingY }}
            className="type-quiet !font-bold text-[2.4rem] md:text-[3.6rem] lg:text-[4.4rem] leading-[1.04]
              md:-ml-[13vw] relative z-10 drop-shadow-[0_4px_28px_rgba(0,0,0,0.75)]"
          >
            Meet the people
            <br />
            behind the brands.
          </motion.h2>
          <motion.p style={{ y: subY }} className="mt-6 opacity-60 font-light text-sm md:text-base max-w-md leading-relaxed">
            Every business in the group is run by someone who chose to do
            their best work on their own terms.
          </motion.p>

          {/* outline boxes — brand pastel blush on hover */}
          <motion.div style={{ y: boxesY }} className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BRANDS.map((b, i) => (
              <motion.button
                key={b.key}
                onClick={() => setOpen(i)}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-12%' }}
                transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.07 + Math.floor(i / 3) * 0.14 }}
                whileHover={{ backgroundColor: b.pastel, color: '#131313' }}
                className="group border border-current/30 p-4 md:p-5 text-left cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div>
                    <p className="font-semibold text-[0.88rem] leading-snug">{b.brand}</p>
                    <p className="mt-1 opacity-55 text-[0.75rem] font-light leading-relaxed">{b.line}</p>
                  </div>
                  <ArrowUpRight size={15} className="shrink-0 opacity-40 group-hover:opacity-100 transition-opacity mt-0.5" />
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {active && <BrandModal brand={active} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </motion.section>
  );
}
