import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EASE } from './motion';

// The header, said as quietly as possible: the name on one line, three
// words in the middle, one plain white button. No mark, no pills, no glow.
// `dark` is for pages with a dark top: white words and a white button.
// Without it the same header is set in ink, for the light pages.

const LINKS = [
  { label: 'Partnership', to: '/partnership' },
  { label: 'About', to: '/about' },
  { label: 'Vacancies', to: '/vacancies' },
];

export default function ExperienceNav({ dark = true }) {
  const [open, setOpen] = useState(false);
  const ink = dark ? 'text-white' : 'text-[#131313]';
  const idle = dark ? 'text-white/55 hover:text-white' : 'text-[#131313]/55 hover:text-[#131313]';
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
        className="absolute top-0 inset-x-0 z-50"
      >
        <nav className={`flex justify-between md:grid md:grid-cols-[1fr_auto_1fr] items-center h-20 md:h-28 px-6 md:px-10 ${ink}`}>
          <Link
            to="/"
            className="justify-self-start whitespace-nowrap font-bold tracking-[-0.03em] text-[1.1rem] md:text-[1.35rem] leading-none"
          >
            The Experts Group
          </Link>

          <div className="hidden md:flex items-center gap-10 lg:gap-14">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`font-light text-[1.05rem] lg:text-[1.15rem] leading-none transition-colors duration-300 ${
                  pathname.startsWith(l.to) ? ink : idle
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="justify-self-end flex items-center">
            <a
              href="mailto:hello@theexpertsgroup.co.uk"
              className={`btn-plain hidden md:inline-flex ${dark ? '' : '!bg-[#131313] !text-white'}`}
            >
              Let&rsquo;s talk
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2"
            >
              <Menu size={22} strokeWidth={1.4} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-0 z-[80] bg-black text-white flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20">
              <span className="font-bold tracking-[-0.03em] text-[1.1rem] leading-none">The Experts Group</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 -mr-2"
              >
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-6 gap-3">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 + i * 0.06 }}
                >
                  <Link to={l.to} onClick={() => setOpen(false)} className="type-quiet type-quiet-thin text-[2.8rem] block py-1">
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="px-6 pb-12">
              <a href="mailto:hello@theexpertsgroup.co.uk" className="btn-plain">
                Let&rsquo;s talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
