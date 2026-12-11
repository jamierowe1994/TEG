import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X, CalendarDays, Wrench, Quote, PiggyBank } from 'lucide-react';
import { EASE } from '../experience/motion';

// What changes: Midday's "less admin, more focus" rhythm on black. A centred
// title and one line under it, then hairline boxes - three across, then one
// box beside a wider light one that carries the number that matters. Each box
// opens into a dark panel with the detail; click off, or Escape, to close.

const TILES = [
  {
    key: 'diary',
    label: 'Your diary',
    n: '01.',
    brand: 'The Property Experts',
    Icon: CalendarDays,
    head: 'Your Diary Is Your Own',
    blurb: 'The school run, the training run, the long lunch. You decide what the day looks like, not a rota.',
    panel: {
      lede: 'Work the hours that fit your life, not the other way round.',
      body: [
        'There is no office to be seen in and no rota to work around. Viewings, valuations and calls go where you put them, and the rest of the day is yours.',
        'Most of our people build the week around the things that used to be squeezed out: the school gate, the gym, the parents, the long weekend. The work still gets done. It just gets done on your terms.',
      ],
      points: [
        ['No fixed hours', 'Start when you like, finish when the work is done.'],
        ['No commute', 'You work from home, from the car, from wherever the next appointment is.'],
        ['No permission needed', 'Holidays, half days and the afternoon off are your decision.'],
      ],
    },
  },
  {
    key: 'craft',
    label: 'Your craft',
    n: '02.',
    brand: 'The Letting Experts',
    Icon: Wrench,
    head: 'Do What You Are Good At',
    blurb: 'Compliance, marketing, technology and the back-office sit with us. Your day goes on the work only you can do.',
    panel: {
      lede: 'Nobody over your shoulder. Everything under your feet.',
      body: [
        'No micromanagement, no arbitrary targets, nobody asking why you left the office at three. You are trusted to run your own business, and we build the ground it stands on.',
        'That starts with a five-day induction and carries on with a Success Coach, a step-by-step Success Blueprint, and training that keeps you and your clients on the right side of the legislation.',
      ],
      points: [
        ['We handle', 'Compliance, client accounting, marketing, the tech stack and the admin.'],
        ['We teach', 'A five-day induction, ongoing online training and in-person events.'],
        ['You do', 'The relationships, the deals and the service only you can give.'],
      ],
    },
  },
  {
    key: 'voices',
    label: 'Our people',
    n: '03.',
    brand: 'The Mortgage Experts',
    Icon: Quote,
    head: 'What Our People Say',
    blurb: 'Not the brochure version. The people already running their own business with us, in their own words.',
    panel: {
      lede: 'The people who have already made the move.',
      quotes: [
        {
          quote: 'With The Letting Experts I can provide a personable and collaborative service to my clients without compromising on standards, accountability, compliance and security.',
          who: 'Dan Richards',
          where: 'Wolverhampton',
        },
        {
          quote: 'The combination of industry leading software and ongoing support allows my business to grow and ensures my landlords are compliant at all times, which is invaluable for me.',
          who: 'Rhiannon Dodge',
          where: 'Teignbridge & Torbay',
        },
        {
          quote: "I've always had a passion for lettings. The Letting Experts model allows me to run my own business and provide exceptional service without compromising on my family life.",
          who: 'Bernadine Williams',
          where: 'Herts & Beds',
        },
        {
          quote: "The Letting Experts' customer-first mindset aligns perfectly with my values and high standards. Exactly what I need to grow and make a meaningful impact in the industry.",
          who: 'James Crumpton',
          where: 'Bristol',
        },
      ],
    },
  },
  {
    key: 'money',
    label: 'Getting started',
    n: '04.',
    brand: 'Fine & Country',
    Icon: PiggyBank,
    head: 'Start without Betting the House',
    blurb: 'A low set-up cost and no premises to fund. The step into your own business is smaller than most people expect.',
    panel: {
      lede: 'What it costs to start, and what our agents actually earn.',
      body: [
        'There are no premises to lease, no staff to carry and no fit-out to fund. You pay a set-up cost, and from there the business runs on the fee you earn.',
        'Our brands pay between 50% and 80% of the fee to the agent who earned it. That single number is why the same amount of work pays so differently here.',
      ],
      figures: [
        ['Set-up cost', 'From £X,XXX', 'Confirm figure'],
        ['Your share of the fee', '50 - 80%', 'Depending on brand'],
        ['Premises to fund', 'None', 'You work from home'],
        ['Typical first-year earnings', '£XX,XXX', 'Confirm figure'],
      ],
    },
  },
];


const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.85, ease: EASE, delay },
});

function Box({ tile, index, onOpen, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(tile.key)}
      {...rise(index * 0.07)}
      aria-haspopup="dialog"
      aria-label={`${tile.head}. Open for more`}
      className={`p-box group text-left p-6 md:p-7 flex flex-col
        outline-none focus-visible:ring-1 focus-visible:ring-white/70 ${className}`}
    >
      <span className="flex items-start justify-between gap-4 mb-3">
        <span className="text-[0.8rem] font-light text-white/45">{tile.label}</span>
        <ArrowUpRight
          size={16}
          strokeWidth={1.4}
          className="text-white/30 transition-all duration-300 group-hover:text-[#9565FF] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
      <span>
        <span className="block font-light text-white text-[1.3rem] md:text-[1.4rem] leading-[1.2]">{tile.head}</span>
        <span className="mt-2.5 block text-[0.9rem] leading-[1.6] font-light text-white/50 max-w-[34em]">
          {tile.blurb}
        </span>
      </span>
    </motion.button>
  );
}

// the wide light box: the number the whole model turns on
function Summary({ onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen('money')}
      {...rise(0.21)}
      aria-haspopup="dialog"
      aria-label="Your share of the fee: 50 to 80 percent. Open for more"
      className="p-box-light group text-left p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-8
        md:col-span-2 outline-none focus-visible:ring-1 focus-visible:ring-white/70"
    >
      <span className="flex flex-col self-start">
        <span className="text-[0.8rem] font-light text-black/50 mb-3">As it adds up</span>
        <span>
          <span className="block font-light text-[1.3rem] md:text-[1.4rem] leading-[1.2]">What You Keep from Every Fee</span>
          <span className="mt-2.5 block text-[0.9rem] leading-[1.6] font-light text-black/55 max-w-[30em]">
            Paid to the agent who earned it, depending on the brand. The same work pays very differently here.
          </span>
        </span>
      </span>
      <span className="font-extralight tracking-[-0.02em] leading-none text-[3.6rem] md:text-[5rem] whitespace-nowrap">
        50-80%
      </span>
    </motion.button>
  );
}

function Panel({ tile, onClose }) {
  const { Icon, panel } = tile;
  const dim = 'rgba(216,216,216,0.6)';
  const rule = 'rgba(255,255,255,0.12)';

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end md:items-center justify-center p-0 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-default"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`panel-${tile.key}`}
        data-lenis-prevent
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.5, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full md:max-w-[1040px] max-h-[92vh] md:max-h-[86vh] overflow-y-auto
          bg-[#0b0b0b] border border-white/[0.12] text-white p-7 md:p-14"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 md:top-7 md:right-7 grid place-items-center w-10 h-10 border border-white/20
            text-white/70 hover:text-white hover:border-white/60 transition-colors"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="flex items-center gap-3 text-white/45">
          <Icon size={20} strokeWidth={1.4} aria-hidden="true" />
          <span className="text-[0.8rem] font-light">{tile.label}</span>
        </div>

        <h3
          id={`panel-${tile.key}`}
          className="mt-8 font-light text-[2rem] md:text-[2.8rem] leading-[1.08] max-w-[14em]"
        >
          {tile.head}
        </h3>
        <p className="mt-4 text-[1.05rem] md:text-[1.15rem] leading-[1.55] font-light max-w-[30em]" style={{ color: dim }}>
          {panel.lede}
        </p>

        {panel.body && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            {panel.body.map((p) => (
              <p key={p} className="text-[0.95rem] leading-[1.7] font-light" style={{ color: dim }}>
                {p}
              </p>
            ))}
          </div>
        )}

        {panel.points && (
          <ul className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8 border-t" style={{ borderColor: rule }}>
            {panel.points.map(([t, d]) => (
              <li key={t} className="py-5 md:py-6 border-b md:border-b-0" style={{ borderColor: rule }}>
                <span className="block text-[0.8rem] font-light text-white/45">{t}</span>
                <span className="mt-2 block text-[0.95rem] leading-[1.55] font-light">{d}</span>
              </li>
            ))}
          </ul>
        )}

        {panel.quotes && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t" style={{ borderColor: rule }}>
            {panel.quotes.map((q) => (
              <blockquote key={q.who} className="py-6 border-b" style={{ borderColor: rule }}>
                <p className="text-[0.98rem] leading-[1.6] font-light">"{q.quote}"</p>
                <footer className="mt-4 text-[0.8rem] font-light" style={{ color: dim }}>
                  {q.who}, {q.where}
                </footer>
              </blockquote>
            ))}
          </div>
        )}

        {panel.figures && (
          <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 border-t" style={{ borderColor: rule }}>
            {panel.figures.map(([label, value, note]) => (
              <div key={label} className="py-6 pr-6 border-b" style={{ borderColor: rule }}>
                <dt className="text-[0.8rem] font-light text-white/45">{label}</dt>
                <dd className="mt-3 font-extralight tracking-[-0.02em] text-[1.6rem] md:text-[2rem] leading-none">
                  {value}
                </dd>
                <dd className="mt-2 text-[0.78rem] font-light" style={{ color: dim }}>
                  {note}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a href="mailto:hello@theexpertsgroup.co.uk?subject=Partnership" className="btn-plain is-purple">
            Start a conversation
          </a>
          <button type="button" onClick={onClose} className="link-quiet inline-flex items-center gap-2 text-sm">
            Back to the page <ArrowRight size={14} strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WhatChanges() {
  const [open, setOpen] = useState(null);
  const tile = open ? TILES.find((t) => t.key === open) : null;
  const [diary, craft, voices, money] = TILES;

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <section className="relative bg-black py-[16vh] px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center">
          <motion.h2 {...rise(0)} className="type-quiet text-white text-[2.2rem] md:text-[3.2rem] leading-[1.08] text-balance">
            The Work Stays Yours.
            <br className="hidden sm:block" />{' '}
            Everything Else Changes.
          </motion.h2>
          <motion.p {...rise(0.08)} className="mt-5 mx-auto max-w-[34em] text-white/55 font-light text-[1rem] md:text-[1.1rem] leading-[1.6]">
            Your diary, your clients and your name over the door. The brand, the
            technology and the back-office are ours to worry about.
          </motion.p>
        </div>

        <div className="mt-[8vh] grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <Box tile={diary} index={0} onOpen={setOpen} />
          <Box tile={craft} index={1} onOpen={setOpen} />
          <Box tile={voices} index={2} onOpen={setOpen} />
          <Box tile={money} index={3} onOpen={setOpen} />
          <Summary onOpen={setOpen} />
        </div>
      </div>

      <AnimatePresence>
        {tile && <Panel key={tile.key} tile={tile} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}
