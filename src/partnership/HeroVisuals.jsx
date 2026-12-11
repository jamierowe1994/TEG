import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search } from 'lucide-react';
import { EASE } from '../experience/motion';

// What sits inside the hero's textured box. Midday shows its dashboard; we
// are not software, so this shows the work of running a business: a week
// on your own, packed with admin, flipping to a week with the group, where
// the admin melts away and leaves the real work and your life. Every admin
// job is one the site already says the group takes on (WhatChanges panels).

// The UI cards are drawn at a fixed size and scaled to fit, so they keep
// their proportions and detail from a phone up to a wide screen.
const STAGE_W = 1000;
const STAGE_H = 667;

function Stage({ children, className = '' }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fit = () => setScale(el.clientWidth / STAGE_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`relative w-full h-full overflow-hidden ${className}`}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

// the shared window chrome: the group's name, a search line, an avatar
function Chrome({ title, children }) {
  return (
    <div className="absolute inset-0 bg-white text-[#111] flex flex-col">
      <div className="h-[58px] shrink-0 border-b border-black/[0.08] flex items-center px-6 gap-6">
        <span className="font-bold tracking-[-0.03em] text-[15px]">The Experts Group</span>
        <span className="flex items-center gap-2 text-[13px] text-black/35 font-light">
          <Search size={13} strokeWidth={1.6} /> {title}
        </span>
        <span className="ml-auto w-8 h-8 rounded-full bg-[#111] text-white grid place-items-center text-[11px] tracking-[0.02em]">
          YOU
        </span>
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  );
}

/* ── The week ─────────────────────────────────────────────────────── */

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
// [day, start hour, length in hours, label, kind]
const ADMIN = [
  [0, 8, 1.5, 'Compliance checks', 'admin'], [0, 13, 2, 'Chase invoices', 'admin'],
  [1, 9, 1, 'Update the website', 'admin'], [1, 14, 2.5, 'Client accounts', 'admin'],
  [2, 8, 2, 'Write the listings', 'admin'], [2, 15, 1.5, 'IT problem', 'admin'],
  [3, 10, 1.5, 'New legislation', 'admin'], [3, 13, 1, 'Social posts', 'admin'],
  [4, 8, 1, 'Paperwork', 'admin'], [4, 11, 2, 'Bookkeeping', 'admin'], [4, 15, 2, 'Training plan', 'admin'],
];
const WORK = [
  [0, 10, 1, 'Valuation', 'work'], [0, 15.5, 1, 'Viewing', 'work'],
  [1, 8.5, 0.5, 'School run', 'life'], [1, 11, 1.5, 'Valuation', 'work'],
  [2, 10.5, 1, 'Viewing', 'work'], [2, 13, 3, 'Afternoon off', 'life'],
  [3, 7.5, 1, 'Gym', 'life'], [3, 11, 1, 'Client lunch', 'work'],
  [4, 9.5, 1, 'Valuation', 'work'], [4, 15, 1.5, 'School run', 'life'],
];
const HOUR0 = 7;
const HOURS = 11;

function WeekCard({ play }) {
  const [after, setAfter] = useState(false);
  useEffect(() => {
    if (!play) return undefined;
    setAfter(false);
    const id = setInterval(() => setAfter((a) => !a), 3600);
    return () => clearInterval(id);
  }, [play]);

  const rowH = 44;
  const block = ([d, h, len, label, kind], i, show) => (
    <motion.div
      key={`${kind}-${i}`}
      initial={false}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.96, filter: show ? 'blur(0px)' : 'blur(3px)' }}
      transition={{ duration: 0.7, ease: EASE, delay: show ? 0.25 + (i % 5) * 0.05 : (i % 6) * 0.04 }}
      className="absolute left-1.5 right-1.5 px-2.5 py-1.5 text-[11.5px] leading-[1.25] overflow-hidden"
      style={{
        top: (h - HOUR0) * rowH + 2,
        height: len * rowH - 4,
        left: `calc(${(d / 5) * 100}% + 6px)`,
        width: `calc(${100 / 5}% - 12px)`,
        right: 'auto',
        backgroundColor: kind === 'admin' ? 'rgba(0,0,0,0.06)' : kind === 'work' ? '#111' : '#ffffff',
        color: kind === 'work' ? '#D8D8D8' : 'rgba(0,0,0,0.7)',
        border: kind === 'life' ? '1px solid rgba(0,0,0,0.18)' : 'none',
        backgroundImage: kind === 'admin'
          ? 'repeating-linear-gradient(135deg, rgba(0,0,0,0.035) 0 6px, transparent 6px 12px)'
          : undefined,
      }}
    >
      {label}
    </motion.div>
  );

  return (
    <Chrome title="Your week">
      <div className="px-8 pt-6 h-full flex flex-col">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[30px] font-light leading-[1.1] tracking-[-0.01em]">
              {after ? 'Your week, with the group.' : 'Your week, on your own.'}
            </p>
            <p className="mt-2 text-[13.5px] font-light text-black/45">
              {after ? 'The admin is ours. What is left is the work, and your life.' : 'Every job a business needs, and all of it yours.'}
            </p>
          </div>
          <div className="flex text-[12.5px] border border-black/[0.1]">
            <span className={`px-3.5 py-1.5 transition-colors ${after ? 'text-black/40' : 'bg-[#111] text-white'}`}>On your own</span>
            <span className={`px-3.5 py-1.5 transition-colors ${after ? 'bg-[#111] text-white' : 'text-black/40'}`}>With the group</span>
          </div>
        </div>

        <div className="mt-5 flex-1 min-h-0 flex">
          <div className="w-11 shrink-0 pt-7">
            {Array.from({ length: HOURS }).map((_, i) => (
              <div key={i} style={{ height: rowH }} className="text-[10.5px] text-black/30 -mt-1.5">
                {String(HOUR0 + i).padStart(2, '0')}:00
              </div>
            ))}
          </div>
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="h-7 grid grid-cols-5 text-[12px] text-black/45">
              {DAYS.map((d) => <span key={d} className="pl-2">{d}</span>)}
            </div>
            <div className="relative flex-1 border-t border-l border-black/[0.08]">
              {Array.from({ length: HOURS }).map((_, i) => (
                <div key={i} className="absolute inset-x-0 border-b border-black/[0.05]" style={{ top: (i + 1) * rowH }} />
              ))}
              {DAYS.map((d, i) => (
                <div key={d} className="absolute inset-y-0 border-r border-black/[0.06]" style={{ left: `${((i + 1) / 5) * 100}%` }} />
              ))}
              {ADMIN.map((b, i) => block(b, i, !after))}
              {WORK.map((b, i) => block(b, i, after))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

export default function HeroVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.6 });
  return (
    <div ref={ref} className="w-full h-full shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)]">
      <Stage><WeekCard play={inView} /></Stage>
    </div>
  );
}
