import { useEffect, useRef } from 'react';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const ramp = (v, start, end) => clamp((v - start) / Math.max(1e-6, end - start), 0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// Phases, as fractions of the pinned stage's scroll distance.
const ZOOM_END = 0.62; // the hero has flown all the way through the letter
const WORK_START = 0.34; // the next part starts to emerge through the letter's hole
const WORK_END = 0.86; // ...and has settled where it belongs (then holds until the pin releases)

const MAX_BLUR = 10; // px, as seen on screen
const WORK_BLUR = 16; // px, as seen on screen

// The hero and the first part of the Work section live in one pinned stage.
// Scrolling drives a "fly through a letter" move: the hero scales up
// exponentially about the centre of one letter (so the speed feels constant),
// that letter's centre is steered to the middle of the screen, the hero
// blurs and fades, and the Work heading grows out of the letter's hole from
// far away until it stops in place. Everything is scrubbed directly by scroll
// position, so scrolling back plays it in reverse.
export default function useZoomThrough() {
  const stageRef = useRef(null);
  const heroLayerRef = useRef(null);
  const workLayerRef = useRef(null);
  const letterRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const stage = stageRef.current;
    const heroLayer = heroLayerRef.current;
    const workLayer = workLayerRef.current;
    const letter = letterRef.current;
    if (!stage || !heroLayer || !workLayer || !letter) return undefined;

    let geo = null;
    let ticking = false;

    // Where is the middle of the letter's ink, and how far must we scale to
    // fly through its hole? Measured with the hero's transform removed.
    const measure = () => {
      const prevTransform = heroLayer.style.transform;
      const prevFilter = heroLayer.style.filter;
      heroLayer.style.transform = 'none';
      heroLayer.style.filter = 'none';
      const layerRect = heroLayer.getBoundingClientRect();
      const r = letter.getBoundingClientRect();
      const cs = getComputedStyle(letter);
      heroLayer.style.transform = prevTransform;
      heroLayer.style.filter = prevFilter;

      let cx = r.left + r.width / 2;
      let cy = r.top + r.height / 2;
      let inkWidth = r.width;
      try {
        // An inline box is as tall as the font's ascent + descent, not the ink,
        // so use the glyph's real ink box to find its visual centre.
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.font = cs.font;
        const glyph = (letter.textContent || 'O').toUpperCase();
        const m = ctx.measureText(glyph);
        if (m.fontBoundingBoxAscent != null && m.actualBoundingBoxAscent != null) {
          const baseline = r.top + m.fontBoundingBoxAscent;
          cy = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
          inkWidth = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
          cx = r.left + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
        }
      } catch (e) {
        /* fall back to the box centre */
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ox = cx - layerRect.left;
      const oy = cy - layerRect.top;
      const holeRadius = Math.max(6, inkWidth * 0.15);
      geo = {
        dx: vw / 2 - ox,
        dy: vh / 2 - oy,
        maxScale: ((Math.hypot(vw, vh) / 2) * 1.12) / holeRadius,
      };
      heroLayer.style.transformOrigin = `${ox}px ${oy}px`;
    };

    const update = () => {
      ticking = false;
      if (!geo) return;
      const vh = window.innerHeight;
      const rect = stage.getBoundingClientRect();
      const total = Math.max(1, rect.height - vh);
      const p = clamp(-rect.top / total, 0, 1);

      const z = ramp(p, 0, ZOOM_END);
      const scale = Math.pow(geo.maxScale, z);
      const move = smooth(ramp(z, 0, 0.9));
      heroLayer.style.transform = `translate3d(${geo.dx * move}px, ${geo.dy * move}px, 0) scale(${scale})`;
      // CSS filters run before the transform, so divide by the scale to get a
      // blur that looks the same size on screen.
      const blur = (smooth(ramp(z, 0.05, 0.7)) * MAX_BLUR) / scale;
      heroLayer.style.filter = z > 0 ? `blur(${blur.toFixed(3)}px)` : 'none';
      heroLayer.style.opacity = String(1 - ramp(z, 0.86, 1));
      heroLayer.style.visibility = z >= 1 ? 'hidden' : 'visible';
      heroLayer.style.pointerEvents = z > 0.02 ? 'none' : '';

      const w = easeOut(ramp(p, WORK_START, WORK_END));
      workLayer.style.opacity = String(clamp(w * 1.6, 0, 1));
      workLayer.style.transform = `scale(${0.3 + 0.7 * w})`;
      workLayer.style.filter = w < 1 ? `blur(${((1 - w) * WORK_BLUR).toFixed(2)}px)` : 'none';
    };

    const schedule = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    remeasure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', remeasure);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', remeasure);
    };
  }, []);

  return { stageRef, heroLayerRef, workLayerRef, letterRef };
}
