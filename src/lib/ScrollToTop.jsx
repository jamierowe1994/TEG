import { useLayoutEffect } from 'react';

// Where each page opens.
//
// A new page opens at the top. Without this a page keeps the scroll
// position of the one you came from, so a link near the foot of one page
// drops you halfway down the next.
//
// The browser's back and forward buttons, and a reload, put you back where
// you were. Pages fade out before the next one fades in, so the browser can
// no longer do that by itself (it would move the old page while it is still
// on screen); the position of every page is remembered here instead.
//
// A link to a place on a page (#brands and the like) goes to that place.
//
// One of these sits inside each page as it is shown, and is handed that
// page's own address, so it acts when the page arrives and not while the
// last one is still fading away.

const STORE = 'teg-scroll:';
let startKey = null; // the page the visit started on
let leftStart = false; // true once the visitor has moved on from it

let liveKey = null; // the page on screen right now

if (typeof window !== 'undefined') {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  // remember where the page on screen is, for the way back. One listener
  // for the whole visit: it files each position under the page on screen,
  // which only changes at the instant the next page arrives.
  window.addEventListener(
    'scroll',
    () => {
      if (liveKey === null) return;
      try {
        sessionStorage.setItem(STORE + liveKey, String(Math.round(window.scrollY)));
      } catch {
        /* private mode: nothing to remember */
      }
    },
    { passive: true }
  );
}

const go = (y) => {
  window.scrollTo(0, y);
  if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
};
const recall = (key) => {
  try {
    const v = sessionStorage.getItem(STORE + key);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
};
const later = (fn, ms = 150) => {
  const t = setTimeout(fn, ms);
  return () => clearTimeout(t);
};

export default function ScrollToTop({ location, type }) {
  const { pathname, hash, key } = location;
  if (startKey === null) startKey = key;

  useLayoutEffect(() => {
    // a link to a place on a page: go there once the page has drawn
    const place = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return;
      go(el.getBoundingClientRect().top + window.scrollY);
    };

    // read where this page was left before anything moves, then make it
    // the page on screen
    const was = recall(key);
    liveKey = key;

    const nav = performance.getEntriesByType?.('navigation')?.[0];
    if (key !== startKey) leftStart = true;
    // arriving on the site: only a reload or the browser's own back button
    // counts as coming back. After that, any back or forward does.
    const returning = !leftStart ? !!nav && nav.type !== 'navigate' : type === 'POP';

    if (returning) {
      const y = was;
      if (y === null) return undefined;
      go(y);
      // again once the page has its full height and its smooth scroll,
      // then settle the smooth scroll on wherever the page ended up
      const a = later(() => go(y));
      const b = later(() => go(window.scrollY), 600);
      return () => { a(); b(); };
    }
    if (hash) return later(place);
    go(0);
    return undefined;
  }, [pathname, hash, type, key]);

  return null;
}
