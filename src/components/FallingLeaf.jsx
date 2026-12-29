import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const drift = [
  { x: 0.58, y: 0.12, r: -18 },
  { x: 0.4, y: 0.28, r: 22 },
  { x: 0.68, y: 0.44, r: -36 },
  { x: 0.32, y: 0.6, r: 78 },
  { x: 0.62, y: 0.74, r: 132 },
  { x: 0.48, y: 0.86, r: 168 },
];

const ZOOM_START = 0.86;

function mixDrift(progress) {
  const span = drift.length - 1;
  const scaled = Math.min(span, Math.max(0, progress * span));
  const index = Math.min(span - 1, Math.floor(scaled));
  const t = scaled - index;
  const from = drift[index];
  const to = drift[index + 1];
  const mix = (key) => from[key] + (to[key] - from[key]) * t;
  return { x: mix('x'), y: mix('y'), r: mix('r') };
}

function measure(node) {
  const width = node?.offsetWidth || 140;
  const height = node?.offsetHeight || width;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cover = (Math.hypot(vw, vh) * 1.12) / Math.max(width, 1);
  return { width, height, vw, vh, cover };
}

function pose(progress, metrics) {
  const point = mixDrift(progress);
  const grow = 0.72 + Math.pow(progress, 1.55) * 2.15;
  let x = point.x * metrics.vw;
  let y = point.y * metrics.vh;
  let rotation = point.r;
  let scale = grow;
  let fill = 0;

  if (progress > ZOOM_START) {
    const z = (progress - ZOOM_START) / (1 - ZOOM_START);
    const ease = z * z * (3 - 2 * z);
    const targetX = (metrics.vw - metrics.width) / 2;
    const targetY = (metrics.vh - metrics.height) / 2;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    rotation *= 1 - ease;
    scale = grow + (metrics.cover - grow) * ease;
    fill = ease <= 0.8 ? 0 : (ease - 0.8) / 0.2;
  }

  return {
    x,
    y,
    rotation,
    scale,
    fill,
    leafOpacity: fill < 0.45 ? 1 : 1 - (fill - 0.45) / 0.55,
    above: fill > 0,
  };
}

export default function FallingLeaf({ reducedMotion }) {
  const leaf = useRef(null);
  const fill = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion || !leaf.current || !fill.current) return undefined;
    const ctx = gsap.context(() => {
      const progress = { value: 0 };
      const apply = () => {
        const next = pose(progress.value, measure(leaf.current));
        gsap.set(leaf.current, {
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
          scale: Math.max(next.scale, next.fill > 0 ? next.scale * 1.08 : 0.01),
          opacity: next.fill,
          zIndex: next.above ? 130 : 39,
        });
      };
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
        },
        onUpdate: apply,
      });
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <div className="leaf-fill" ref={fill} aria-hidden="true" />
      <div className="hero__leaf" ref={leaf} aria-hidden="true">
        <img src="/media/laz-leaf.png" alt="" />
      </div>
    </>
  );
}
