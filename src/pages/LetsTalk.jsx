import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import ExperienceNav from '../experience/ExperienceNav';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import { EASE } from '../experience/motion';
import { EXPERIENCE_BRANDS } from '../experience/brands';

// Let's talk: every way to reach the Group, on one black page. The two
// words fill the first screen with the address under them; then what you
// might be getting in touch about, each with its own way in; then the
// brands, for anyone who already knows which one they want.
//
// Only details that are real are shown. There is no phone number, postal
// address or form here until those are supplied: add them to WAYS.

const WORDS = '#D8D8D8';
const DIM = 'rgba(216,216,216,0.62)';
const PAD = 'px-6 md:px-10';
const LABEL = 'text-[0.72rem] md:text-[0.78rem] tracking-[0.08em] uppercase';

const EMAIL = 'hello@theexpertsgroup.co.uk';
const mail = (subject) => `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

const REASONS = [
  {
    title: 'Joining as a partner',
    text: 'Thinking about running your own business under one of our brands? Ask us anything, or read how it works first.',
    actions: [
      { label: 'Email us about partnership', href: mail('Partnership') },
      { label: 'How partnership works', to: '/partnership' },
    ],
  },
  {
    title: 'A role you have seen',
    text: 'Every open role is on the vacancies page, with what it pays and what comes with it. You can apply from there.',
    actions: [
      { label: 'See the vacancies', to: '/vacancies' },
      { label: 'Ask about a role', href: mail('A role I have seen') },
    ],
  },
  {
    title: 'Something else',
    text: 'Press, suppliers, events, or anything that does not fit above.',
    actions: [{ label: 'Email the team', href: mail('General enquiry') }],
  },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: 0.9, ease: EASE, delay },
});

function Action({ a }) {
  const cls =
    'group flex items-center justify-between gap-8 w-full md:w-[17rem] pb-3 border-b border-white/25 hover:border-white transition-colors text-[0.95rem]';
  const inner = (
    <>
      <span>{a.label}</span>
      <ArrowUpRight size={16} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );
  return a.to ? (
    <Link to={a.to} className={cls}>{inner}</Link>
  ) : (
    <a href={a.href} className={cls}>{inner}</a>
  );
}

// the address, with a button that copies it for anyone whose email does not
// open from a link
function Address() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // older browsers, or a page without clipboard permission
      const t = document.createElement('textarea');
      t.value = EMAIL;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(t);
      t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      t.remove();
      setCopied(ok);
    }
  };
  return (
    <div>
      <p className={LABEL} style={{ color: DIM }}>Email</p>
      <div className="mt-3 md:mt-4 flex flex-wrap items-center gap-x-5 gap-y-4">
        <a
          href={mail()}
          className="type-tight break-all text-[clamp(1.15rem,5.7vw,1.6rem)] md:text-[clamp(1.8rem,3.3vw,3.6rem)] !leading-[1.1] underline decoration-white/25 decoration-1 underline-offset-[0.22em] hover:decoration-white transition-colors"
        >
          {EMAIL}
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy the email address"
          className={`inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/[0.08] hover:bg-[#9565FF] hover:text-black transition-colors cursor-pointer ${LABEL}`}
        >
          {copied ? <Check size={14} strokeWidth={1.6} /> : <Copy size={14} strokeWidth={1.6} />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}

export default function LetsTalk() {
  useLenis();
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);

  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip" style={{ color: WORDS }}>
      <div className="grain" aria-hidden />
      <ExperienceNav />

      {/* the two words, and the address */}
      <section className={`relative min-h-[100svh] flex flex-col ${PAD} pt-[7.25rem] pb-9 md:pb-10`}>
        <div className="flex-1 flex items-center py-8">
          <motion.h1
            initial={{ opacity: 0, y: '0.2em' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            className="type-tight whitespace-nowrap text-[clamp(4rem,21vw,6.4rem)] md:text-[clamp(7rem,min(16.5vw,34svh),19rem)]"
          >
            Let&rsquo;s talk
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <Address />
          <p className="md:w-[19rem] text-[1rem] md:text-[1.02rem] leading-[1.42]">
            Tell us a little about you and what you are weighing up, and we will come back to you.
          </p>
        </motion.div>
      </section>

      {/* what it is about */}
      <section className={`relative ${PAD} pt-[12vh] md:pt-[16vh]`}>
        <motion.p {...rise(0)} className={LABEL} style={{ color: DIM }}>What it is about</motion.p>
        <ul className="mt-8 md:mt-10">
          {REASONS.map((r, i) => (
            <motion.li key={r.title} {...rise(i * 0.06)} className="border-t border-white/[0.14] py-9 md:py-12">
              <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-5 items-start">
                <h2 className="col-span-12 md:col-span-5 type-tight text-[1.9rem] md:text-[clamp(2rem,3.3vw,3.6rem)] !leading-[1.04]">
                  {r.title}
                </h2>
                <p className="col-span-12 md:col-span-4 text-[1rem] md:text-[1.02rem] leading-[1.5] max-w-[30em]" style={{ color: DIM }}>
                  {r.text}
                </p>
                <div className="col-span-12 md:col-span-3 flex flex-col gap-5 md:items-end mt-2 md:mt-0">
                  {r.actions.map((a) => (
                    <Action key={a.label} a={a} />
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* straight to a brand */}
      <section className={`relative ${PAD} pt-[12vh] md:pt-[16vh] pb-[6vh]`}>
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-8 items-start">
          <motion.div {...rise(0)} className="col-span-12 md:col-span-5">
            <p className={LABEL} style={{ color: DIM }}>Already know which brand?</p>
            <p className="mt-5 text-[1rem] md:text-[1.02rem] leading-[1.5] max-w-[24em]">
              Choose it and your email opens with the brand already in the subject, so it reaches the right people first.
            </p>
          </motion.div>
          <ul className="col-span-12 md:col-span-7">
            {EXPERIENCE_BRANDS.map((b, i) => (
              <motion.li key={b.id} {...rise((i % 4) * 0.04)}>
                <a
                  href={mail(b.name)}
                  className="group flex items-center justify-between gap-6 py-3 md:py-[0.9rem] text-white/55 hover:text-[#D8D8D8] transition-colors"
                >
                  <span className="type-tight !text-inherit text-[1.5rem] md:text-[clamp(1.6rem,2.5vw,2.7rem)] !leading-[1.08] transition-transform duration-500 ease-out md:group-hover:translate-x-2">
                    {b.name}
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.4} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
