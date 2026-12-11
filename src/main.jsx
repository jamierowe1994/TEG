import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import About from './pages/About';
import Partnership from './pages/Partnership';
import Lettings from './pages/Lettings';
import Lab from './pages/Lab';
import Vacancies from './pages/Vacancies';
import Vacancy from './pages/Vacancy';
import LetsTalk from './pages/LetsTalk';
import { Privacy, Terms } from './pages/Legal';
import ScrollToTop from './lib/ScrollToTop';
import Accept from './components/Accept';
import './index.css';

// Standalone local build. Brand pages / partnership / vacancies get their
// own routes as they're designed; everything else falls back to the home page.

// Every page change is a fade: the page you are on fades out, then the next
// one fades in. The old page stays exactly as it was until it has gone (it
// is handed its own address, not the new one), and the new page sorts out
// where it opens as it arrives.
function Pages() {
  const location = useLocation();
  const type = useNavigationType();

  // links to a place on the same page ("Explore our brands", "All roles")
  // glide there on the smooth scroll, and leave the address alone
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const el = id && document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
      else el.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }}
        exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeIn' } }}
      >
        <ScrollToTop location={location} type={type} />
        <Routes location={location}>
          <Route path="/about" element={<About />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/partnership/lettings" element={<Lettings />} />
          <Route path="/vacancies" element={<Vacancies />} />
          <Route path="/vacancies/:id" element={<Vacancy />} />
          <Route path="/lets-talk" element={<LetsTalk />} />
          <Route path="/contact" element={<LetsTalk />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Pages />
      <Accept />
    </BrowserRouter>
  </React.StrictMode>
);
