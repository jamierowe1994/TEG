import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXPERIENCE_BRANDS } from '../experience/brands';
import { EASE } from '../experience/motion';
import VintageFrame from '../components/VintageFrame';

// The call to action after the video wall: find the brand that fits.
// Hope-Rise-style carousel — four tall rounded cards per screen, each an MD
// with their brand mark. Hover bobbles a card up and reveals the detail +
// a contact button. Arrows rotate through the family.

const VISIBLE = 4;

// every MD, served locally so each one can carry a subject mask
const MD_PHOTOS = {
  'the-property-experts': '/media/tpe-jim.jpg',
  'the-lettings-experts': '/media/tle-sue.jpg',
  'fine-and-country': '/media/md-lee-p.png',
  'the-mortgage-experts': '/media/md-gareth-p.png',
  'the-auction-experts': '/media/md-ray-p.png',
  'the-commercial-property-experts': '/media/md-steve-p.png',
};

// the mask that keeps them warm while the room behind ages back
const maskFor = (src) => src.replace(/\.(png|jpg)$/, '-mask.png');

// hover films — plays once on hover, then fades back to the face.
// More MDs join as James finds their clips.
const MD_VIDEOS = {
  'the-property-experts': '/media/md-jim.mp4',
  'fine-and-country': '/media/md-lee.mp4',
  'the-mortgage-experts': '/media/md-gareth.mp4',
  'the-auction-experts': '/media/md-ray.mp4',
  'the-lettings-experts': '/media/md-susan.mp4',
};

const CARDS = EXPERIENCE_BRANDS.map((b) => ({
  key: b.id,
  brand: b.name,
  specialty: b.specialty,
  md: b.md?.name,
  photo: MD_PHOTOS[b.id] || b.cardPhoto,
  masked: !!MD_PHOTOS[b.id],
  logo: b.whiteLogo,
  video: MD_VIDEOS[b.id],
  noLogo: !b.whiteLogo,
  url: b.url,
  blurb: b.description,
}));

function Card({ c, index }) {
  const vref = React.useRef(null);
  const [vEnded, setVEnded] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const enter = () => {
    setHovering(true);
    const v = vref.current;
    if (v) {
      setVEnded(false);
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };
  const leave = () => {
    setHovering(false);
    const v = vref.current;
    if (v) v.pause();
  };
  return (
    <motion.div
      onMouseEnter={enter}
      onMouseLeave={leave}
      initial={{ opacity: 0, y: 46, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ type: 'spring', stiffness: 170, damping: 22, delay: (index % 4) * 0.12 }}
      className="md-card group relative shrink-0 w-[78vw] sm:w-[38vw] lg:w-[22.5vw] h-[52vh] md:h-[58vh] cursor-pointer"
    >
      <div className="relative w-full h-full">
        {/* the portrait: monochrome, crisp, sinking into black at the foot */}
        <div className="absolute inset-0 overflow-hidden grayscale">
          {c.masked ? (
            <VintageFrame
              src={c.photo}
              mask={maskFor(c.photo)}
              alt={c.md ? `${c.md}, ${c.brand}` : c.brand}
              strength={0.85}
              className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <img
              src={c.photo}
              alt={c.brand}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          {c.video && (
            <video
              ref={vref}
              src={c.video}
              muted
              playsInline
              preload="metadata"
              onEnded={() => setVEnded(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                hovering && !vEnded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% via-black/55 via-75% to-black" />
        </div>

        {/* who it is; the detail rises on hover */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 text-center translate-y-[46%] group-hover:translate-y-0 transition-transform duration-500 ease-out">
          {c.md && <p className="font-brittany text-[2.6rem] text-white leading-none mb-2">{c.md}</p>}
          <p className="text-white/85 font-light text-base leading-snug">{c.brand}</p>
          <p className="mt-3 text-white/60 text-xs font-light leading-relaxed line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {c.blurb}
          </p>
          <div className="mt-4 flex items-center justify-center gap-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <a
              href={`mailto:hello@theexpertsgroup.co.uk?subject=${encodeURIComponent(c.brand)}`}
              className="bg-[#9565FF] text-black px-5 py-2.5 text-xs hover:opacity-85 transition-opacity"
            >
              Contact us
            </a>
            <Link to={c.url} className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white transition-colors">
              The brand <ArrowUpRight size={13} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function BrandCarousel() {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const max = CARDS.length - VISIBLE;
  const prev = () => setI((v) => Math.max(0, v - 1));
  const next = () => setI((v) => Math.min(max, v + 1));

  return (
    <section ref={ref} className="relative bg-black text-white py-[18vh] overflow-hidden">
      <div className="px-6 md:px-12 max-w-[1700px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: EASE }}
          className="text-center"
        >
          <h2 className="type-quiet !font-bold text-[2.2rem] md:text-[4rem]">
            Find the brand
            <br />
            that fits.
          </h2>
          <p className="mt-6 text-white/65 font-light text-base md:text-lg max-w-[26em] mx-auto leading-relaxed">
            Every brand is led by someone who has already made the leap.
          </p>
        </motion.div>
      </div>

      {/* the carousel */}
      <div className="mt-[7vh] overflow-hidden melt-x">
        <motion.div
          animate={{ x: `calc(-${i} * (min(78vw, 22.5vw) + 1.25rem))` }}
          transition={{ type: 'spring', stiffness: 140, damping: 26 }}
          className="md-strip flex gap-5 px-6 md:px-12 w-max"
        >
          {CARDS.map((c, idx) => (
            <Card key={c.key} c={c} index={idx} />
          ))}
        </motion.div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-3">
        <button
          onClick={prev}
          disabled={i === 0}
          aria-label="Previous brands"
          className="w-12 h-12 rounded-full bg-white/[0.07] flex items-center justify-center
            hover:bg-white hover:text-black transition-colors disabled:opacity-25 disabled:pointer-events-none"
        >
          <ArrowLeft size={17} strokeWidth={1.5} />
        </button>
        <button
          onClick={next}
          disabled={i === max}
          aria-label="More brands"
          className="w-12 h-12 rounded-full bg-white/[0.07] flex items-center justify-center
            hover:bg-white hover:text-black transition-colors disabled:opacity-25 disabled:pointer-events-none"
        >
          <ArrowRight size={17} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
}
