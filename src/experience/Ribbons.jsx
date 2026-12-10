import React, { useEffect, useRef } from 'react';

// Ribbons: a few large loops, each a band of fine, evenly ruled parallel
// strands that turns over on itself as it goes round, so it fans wide, pinches
// to a line and fans out again. The loops are tilted differently and drift at
// their own pace, so they keep sweeping through each other.
//
//  - `phase="busy"` runs them fast, for while an answer is on its way.
//  - Changing `pulse` (any new value) is one beat: they quicken and brighten,
//    then settle.
//  - `turn` counts swings. Change it and every loop swings round in its own
//    direction, at its own pace, easing in and out.
//
// Canvas, paused off screen or in a hidden tab, one still frame under
// prefers-reduced-motion. Decoration: hidden from screen readers.

const PURPLE = '149,101,255'; // #9565FF
const BRIGHT = '183,138,247'; // #B78AF7, the lighter tint
const PALE = '178,172,208';

// rx/ry: the loop, as fractions of the space. tilt: its resting angle.
// spin: how fast it turns. w: the band's width. n: strands. tw: where its
// twist starts, tws: how fast the twist travels round. lit: carries more purple.
// go: how far and which way it swings for one `turn` (1 is a full turn
// clockwise, -0.5 half a turn the other way), over `secs`, after `wait`.
const LOOPS = [
  { rx: 0.88, ry: 0.6, tilt: -0.45, spin: 0.021, cx: 0.0, cy: -0.05, w: 0.2, n: 17, tw: 0.4, tws: 0.05, lit: 1, go: 1, secs: 3.1, wait: 0 },
  { rx: 0.8, ry: 0.54, tilt: 1.0, spin: -0.016, cx: 0.04, cy: -0.03, w: 0.17, n: 15, tw: 1.9, tws: -0.04, lit: 0, go: -1, secs: 3.5, wait: 0.12 },
  { rx: 0.88, ry: 0.5, tilt: 0.22, spin: 0.012, cx: 0.02, cy: 0.06, w: 0.19, n: 16, tw: 3.6, tws: 0.035, lit: 1, go: 0.5, secs: 2.9, wait: 0.05 },
  { rx: 0.72, ry: 0.6, tilt: 2.3, spin: -0.02, cx: -0.03, cy: 0.0, w: 0.16, n: 14, tw: 5.0, tws: 0.045, lit: 0, go: -0.5, secs: 3.3, wait: 0.2 },
];
const POINTS = 150;


// One animation loop: sizes the canvas to its box at the screen's pixel
// density (and again whenever the box changes), only runs while it is on
// screen and the tab is visible, and draws a single still frame under
// prefers-reduced-motion.
function useCanvasLoop(draw, fps) {
  const ref = useRef(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let last = 0;
    const start = performance.now();
    const step = 1000 / fps;
    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last >= step) {
        last = now;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const dpr = canvas.width / Math.max(1, w);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawRef.current(ctx, w, h, (now - start) / 1000);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      kick();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    const io = new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); if (visible) kick(); }, { rootMargin: '120px' });
    io.observe(canvas);
    const onVis = () => kick();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [fps]);
  return ref;
}

export default function Ribbons({ phase = 'idle', pulse = 0, turn = 0, className, stroke = 0.8, fps = 50 }) {
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const live = useRef({ energy: 0, turn });
  live.current.turn = turn;
  // `flow` is integrated, never computed from the clock, so speeding up
  // never makes the ribbons jump
  const sim = useRef({
    last: 0,
    flow: 40,
    energy: 0,
    turn,
    swings: LOOPS.map((L) => ({ at: turn * L.go, from: turn * L.go, to: turn * L.go, t0: -100 })),
  });

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    live.current.energy = Math.min(1, live.current.energy + 0.6);
  }, [pulse]);

  const canvasRef = useCanvasLoop((ctx, w, h, time) => {
    const s = sim.current;
    const l = live.current;
    const dt = Math.min(0.05, Math.max(0, time - s.last));
    s.last = time;
    l.energy *= Math.exp(-dt / 0.9);
    const want = phaseRef.current === 'busy' ? 1 : l.energy;
    s.energy += (want - s.energy) * Math.min(1, dt * 5);
    const e = s.energy;
    s.flow += dt * (1 + e * 2.2);

    // each loop swings round to its own new place
    if (l.turn !== s.turn) {
      s.turn = l.turn;
      for (let i = 0; i < LOOPS.length; i++) {
        const w = s.swings[i];
        w.from = w.at;
        w.to = l.turn * LOOPS[i].go;
        w.t0 = time + LOOPS[i].wait;
      }
    }

    const t = s.flow;

    const mx = w / 2;
    const my = h / 2;
    const R = Math.min(w, h) * 0.5 * 0.84;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // finer lines when the ribbons are drawn small, so they do not clog
    ctx.lineWidth = stroke * Math.min(1, Math.max(0.55, R / 380));

    for (let li = 0; li < LOOPS.length; li++) {
      const L = LOOPS[li];
      const w = s.swings[li];
      const wp = Math.min(1, Math.max(0, (time - w.t0) / L.secs));
      w.at = w.from + (w.to - w.from) * (wp < 0.5 ? 4 * wp * wp * wp : 1 - Math.pow(-2 * wp + 2, 3) / 2);
      const swing = w.at * Math.PI * 2;
      // each loop sways: it leans one way and back on two slow rhythms that
      // never quite line up, drifts a little off centre, breathes, and only
      // very slowly turns. Nothing moves at a constant rate
      const rot = swing + L.tilt + 0.2 * Math.sin(t * 0.52 + li * 1.7) + 0.11 * Math.sin(t * 0.29 + li * 0.9) + t * L.spin * 0.3;
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const ox = mx + (L.cx + 0.035 * Math.sin(t * 0.37 + li * 2.1)) * R;
      const oy = my + (L.cy + 0.035 * Math.cos(t * 0.31 + li * 1.3)) * R;
      const rx = L.rx * R * (1 + 0.045 * Math.sin(t * 0.33 + li));
      const ry = L.ry * R * (1 + 0.07 * Math.sin(t * 0.27 + li * 2.3));
      const band = L.w * R * (1 + 0.12 * Math.sin(t * 0.41 + li * 1.1) + e * 0.25);
      // the twist rocks back and forth along the loop instead of marching round
      const twist = L.tw + 0.85 * Math.sin(t * 0.4 + li * 1.9) + t * L.tws * 0.35;

      // the colour runs along the loop's long axis: purple at one end,
      // pale at the other
      const a0 = Math.min(1, (L.lit ? 0.5 : 0.36) + e * 0.14);
      const g = ctx.createLinearGradient(ox - cr * rx, oy - sr * rx, ox + cr * rx, oy + sr * rx);
      g.addColorStop(0, `rgba(${L.lit ? PURPLE : PALE},${(a0 * 0.85).toFixed(3)})`);
      g.addColorStop(0.5, `rgba(${PALE},${(a0 * 0.7).toFixed(3)})`);
      g.addColorStop(1, `rgba(${L.lit ? BRIGHT : PURPLE},${a0.toFixed(3)})`);
      ctx.strokeStyle = g;

      for (let i = 0; i < L.n; i++) {
        const u = i / (L.n - 1) - 0.5;
        // a touch sheerer towards the band's edges
        ctx.globalAlpha = 0.72 + 0.28 * Math.cos(u * Math.PI);
        ctx.beginPath();
        for (let k = 0; k <= POINTS; k++) {
          const a = (k / POINTS) * Math.PI * 2;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          // slow waves travel round the loop, and each strand follows the one
          // before it a moment later, the way cloth or weed moves in water
          const lag = u * 0.9;
          const wob = 1 + 0.05 * Math.sin(2 * a + li * 1.3 + t * 0.55 - lag) + 0.03 * Math.sin(3 * a - t * 0.38 + li * 2.1 + lag * 1.4);
          // the outward direction at this point of the loop
          let nx = ry * ca;
          let ny = rx * sa;
          const nl = Math.hypot(nx, ny) || 1;
          nx /= nl;
          ny /= nl;
          // the band turns over as it goes round: across the loop it shows
          // its full width, edge-on it closes to a line
          const th = a + twist;
          const off = u * band * Math.cos(th);
          const depth = u * band * Math.sin(th) * 0.3;
          const px = rx * ca * wob + nx * off;
          const py = ry * sa * wob + ny * off + depth;
          const x = ox + px * cr - py * sr;
          const y = oy + px * sr + py * cr;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }, fps);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
