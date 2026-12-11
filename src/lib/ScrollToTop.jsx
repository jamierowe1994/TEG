import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Every new page opens at the top. Without this a page keeps the scroll
// position of the one you came from, so a link near the foot of one page
// drops you halfway down the next.
//
// Left alone on purpose: the browser's back and forward buttons (it puts
// you back where you were), a reload, and links to a place on a page
// (#brands and the like).
const after = (fn) => {
  const t = setTimeout(fn, 120);
  return () => clearTimeout(t);
};

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  // the page the visit started on (the same answer however often this runs)
  const startKey = useRef(key);

  useLayoutEffect(() => {
    const top = () => {
      window.scrollTo(0, 0);
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    };
    // a link to a place on a page: go there once the page has drawn
    const place = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, y);
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
    };
    if (key === startKey.current) {
      // arriving on the site by a link or a typed address
      const nav = performance.getEntriesByType?.('navigation')?.[0];
      if (!nav || nav.type === 'navigate') {
        if (hash) return after(place);
        top();
      }
      return undefined;
    }
    if (type === 'POP') return undefined;
    if (hash) return after(place);
    top();
    return undefined;
  }, [pathname, hash, type, key]);

  return null;
}
