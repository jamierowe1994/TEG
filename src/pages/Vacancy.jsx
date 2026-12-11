import React, { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import ExperienceNav from '../experience/ExperienceNav';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';
import { EASE } from '../experience/motion';
import { VACANCIES, findVacancy, WHO_THRIVES } from '../lib/vacancies';

// One role, in black like the rest of the site. The opening carries the
// name of the role, what it pays and the person who leads the brand; then
// the role is told in the same order every time: the role, what you earn,
// what we put behind you, who we are looking for, the brand, and an honest
// word about who thrives in the model. It ends on the way to apply and the
// next role along.

const WORDS = '#D8D8D8';
const DIM = 'rgba(216,216,216,0.62)';
const TELL = 'rgba(216,216,216,0.78)';
const LILAC = '#B78AF7';
const PAD = 'px-6 md:px-10';
const LABEL = 'text-[0.72rem] md:text-[0.78rem] tracking-[0.08em] uppercase';

// who leads each brand, and their picture. Names are as they appear
// elsewhere on the site.
const LEADS = {
  'the-property-experts': { name: 'Jim', photo: '/media/tpe-jim.jpg', pos: '30% 20%' },
  'fine-and-country': { name: 'Lee', photo: '/media/md-lee-p.png', pos: '50% 20%' },
  'the-lettings-experts': { name: 'Susan Liles', photo: '/media/tle-sue.jpg', pos: '50% 20%' },
  'the-mortgage-experts': { name: 'Gareth', photo: '/media/md-gareth-p.png', pos: '50% 20%' },
  'the-commercial-property-experts': { name: 'Steve Ball', photo: '/media/md-steve.jpg', pos: '50% 12%' },
  'the-auction-company': { name: 'Ray', photo: '/media/md-ray-p.png', pos: '50% 20%' },
};

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: 0.8, ease: EASE, delay },
});

// "Estate Agent (Partner)" is set as the role, with the kind of partner
// carried in the facts beneath it
const splitRole = (role) => {
  const m = role.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? [m[1], m[2]] : [role, 'Partner'];
};

// every role opens on a question: it is set large, the rest reads on
const splitIntro = (intro) => {
  const i = intro.indexOf('?');
  return i > 0 ? [intro.slice(0, i + 1), intro.slice(i + 1).trim()] : [null, intro];
};

function Part({ label, children }) {
  return (
    <motion.section {...rise()} className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-6 border-t border-white/[0.14] py-12 md:py-[4.5rem]">
      <h2 className={`col-span-12 md:col-span-3 ${LABEL} !font-sans font-normal`} style={{ color: DIM }}>{label}</h2>
      <div className="col-span-12 md:col-span-8 md:col-start-5">{children}</div>
    </motion.section>
  );
}

const LEAD_TEXT = 'type-tight text-[1.5rem] md:text-[clamp(1.6rem,2.5vw,2.6rem)] !leading-[1.12]';
const BODY = 'text-[1rem] md:text-[1.08rem] leading-[1.6]';

function Fact({ label, children }) {
  return (
    <div>
      <p className={LABEL} style={{ color: DIM }}>{label}</p>
      <p className="mt-2 text-[1.05rem] md:text-[1.2rem] leading-[1.25]">{children}</p>
    </div>
  );
}

// a list where every line is ticked off
function Ticks({ items }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t} className={`flex gap-4 border-t border-white/[0.1] first:border-t-0 py-4 first:pt-0 ${BODY}`} style={{ color: TELL }}>
          <Check size={17} strokeWidth={1.6} className="mt-[0.3em] shrink-0" style={{ color: LILAC }} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

// numbered pairs: a name and what it means
function Pairs({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9 md:gap-y-11">
      {items.map((p, i) => (
        <div key={p.title}>
          <p className="text-[0.72rem] tracking-[0.1em] tabular-nums" style={{ color: DIM }}>{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-3 font-sans font-normal text-[1.15rem] md:text-[1.25rem] leading-[1.2] tracking-[-0.01em]">{p.title}</h3>
          <p className="mt-2.5 text-[0.95rem] leading-[1.6]" style={{ color: DIM }}>{p.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function Vacancy() {
  useLenis();
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);

  const { id } = useParams();
  const v = findVacancy(id);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  }, [id]);
  if (!v) return <Navigate to="/vacancies" replace />;

  const apply = `mailto:hello@theexpertsgroup.co.uk?subject=${encodeURIComponent(`${v.role} - ${v.brand}`)}`;
  const [role, kind] = splitRole(v.role);
  const [question, rest] = splitIntro(v.intro);
  const lead = LEADS[v.id];
  const next = VACANCIES[(VACANCIES.findIndex((x) => x.id === v.id) + 1) % VACANCIES.length];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip" style={{ color: WORDS }}>
      <div className="grain" aria-hidden />
      <ExperienceNav />

      {/* the opening */}
      <header key={v.id} className={`${PAD} pt-[7.25rem] md:pt-[9.5rem] pb-14 md:pb-20`}>
        <Link to="/vacancies" className={`inline-flex items-center gap-2 ${LABEL} transition-colors hover:text-white`} style={{ color: DIM }}>
          <ArrowLeft size={14} strokeWidth={1.5} /> All roles
        </Link>

        <div className="mt-10 md:mt-14 grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-12 md:items-stretch">
          <div className="col-span-12 md:col-span-8 md:flex md:flex-col md:justify-between">
            <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className={`flex items-center gap-3 ${LABEL}`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: v.accent }} aria-hidden="true" />
              {v.brand}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="mt-6 md:mt-8 type-tight [text-wrap:balance] text-[clamp(2.5rem,11.5vw,3.6rem)] md:text-[clamp(3.6rem,6.6vw,7.4rem)]"
            >
              {role}
            </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            >
              <div className="mt-10 md:mt-14 flex flex-wrap gap-x-14 gap-y-7">
                <Fact label="On-target earnings">{v.salary.replace(/^OTE\s*/, '')}</Fact>
                <Fact label="How you work">Self-employed {kind.toLowerCase()}</Fact>
              </div>
              <div className="mt-10 md:mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href={apply} className="btn-plain">
                  Apply for this role <ArrowUpRight size={16} strokeWidth={1.5} />
                </a>
                <Link to="/lets-talk" className="link-quiet inline-flex items-center gap-2">
                  Ask a question first <ArrowRight size={15} strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          </div>

          {lead && (
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              className="col-span-8 sm:col-span-6 md:col-span-3 md:col-start-10"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0a0a0a]">
                <img src={lead.photo} alt={`${lead.name}, ${v.brand}`} style={{ objectPosition: lead.pos }} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <figcaption className="mt-4">
                <p className="text-[1.05rem] leading-[1.2]">{lead.name}</p>
                <p className={`mt-1.5 ${LABEL}`} style={{ color: DIM }}>Leads {v.brand}</p>
              </figcaption>
            </motion.figure>
          )}
        </div>
      </header>

      <main className={PAD}>
        <Part label="The role">
          {question && <p className={LEAD_TEXT}>{question}</p>}
          <p className={`${question ? 'mt-7 md:mt-9' : ''} ${BODY} max-w-[44em]`} style={{ color: TELL }}>{rest}</p>
        </Part>

        <Part label="What you earn">
          <p className={LEAD_TEXT}>{v.earnings[0]}</p>
          <div className="mt-8 md:mt-10">
            <Ticks items={v.earnings.slice(1)} />
          </div>
        </Part>

        <Part label="What we put behind you">
          <Pairs items={v.provides} />
        </Part>

        <Part label="Who we are looking for">
          <Ticks items={v.lookingFor} />
        </Part>

        <Part label={`About ${v.brand}`}>
          <p className={`${BODY} max-w-[44em]`} style={{ color: TELL }}>{v.about}</p>
        </Part>

        <Part label="Who thrives here">
          <p className={LEAD_TEXT}>{WHO_THRIVES.intro}</p>
          <p className={`mt-7 md:mt-9 ${BODY} max-w-[44em]`} style={{ color: TELL }}>{WHO_THRIVES.sub}</p>
          <div className="mt-10 md:mt-14">
            <Pairs items={WHO_THRIVES.traits} />
          </div>
          <p className={`mt-12 md:mt-16 ${LEAD_TEXT}`}>{WHO_THRIVES.closingQuestion}</p>
        </Part>

        {/* the way in, and the next role along */}
        <motion.section {...rise()} className="border-t border-white/[0.14] py-16 md:py-24 text-center">
          <h2 className="type-tight text-[clamp(2.6rem,12vw,3.8rem)] md:text-[clamp(4rem,7vw,8rem)]">Ready to build it?</h2>
          <div className="mt-9 md:mt-11 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
            <a href={apply} className="btn-plain">
              Apply for this role <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <Link to="/vacancies" className="link-quiet inline-flex items-center gap-2">
              See every role <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
        </motion.section>

        <motion.div {...rise()} className="border-t border-white/[0.14]">
          <Link to={`/vacancies/${next.id}`} className="group flex items-end justify-between gap-6 py-10 md:py-14">
            <span>
              <span className={`block ${LABEL}`} style={{ color: DIM }}>Next role</span>
              <span className="mt-4 block type-tight text-[1.7rem] md:text-[clamp(2rem,3.4vw,3.6rem)] !leading-[1.05] transition-transform duration-500 ease-out md:group-hover:translate-x-2">
                {splitRole(next.role)[0]}
              </span>
              <span className="mt-3 block text-[0.95rem]" style={{ color: DIM }}>{next.brand}</span>
            </span>
            <ArrowRight size={26} strokeWidth={1.3} className="shrink-0 mb-1 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </main>

      <HomeFooter />
    </div>
  );
}
