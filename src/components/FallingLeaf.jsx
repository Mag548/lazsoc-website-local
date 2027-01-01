import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { createLeafSurface } from './leafSurface';

gsap.registerPlugin(ScrollTrigger);

const ZOOM_START = 0.86;
const smooth = t => t * t * (3 - 2 * t);

// Scroll %, horizontal offset %, height %, roll (degrees), pitch and bank (radians).
// The first two reversals cross the incoming glide before dropping away.
const keys = [
  [0,   -19, 17,  28, 0.54, -0.45],
  [9,     5, 26,   9, 1.22,  0.18],
  [14,   22, 27,  -8, 1.32,  0.45],
  [17,   26, 26, -28, 0.66,  0.72],
  [20,   21, 29, -39, 0.28,  0.34],
  [29,  -10, 40,  -6, 1.29, -0.28],
  [33,  -22, 40,  21, 1.45, -0.51],
  [36,  -25, 36,  56, 1.94, -0.37],
  [39,  -20, 35,  53, 2.65,  0.32],
  [42,  -14, 40,  24, 2.31,  0.53],
  [51,   14, 49,   1, 1.86,  0.12],
  [54,   24, 48, -21, 1.69, -0.26],
  [57,   26, 43, -54, 1.20, -0.60],
  [60,   20, 43, -46, 0.43, -0.17],
  [64,   13, 50, -25, 0.76,  0.44],
  [73,  -14, 60,   1, 1.35,  0.24],
  [76,  -20, 59,  25, 0.95, -0.50],
  [79,  -16, 62,  35, 0.36, -0.64],
  [87,   12, 72,   6, 1.31,  0.18],
  [90,   19, 72, -16, 1.10,  0.49],
  [93,   16, 75, -29, 0.53,  0.27],
  [100,  -6, 79,  -5, 1.02, -0.26],
];

// Shared tangents keep velocity continuous through the unevenly timed turns.
function sampleFlight(time) {
  const i = keys.findIndex(key => key[0] >= time);
  if (i === 0) return keys[0];
  const a = keys[i - 1], b = keys[i];
  const before = keys[i - 2] ?? a, after = keys[i + 1] ?? b;
  const span = b[0] - a[0];
  const u = (time - a[0]) / span;
  return a.map((value, k) => {
    const incoming = (b[k] - before[k]) / (b[0] - before[0]);
    const outgoing = (after[k] - value) / (after[0] - a[0]);
    return value + smooth(u) * (b[k] - value)
      + span * u * (1 - u) * ((1 - u) * incoming - u * outgoing);
  });
}

function pose(progress, { vw, vh, width, height, cover }) {
  // Use scroll as the clock so the same gusts play backwards on the way up.
  const t = Math.min(1, progress / ZOOM_START);
  const zoom = smooth(Math.max(0, (progress - ZOOM_START) / (1 - ZOOM_START)));
  const [, x, y, roll, tilt, lean] = sampleFlight(t * 100);
  const flight = 1 - zoom;
  const flutter = Math.sin(55 * t + 0.7 * Math.sin(18 * t));
  const bank = flight * (lean + 0.08 * flutter);
  const pitch = flight * (tilt + 0.06 * flutter);
  const bend = flight * (0.98 + 0.18 * flutter + 0.14 * Math.sin(29 * t));
  const rotation = flight * (roll + 2 * flutter);
  const grow = 0.76 + 1.38 * t ** 2.6;
  const fill = Math.max(0, (zoom - 0.8) / 0.2);
  return {
    x: (vw - width) / 2 + x / 100 * Math.min(vw, vh * 1.45) * flight,
    y: (vh - height) / 2 + (y / 100 - 0.5) * vh * flight,
    rotation, bank, pitch, bend, flight,
    twist: flight * (0.48 * lean + 0.22 * Math.sin(43 * t - 0.6)),
    scale: grow * flight + cover * zoom,
    fill,
    leafOpacity: Math.min(1, (1 - fill) / 0.55),
    above: fill > 0,
  };
}

function measure(node) {
  const width = node?.offsetWidth || 140;
  const height = node?.offsetHeight || width;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cover = (Math.hypot(vw, vh) * 1.12) / Math.max(width, 1);
  return { width, height, vw, vh, cover };
}

export default function FallingLeaf({ reducedMotion }) {
  const leaf = useRef(null);
  const fill = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion || !leaf.current || !fill.current) return undefined;
    const node = leaf.current;
    const image = node.querySelector('img');
    const canvas = node.querySelector('canvas');
    const detail = new Image();
    detail.decoding = 'async';
    detail.fetchPriority = 'low';
    const original = image.src;
    let surface;
    let metrics = measure(node);
    const progress = { value: 0 };
    let next = pose(0, metrics);
    let lastDraw = -1;
    // Keep a subtle breeze in the blade even when scrolling pauses.
    const draw = time => {
      lastDraw = time;
      const gust = time * 2.3 + progress.value * 17;
      const ripple = Math.sin(gust + 0.4 * Math.sin(time * 1.6));
      surface?.draw(
        next.bank + next.flight * 0.09 * Math.cos(gust),
        next.pitch + next.flight * 0.07 * ripple,
        next.bend + next.flight * 0.14 * ripple,
        next.twist + next.flight * 0.16 * Math.sin(gust - 0.9),
      );
    };
    const breeze = time => {
      if (surface && next.flight && time - lastDraw >= 1 / 30) draw(time);
    };
    const apply = () => {
      next = pose(progress.value, metrics);
      // Load ahead of the zoom. The original surface stays in use throughout the fall.
      if (progress.value > 0.6 && !detail.src) detail.src = '/media/laz-leaf-4k.webp';
      const closeUp = progress.value > ZOOM_START && detail.complete && detail.naturalWidth > 0;
      if (surface) {
        surface.setDetail(closeUp ? detail : null, metrics.width * next.scale * window.devicePixelRatio);
      } else {
        const src = closeUp ? detail.src : original;
        if (image.src !== src) image.src = src;
      }
      draw(gsap.ticker.time);
      image.style.transform = surface ? '' : `perspective(500px) rotateX(${next.pitch}rad) rotateY(${next.bank}rad)`;
      gsap.set(node, {
        x: next.x,
        y: next.y,
        rotation: next.rotation,
        scale: next.scale,
        opacity: next.leafOpacity,
        zIndex: next.above ? 131 : 40,
        filter: next.scale > 2.4 ? 'none' : 'drop-shadow(0 16px 16px rgba(0,0,0,.28))',
      });
      gsap.set(fill.current, {
        x: next.x,
        y: next.y,
        rotation: next.rotation,
        scale: next.scale * 1.08,
        opacity: next.fill,
        zIndex: next.above ? 130 : 39,
      });
    };
    const init = () => {
      surface = createLeafSurface(canvas, image);
      image.style.visibility = surface ? 'hidden' : '';
      apply();
    };
    const lost = event => {
      event.preventDefault();
      surface = null;
      image.style.visibility = '';
      apply();
    };
    detail.addEventListener('load', apply);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', init);
    if (image.complete && image.naturalWidth) init();
    else image.addEventListener('load', init, { once: true });
    gsap.ticker.add(breeze);
    const ctx = gsap.context(() => {
      apply();
      gsap.to(progress, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
          invalidateOnRefresh: true,
          onRefresh: () => { metrics = measure(node); apply(); },
        },
        onUpdate: apply,
      });
    });
    return () => {
      detail.removeEventListener('load', apply);
      image.removeEventListener('load', init);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', init);
      gsap.ticker.remove(breeze);
      surface?.dispose();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <>
      <div className="leaf-fill" ref={fill} aria-hidden="true" />
      <div className="hero__leaf" ref={leaf} aria-hidden="true">
        <canvas width="672" height="672" style={{ position: 'absolute', inset: '-25%', width: '150%', height: '150%' }} />
        <img src="/media/laz-leaf.png" alt="" />
      </div>
    </>
  );
}
