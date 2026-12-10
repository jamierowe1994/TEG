import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Wifi, Search, CircleUserRound, SlidersHorizontal, Compass, Megaphone, ShieldCheck, CalendarDays,
} from 'lucide-react';
import { EASE } from '../experience/motion';
import { VACANCIES } from '../lib/vacancies';

// The last word. Three quiet lines, then the corner of a laptop rising out
// of the black, its screen set out like a desktop: a purple "Apply here"
// with the group's work landing as notifications under it, today's diary,
// and a photo from the summit running off the edge.
// The lid, the menu bar and the button are one tilted plane, so the button
// sits at exactly the screen's angle. The whole thing sinks into black at
// the bottom and carries on into the footer.

// every measure on the laptop is a multiple of --u, so it scales as one
const u = (n) => `calc(var(--u) * ${n})`;

// the tilt: the top edge climbs to the right, the verticals stay upright
const TILT = 'skewY(-11.5deg)';

function useClock() {
  const read = () => {
    const d = new Date();
    const day = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const time = d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });
    return `${day}  ${time}`;
  };
  const [now, setNow] = useState(read);
  useEffect(() => {
    const id = setInterval(() => setNow(read()), 20000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// a desktop widget: frosted glass on the dark screen
function Widget({ top, right, width, children, className = '' }) {
  return (
    <div
      className={`absolute text-white bg-white/[0.07] border border-white/[0.09] backdrop-blur-md ${className}`}
      style={{ top: u(top), right: u(right), width: u(width), borderRadius: u(22), padding: u(20) }}
    >
      {children}
    </div>
  );
}

function Diary() {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const items = [
    ['10:00', 'Valuation'],
    ['12:30', 'Lunch, an actual one'],
    ['15:15', 'School run'],
    ['16:00', 'Call with your Success Coach'],
  ];
  return (
    <Widget top={70} right={512} width={340}>
      <p className="flex items-center justify-between text-white/50" style={{ fontSize: u(12.5) }}>
        <span>Your day</span>
        <CalendarDays strokeWidth={1.6} style={{ width: u(15), height: u(15) }} />
      </p>
      <p className="font-medium" style={{ fontSize: u(19), marginTop: u(6) }}>{today}</p>
      <div style={{ marginTop: u(14) }}>
        {items.map(([t, label]) => (
          <p
            key={t}
            className="flex items-center border-t border-white/[0.08]"
            style={{ gap: u(14), padding: `${u(9)} 0`, fontSize: u(13.5) }}
          >
            <span className="text-white/45 tabular-nums" style={{ width: u(40) }}>{t}</span>
            <span className="w-[3px] self-stretch rounded-full bg-[#9565FF]" />
            <span className="text-white/85">{label}</span>
          </p>
        ))}
      </div>
    </Widget>
  );
}

function Photo() {
  return (
    <div
      className="absolute overflow-hidden border border-white/[0.09]"
      style={{ top: u(70), right: u(874), width: u(380), height: u(250), borderRadius: u(22) }}
    >
      <img src="/media/poster-summit.jpg" alt="" className="w-full h-full object-cover" />
      <span
        className="absolute inset-x-0 bottom-0 text-white"
        style={{ padding: `${u(28)} ${u(18)} ${u(14)}`, fontSize: u(13), background: 'linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0))' }}
      >
        Business Success Summit
      </span>
    </div>
  );
}

const NOTES = [
  [Compass, 'Your Success Coach', 'Your call is booked for 4pm'],
  [Megaphone, 'Marketing', 'Your new listing is live'],
  [ShieldCheck, 'Compliance', 'This month’s checks are done'],
];

function Notes() {
  return (
    <div className="absolute" style={{ top: u(256), right: u(150), width: u(340) }}>
      {NOTES.map(([Icon, title, text], i) => (
        <div
          key={title}
          className="flex items-center text-white bg-white/[0.07] border border-white/[0.09] backdrop-blur-md"
          style={{ gap: u(12), padding: `${u(13)} ${u(16)}`, borderRadius: u(18), marginTop: i ? u(10) : 0 }}
        >
          <span
            className="grid place-items-center shrink-0 bg-[#9565FF] text-white"
            style={{ width: u(34), height: u(34), borderRadius: u(9) }}
          >
            <Icon strokeWidth={1.7} style={{ width: u(17), height: u(17) }} />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block font-medium truncate" style={{ fontSize: u(13.5) }}>{title}</span>
            <span className="block text-white/60 truncate" style={{ fontSize: u(12.5), marginTop: u(3) }}>{text}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function Laptop() {
  const now = useClock();
  return (
    <div
      className="absolute top-0 right-[4vw] md:right-[25vw] w-[150vw] md:w-[105vw] h-[150vh]"
      style={{
        transform: TILT,
        transformOrigin: 'top right',
        // the lid's edge: a sliver of brushed metal along the top and down the right
        background: 'linear-gradient(to left, #101011 0%, #8a8b91 16%, #3a3b3f 55%, #161617 100%) right / calc(var(--u) * 13) 100% no-repeat, linear-gradient(to bottom, #77787e, #232326) top / 100% calc(var(--u) * 3) no-repeat, #0a0a0b',
        borderTopRightRadius: u(40),
        paddingTop: u(3),
        paddingRight: u(13),
      }}
    >
      {/* the glass: a black bezel round a display that is only just lit */}
      <div
        className="relative w-full h-full bg-[#050506]"
        style={{ borderTopRightRadius: u(30), paddingTop: u(11), paddingRight: u(11) }}
      >
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            borderTopRightRadius: u(20),
            background:
              'radial-gradient(120% 70% at 78% 0%, #151b26 0%, #0b0e14 34%, #050608 68%, #030304 100%)',
          }}
        >
          {/* the notch */}
          <div
            className="absolute top-0 bg-[#050506]"
            style={{ right: u(560), width: u(172), height: u(30), borderRadius: `0 0 ${u(11)} ${u(11)}` }}
          />

          {/* the menu bar */}
          <div
            className="absolute flex items-center text-white"
            style={{ top: u(13), right: u(26), gap: u(22), fontSize: u(15) }}
          >
            {[Wifi, Search, CircleUserRound, SlidersHorizontal].map((Icon, i) => (
              <Icon key={i} strokeWidth={2} style={{ width: u(17), height: u(17) }} />
            ))}
            <span className="font-medium whitespace-pre" style={{ marginLeft: u(4) }}>{now}</span>
          </div>

          {/* the desktop: a photo, today's diary, notifications of work landing */}
          <Notes />
          <Photo />
          <Diary />

          {/* the thing to press */}
          <Link
            to="/vacancies"
            className="group absolute block bg-[#9565FF] hover:bg-[#A47BFF] text-white transition-colors duration-300"
            style={{ top: u(70), right: u(150), width: u(340), borderRadius: u(22), padding: `${u(22)} ${u(24)} ${u(24)}` }}
          >
            <span className="flex items-center justify-between text-white/75" style={{ fontSize: u(13) }}>
              <span>The Experts Group</span>
              <span>{VACANCIES.length} open roles</span>
            </span>
            <span className="flex items-end justify-between" style={{ marginTop: u(58) }}>
              <span className="font-medium leading-none" style={{ fontSize: u(46) }}>Apply here</span>
              <span
                className="grid place-items-center rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#9565FF] transition-colors duration-300"
                style={{ width: u(46), height: u(46) }}
              >
                <ArrowUpRight strokeWidth={1.6} style={{ width: u(20), height: u(20) }} />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function FinalCta() {
  return (
    <section className="relative bg-black text-white overflow-hidden pt-[18vh]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 1.1, ease: EASE }}
        className="text-center px-6"
      >
        <p className="font-light text-white/40 text-sm md:text-base">The Experts Group</p>
        <h2 className="mt-8 type-quiet text-[2.3rem] md:text-[3.9rem] leading-[1.12]">
          Make a change.
          <br />
          Do something
          <br />
          you&rsquo;re proud of.
        </h2>
      </motion.div>

      {/* the stage: the laptop's corner, sinking into the black */}
      <div className="relative mt-[9vh] h-[58vh] md:h-[74vh] [--u:0.175vw] md:[--u:min(1px,0.0695vw)]">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={{ duration: 1.3, ease: EASE }}
          className="absolute inset-0"
        >
          <Laptop />
        </motion.div>
        <div
          className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 48%, #000 86%)' }}
        />
      </div>
    </section>
  );
}
