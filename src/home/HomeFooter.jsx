import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import SocialGif, { SOCIAL_KEYS } from './SocialGif';

// The footer: the name, where to go, how to reach us, and the wordmark
// dissolving into the black underneath. No card, no rules.
// Social hrefs are placeholders until marketing supplies the real URLs.
// Used on every page, so the site ends the same way wherever you are.

function backToTop() {
  if (window.__lenis) window.__lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function HomeFooter() {
  return (
    <footer className="relative z-30 overflow-hidden bg-black text-white px-6 md:px-10 pt-[14vh]">
      <div className="flex flex-col gap-14 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-light text-[1.3rem] leading-none">The Experts Group</p>
          {/* 40px: the assets are 120px, so this stays pixel-sharp up to 3x */}
          <div className="mt-8 flex items-center gap-5">
            {SOCIAL_KEYS.map((key) => (
              <SocialGif key={key} platform={key} tone="white" size={36} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-20 gap-y-10 font-light">
          <ul className="space-y-3 text-white/55">
            <li><Link to="/partnership" className="hover:text-white transition-colors">Partnership</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link to="/vacancies" className="hover:text-white transition-colors">Vacancies</Link></li>
          </ul>
          <ul className="space-y-3 text-white/55">
            <li>
              <a href="mailto:hello@theexpertsgroup.co.uk" className="hover:text-white transition-colors">
                hello@theexpertsgroup.co.uk
              </a>
            </li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms</Link></li>
          </ul>
          <button
            onClick={backToTop}
            className="self-start inline-flex items-center gap-2 text-white/55 hover:text-white transition-colors"
          >
            Back to top <ArrowUp size={15} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <p className="mt-16 text-sm font-light text-white/30">&copy; {new Date().getFullYear()} The Experts Group</p>

      {/* the giant wordmark, dissolving into the black */}
      <p aria-hidden className="footer-ghost hidden sm:block text-[9.4vw] sm:pb-[0.12em] sm:mt-10">
        The Experts Group
      </p>
      <p aria-hidden className="footer-ghost pb-[0.12em] mt-10 text-[18vw] sm:hidden">
        Experts
      </p>
    </footer>
  );
}
