// Adapted from React Bits ScrollExpand for the homepage's existing scroll timeline.
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollExpand.css';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollExpand({
  children, enabled = true, startWidth = 42, startHeight = 58,
  startRadius = 24, mediaZoom = 1.35, smoothing = 0.1,
}) {
  const track = useRef(null);
  useLayoutEffect(() => {
    if (!enabled) return;
    const context = gsap.context(() => {
      const progress = { value: 0 };
      const frame = track.current.querySelector('.scroll-expand__frame');
      const media = frame.querySelector('img');
      const applyProgress = () => {
        const p = progress.value;
        const remaining = 1 - p * p * (3 - 2 * p);
        const x = (100 - startWidth) * remaining / 2;
        const y = (100 - startHeight) * remaining / 2;
        frame.style.clipPath = `inset(${y}% ${x}% round ${startRadius * remaining}px)`;
        media.style.transform = `scale(${1 + (mediaZoom - 1) * remaining})`;
      };
      applyProgress();
      gsap.to(progress, {
        value: 1, ease: 'none', onUpdate: applyProgress,
        scrollTrigger: {
          trigger: track.current,
          start: 'top 78%',
          end: 'top 22%',
          scrub: smoothing,
        },
      });
      return () => {
        frame.style.removeProperty('clip-path');
        media.style.removeProperty('transform');
      };
    }, track);
    return () => context.revert();
  }, [enabled, startWidth, startHeight, startRadius, mediaZoom, smoothing]);

  return (
    <div className="scroll-expand" ref={track}>
      <div className="scroll-expand__frame">{children}</div>
    </div>
  );
}
