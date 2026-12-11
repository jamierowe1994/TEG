import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '../experience/motion';

// The pop-out a first-time visitor sees: one line on privacy and terms, and
// one button to accept them. It sits in the bottom left corner (the right
// is where each page's opening line of plain talk sits) so the page can
// still be read, and once accepted it never comes back on that browser. The choice
// is kept in the browser's own storage (not a cookie) with the date.
// If the wording of the policy or terms changes materially, bump VERSION
// and everyone is asked again.

const KEY = 'teg-accepted';
const VERSION = '2026-12-11';

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
};

export default function Accept() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const had = read();
    if (had && had.version === VERSION) return undefined;
    const t = setTimeout(() => setOpen(true), 1400);
    return () => clearTimeout(t);
  }, []);

  const accept = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, at: new Date().toISOString() })); } catch { /* private mode: just close */ }
    setOpen(false);
  };

  const link = 'underline underline-offset-4 decoration-[#9565FF] hover:text-[#9565FF] transition-colors';

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          role="dialog"
          aria-label="Privacy and terms"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed z-[70] left-3 right-3 bottom-3 sm:right-auto sm:left-6 sm:bottom-6 sm:w-[25rem] bg-[#0b0b0b] border border-white/[0.16] p-5 sm:p-6 text-[#D8D8D8]"
        >
          <p className="text-[1.05rem] leading-[1.25]">Before you carry on</p>
          <p className="mt-3 text-[0.9rem] leading-[1.55] text-white/70">
            We keep this site simple: no tracking or advertising cookies. By using it you accept our{' '}
            <Link to="/privacy" className={link}>privacy policy</Link> and <Link to="/terms" className={link}>terms</Link>.
          </p>
          <div className="mt-5 flex items-center gap-6">
            <button type="button" onClick={accept} className="btn-plain is-purple !py-[0.8rem] !px-[1.6rem] !text-[0.9rem] cursor-pointer">
              Accept
            </button>
            <Link to="/privacy" className="link-quiet text-[0.88rem]">Read first</Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
