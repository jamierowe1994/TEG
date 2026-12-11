import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Diamond, LifeBuoy, PoundSterling, UserCheck, X } from 'lucide-react';
import ExperienceNav from '../experience/ExperienceNav';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import { EASE } from '../experience/motion';
import { VACANCIES } from '../lib/vacancies';
import Ribbons from '../experience/Ribbons';

// Vacancies. Pure black. The top is split in two: on the left the line and a
// short list to pick from, one entry per brand with a role open; on the right
// ribbons of light that never stop moving, with the picked role named in the
// middle of them. "Find out more" lifts them a little and opens a short
// conversation in front: a set of ready questions about that brand,
// each answered from the role's own copy. Below, the same roles are set
// straight onto the black, one row each.

const WORDS = '#D8D8D8';
const DIM = 'rgba(216,216,216,0.62)';
const PAD = 'px-6 md:px-10';
const SLOW = 'duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]';

// "OTE £60,000 to £100,000+" → { from: '£60k', to: '£100k+' }
function ote(salary) {
  const nums = salary.match(/£[\d,]+\+?/g) || [];
  const k = (n) => n.replace(/,000/, 'k');
  return { from: k(nums[0] || ''), to: k(nums[1] || nums[0] || '') };
}

// the opening question of each role, used as its hook
const hook = (v) => v.intro.split('?')[0] + '?';

const ASK = 'mailto:hello@theexpertsgroup.co.uk?subject=Which%20brand%20fits%20me';

// The ready questions for a brand. Every answer is that role's own copy from
// lib/vacancies, nothing written here. Set-up cost and remote/office are
// not asked yet: the site copy says nothing about either, and those are not
// facts to guess at. Add them with `todo: true` removed once the real
// answers are supplied.
function questionsFor(v) {
  return [
    { key: 'earn', icon: PoundSterling, label: 'What could I earn?', lead: `On-target earnings: ${v.salary.replace(/^OTE\s*/, '')}.`, list: v.earnings },
    { key: 'support', icon: LifeBuoy, label: 'What support do I get?', lead: `${v.provides.length} things come with the partnership.`, items: v.provides },
    { key: 'fit', icon: UserCheck, label: 'Who are you looking for?', lead: 'We are looking for:', list: v.lookingFor },
    { key: 'brand', icon: Building2, label: `What is ${v.brand}?`, text: v.about },
  ];
}

function Action({ to, href, children }) {
  const cls =
    'group flex items-center justify-between gap-10 w-full sm:w-[15.5rem] pb-3 border-b border-current text-[0.78rem] tracking-[0.08em] uppercase transition-colors duration-300 hover:text-[#9565FF]';
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return to ? <Link to={to} className={cls}>{inner}</Link> : <a href={href} className={cls}>{inner}</a>;
}

// one answer in the conversation
function Answer({ q }) {
  if (q.todo) {
    return (
      <div className="border border-dashed border-[#9565FF]/60 px-4 py-3">
        <p className="text-[0.66rem] tracking-[0.12em] uppercase text-[#B78AF7]">Placeholder</p>
        <p className="mt-1.5" style={{ color: DIM }}>Answer to be confirmed. Nothing has been written for this question yet.</p>
      </div>
    );
  }
  return (
    <div>
      {q.lead && <p>{q.lead}</p>}
      {q.text && <p>{q.text}</p>}
      {q.list && (
        <ul className="mt-3 space-y-2">
          {q.list.map((line) => (
            <li key={line} className="flex gap-3">
              <span className="mt-[0.62em] h-px w-3 shrink-0 bg-current opacity-50" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}
      {q.items && (
        <ul className="mt-3 space-y-3.5">
          {q.items.map((it) => (
            <li key={it.title}>
              <p className="font-medium">{it.title}</p>
              <p className="mt-0.5" style={{ color: DIM }}>{it.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Dots() {
  return (
    <span className="inline-flex items-center gap-1.5 h-6" aria-label="Finding the answer">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-[#D8D8D8]"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

// the conversation: the line, the box where the answers land, and the ready
// questions under it
function Talk({ v, onClose, onBusy, onBeat }) {
  const questions = useMemo(() => questionsFor(v), [v]);
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const scroller = useRef(null);
  const lastAsk = useRef(null);
  const timer = useRef(0);

  // a new brand starts a new conversation
  useEffect(() => {
    clearTimeout(timer.current);
    setLog([]);
    setBusy(false);
    onBusy(false);
    return () => clearTimeout(timer.current);
  }, [v.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const asked = new Set(log.map((l) => l.key));
  const left = questions.filter((q) => !asked.has(q.key));

  const ask = (q) => {
    if (busy) return;
    setLog((l) => [...l, { key: q.key, q, answered: false }]);
    setBusy(true);
    onBusy(true);
    timer.current = setTimeout(() => {
      setLog((l) => l.map((e) => (e.key === q.key ? { ...e, answered: true } : e)));
      setBusy(false);
      onBusy(false);
      onBeat();
    }, 950);
  };

  // bring the question just asked to the top of the box, so a long answer
  // is read from its start
  useEffect(() => {
    const box = scroller.current;
    const el = lastAsk.current;
    if (!box || !el) return;
    box.scrollTo({ top: Math.max(0, el.offsetTop - 14), behavior: 'smooth' });
  }, [log]);

  return (
    <div className="relative z-10 w-full max-w-[37rem] mx-auto py-12 lg:py-0" style={{ color: WORDS }}>
      {/* a soft shadow behind the words, so they hold against the ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 inset-y-2 lg:-inset-x-12 lg:-inset-y-10 -z-10"
        style={{ background: 'radial-gradient(closest-side, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.3) 75%, rgba(0,0,0,0))' }}
      />
      <h2 className="type-tight text-center text-[clamp(1.2rem,6vw,2.2rem)] lg:text-[clamp(1.75rem,2.9vw,2.75rem)]" style={{ lineHeight: 1.12 }}>
        Brilliant.
        <br />
        What would you like to know?
      </h2>

      <div
        className="relative mt-6 md:mt-8 rounded-[14px] border border-[#9565FF]/55 bg-[#0c0c0c]/90 backdrop-blur-md"
        style={{ boxShadow: '-22px -8px 70px -26px rgba(149,101,255,0.7), 0 0 0 1px rgba(149,101,255,0.12)' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 z-10 grid place-items-center w-8 h-8 rounded-full text-[#D8D8D8]/60 hover:text-[#D8D8D8] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={16} strokeWidth={1.5} />
        </button>

        <div
          ref={scroller}
          data-lenis-prevent
          role="log"
          aria-live="polite"
          className="relative overflow-y-auto overscroll-contain pl-5 pr-12 pt-4 pb-2 text-[0.95rem] leading-[1.5] [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]"
          style={{ maxHeight: 'min(23rem, max(10rem, 100svh - 29rem))' }}
        >
          {log.length === 0 && (
            <p className="min-h-[4.25rem]" style={{ color: 'rgba(216,216,216,0.66)' }}>
              Pick a question below to find out more about {v.brand}.
            </p>
          )}
          {log.map((e, i) => (
            <div key={e.key} ref={i === log.length - 1 ? lastAsk : null} className={i ? 'pt-6' : ''}>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="w-fit rounded-lg bg-white/[0.09] px-3 py-1.5"
              >
                {e.q.label}
              </motion.p>
              <div className="mt-3.5 pb-2">
                {e.answered ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                    <Answer q={e.q} />
                  </motion.div>
                ) : (
                  <Dots />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 px-3.5 pt-2 pb-3.5">
          <span className="inline-flex items-center gap-2 min-w-0 h-8 px-2.5 rounded-lg border border-white/[0.14] text-[0.8rem]">
            <Diamond size={8} strokeWidth={0} fill="currentColor" className="shrink-0" />
            <span className="truncate">{v.brand}</span>
          </span>
          <Link
            to={`/vacancies/${v.id}`}
            className="group shrink-0 inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[#9565FF] text-black text-[0.9rem] font-medium hover:bg-[#A67DFF] transition-colors"
          >
            See the full role
            <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {left.length > 0 && (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5 md:gap-2">
          {left.map((q) => (
            <button
              key={q.key}
              type="button"
              onClick={() => ask(q)}
              disabled={busy}
              className="inline-flex items-center gap-2 h-8 md:h-9 px-2.5 md:px-3 rounded-lg border border-white/25 bg-[#0c0c0c]/85 text-[0.78rem] md:text-[0.86rem] whitespace-nowrap hover:border-[#9565FF]/70 hover:bg-[#9565FF]/10 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <q.icon size={14} strokeWidth={1.5} className="hidden md:block text-[#B78AF7]" />
              {q.label}
            </button>
          ))}
        </div>
      )}

      <p className="mt-5 text-center text-[0.8rem] leading-[1.4]" style={{ color: 'rgba(216,216,216,0.66)' }}>
        Ready answers, taken from each role's details. Rather talk to a person?{' '}
        <a href={ASK} className="underline underline-offset-4 decoration-white/30 hover:decoration-white hover:text-[#D8D8D8]">
          Get in touch
        </a>
        .
      </p>
    </div>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [beat, setBeat] = useState(0);
  const total = VACANCIES.length;
  const v = VACANCIES[index];
  const pay = ote(v.salary);
  const stage = useRef(null);

  const pick = (i) => {
    setIndex(((i % total) + total) % total);
  };
  const group = useRef(null);
  const onKey = (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (index + d + total) % total;
    pick(next);
    group.current?.querySelectorAll('[role="radio"]')[next]?.focus();
  };

  const findOut = () => {
    setOpen(true);
    setBeat((b) => b + 1);
    // on a phone the ring is below the list: bring it up
    if (window.innerWidth < 1024 && stage.current) {
      const go = () => {
        if (window.__lenis) window.__lenis.scrollTo(stage.current, { offset: -12 });
        else stage.current.scrollIntoView({ behavior: 'smooth' });
      };
      setTimeout(go, 60);
    }
  };

  const rise = (delay) =>
    reduced ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } };

  return (
    <section
      className="relative lg:h-[100svh] lg:min-h-[44rem]"
      style={{
        color: WORDS,
        // the side of the square the ring lives in: as tall as the window
        // allows, but never so wide that the list beside it is squeezed
        '--sq': 'min(100svh - 1.25rem, 100vw - 28.5rem)',
        // the line is sized to fit the room that square leaves it
        '--h1': 'min(4.9vw, 4.9rem, (100vw - var(--sq) - 4.5rem) / 7.4)',
      }}
    >
      <div className={`${PAD} lg:h-full`}>
        {/* left: the line, and the list to pick from */}
        <div className="relative z-10 lg:w-[calc(100vw-var(--sq)-5.125rem)] lg:h-full flex flex-col pt-[7.5rem] md:pt-[9.5rem] lg:pt-[clamp(7.25rem,17svh,9.5rem)] lg:pb-10">
          <motion.h1 {...rise(0.2)} className="type-tight whitespace-nowrap text-[2.7rem] md:text-[4.9vw] lg:text-[length:var(--h1)]">
            Your next move
          </motion.h1>

          <motion.div {...rise(0.4)} className="mt-10 lg:mt-auto pt-0 lg:pt-8 md:max-w-[26rem]">
            <p className="text-[1.05rem] font-medium leading-[1.3]">Which brand fits you?</p>
            <p className="mt-1.5 text-[0.92rem] leading-[1.4]" style={{ color: DIM }}>
              {total} partner roles across the group. Pick one, then find out more about it.
            </p>

            <div ref={group} role="radiogroup" aria-label="Brand" onKeyDown={onKey} className="mt-6 md:mt-7">
              {VACANCIES.map((r, i) => {
                const on = i === index;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => pick(i)}
                    className="group flex w-full items-center gap-3.5 py-[0.5rem] text-left cursor-pointer"
                  >
                    <span
                      className={`grid place-items-center shrink-0 w-[1.05rem] h-[1.05rem] rounded-full border transition-colors duration-300 ${
                        on ? 'border-[#D8D8D8]' : 'border-white/25 group-hover:border-white/60'
                      }`}
                    >
                      <span className={`w-[0.5rem] h-[0.5rem] rounded-full bg-[#D8D8D8] transition-transform duration-300 ${on ? 'scale-100' : 'scale-0'}`} />
                    </span>
                    <span
                      className="text-[0.98rem] leading-[1.15] transition-colors duration-300 group-hover:text-[#D8D8D8]"
                      style={{ color: on ? WORDS : DIM }}
                    >
                      {r.brand}
                    </span>
                    <span
                      className={`ml-auto pl-3 whitespace-nowrap text-[0.72rem] tracking-[0.1em] uppercase tabular-nums transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`}
                    >
                      Up to {ote(r.salary).to}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 md:mt-9 flex items-center justify-between gap-4">
              <a
                href="#roles"
                className="group inline-flex items-center gap-2.5 h-11 px-5 border border-white/25 text-[0.88rem] hover:border-[#9565FF] transition-colors"
              >
                <ArrowDown size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                All roles
              </a>
              <button
                type="button"
                onClick={findOut}
                aria-expanded={open}
                className="group inline-flex items-center gap-2.5 h-11 px-5 bg-white text-black text-[0.88rem] font-medium hover:opacity-85 transition-opacity cursor-pointer"
              >
                Find out more
                <ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* right: ribbons of light. Closed, the picked role sits in the middle
          of them. Open, they lift a little and the conversation comes up in
          front */}
      <motion.div
        ref={stage}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut', delay: 0.2 }}
        className="relative mt-10 mx-4 mb-6 flex flex-col items-center justify-center lg:absolute lg:m-0 lg:right-2.5 lg:top-[5.5rem] lg:bottom-0 lg:w-[var(--sq)] lg:px-8"
      >
        {/* on "Find out more" the ribbons swing once round and grow as they
            go, opening up room for the conversation */}
        <div
          className={`pointer-events-none absolute inset-x-0 aspect-square ${
            open ? 'opacity-90 top-0 scale-100 lg:top-1/2 lg:-translate-y-[53%]' : 'opacity-100 top-1/2 -translate-y-1/2 scale-[0.86]'
          }`}
          style={{ transition: reduced ? 'none' : 'transform 3s cubic-bezier(0.65,0,0.35,1), opacity 1s ease' }}
        >
          <Ribbons phase={busy ? 'busy' : 'idle'} pulse={beat} turn={open ? 1 : 0} className="absolute inset-0 w-full h-full" />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div
              key="talk"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE, delay: reduced ? 0 : 0.9 } }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.3 } }}
              className="w-full"
            >
              <Talk v={v} onClose={() => setOpen(false)} onBusy={setBusy} onBeat={() => setBeat((b) => b + 1)} />
            </motion.div>
          ) : (
            <motion.div
              key="role"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative w-full aspect-square lg:aspect-auto grid place-items-center text-center"
            >
              {/* a soft shadow behind the words, so they hold against the ribbons */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 w-[76%] lg:w-[62%] aspect-[4/3] -translate-x-1/2 -translate-y-1/2"
                style={{ background: 'radial-gradient(closest-side, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0))' }}
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 1.3, ease: 'easeInOut', delay: 0.15 } }}
                  exit={{ opacity: 0, transition: { duration: 0.85, ease: 'easeInOut' } }}
                  className="relative w-[62%] md:w-[52%]"
                >
                  <p className="text-[0.66rem] md:text-[0.72rem] tracking-[0.1em] uppercase" style={{ color: DIM }}>{v.brand}</p>
                  <p className="mt-3 text-[1.4rem] md:text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.06] tracking-[-0.035em]">{v.role}</p>
                  <p className="mt-3 text-[0.72rem] tracking-[0.1em] uppercase">
                    Up to {pay.to} <span className="opacity-55">· OTE from {pay.from}</span>
                  </p>
                  <button
                    type="button"
                    onClick={findOut}
                    className="group mt-6 md:mt-8 inline-flex items-center gap-2 pb-1.5 border-b border-current text-[0.78rem] tracking-[0.08em] uppercase hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    Find out more
                    <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function RoleRow({ v, i }) {
  const pay = ote(v.salary);
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.06 }}
      className="border-t border-white/[0.14]"
    >
      <Link to={`/vacancies/${v.id}`} className="group block py-8 md:py-10">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 items-start">
          {/* number and brand */}
          <div className="col-span-12 md:col-span-3 flex md:block items-baseline gap-4">
            <span className="block text-[0.72rem] tracking-[0.1em]" style={{ color: DIM }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="md:mt-3 block text-[0.95rem] md:text-[1rem] leading-[1.25]">{v.brand}</span>
          </div>

          {/* the role and its question */}
          <div className="col-span-12 md:col-span-6 mt-4 md:mt-0">
            <h3 className="font-normal text-[1.6rem] md:text-[2.1rem] leading-[1.06] transition-transform duration-500 ease-out md:group-hover:translate-x-2">
              {v.role}
            </h3>
            <p className="mt-3 text-[0.95rem] leading-[1.5] max-w-[34em]" style={{ color: DIM }}>
              {hook(v)}
            </p>
          </div>

          {/* what it pays, with the arrow beside it */}
          <div className="col-span-12 md:col-span-3 mt-6 md:mt-0 flex items-start justify-between md:justify-end gap-5">
            <div className="md:text-right">
              <span className="block text-[2rem] md:text-[1.9rem] lg:text-[2.3rem] font-normal leading-none tracking-[-0.045em] whitespace-nowrap">
                {pay.to}
              </span>
              <span className="mt-2 block text-[0.66rem] tracking-[0.12em] uppercase whitespace-nowrap" style={{ color: DIM }}>
                OTE from {pay.from}
              </span>
            </div>
            <span
              className="grid place-items-center shrink-0 w-11 h-11 rounded-full border border-white/25
                transition-all duration-500 group-hover:bg-[#9565FF] group-hover:text-black group-hover:border-transparent
                group-hover:rotate-45"
            >
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </span>
          </div>
        </div>
      </Link>
    </motion.li>
  );
}

function Roles() {
  return (
    <section id="roles" className={`relative ${PAD} pt-[14vh] md:pt-[18vh] pb-[14vh]`} style={{ color: WORDS }}>
      <div className="grid grid-cols-12 gap-x-6 gap-y-6 items-end pb-10 md:pb-14">
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="col-span-12 md:col-span-8 font-light text-[2rem] md:text-[3.1rem] leading-[1.04] max-w-[15em]"
        >
          Roles with the brands, the group, and the people who run them.
        </motion.h2>
        <p className="col-span-12 md:col-span-4 md:text-right text-[0.72rem] tracking-[0.1em] uppercase" style={{ color: DIM }}>
          {VACANCIES.length} partner roles, nationwide
        </p>
      </div>

      <ul className="border-b border-white/[0.14]">
        {VACANCIES.map((v, i) => (
          <RoleRow key={v.id} v={v} i={i} />
        ))}
      </ul>

      <div className="mt-12 md:mt-16 grid grid-cols-12 gap-6 items-end">
        <p className="col-span-12 md:col-span-6 text-[1rem] leading-[1.45] max-w-[30em]" style={{ color: DIM }}>
          Every role here is a partner role: you run your own business under the brand, and the group handles the
          technology, compliance, marketing and back-office.
        </p>
        <div className="col-span-12 md:col-span-6 md:flex md:justify-end">
          <Action href={ASK}>Ask which brand fits</Action>
        </div>
      </div>
    </section>
  );
}

export default function Vacancies() {
  useLenis();
  // black behind the page and a dark scrollbar while it is up
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);
  return (
    <div className="min-h-screen overflow-x-clip bg-black text-white">
      <div className="grain" aria-hidden />
      <ExperienceNav dark />
      <Hero />
      <Roles />
      <HomeFooter />
    </div>
  );
}
