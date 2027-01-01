import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const labels = { idle: 'Auto-scroll', playing: 'Pause', paused: 'Resume', ended: 'Replay' };
const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape'];

export default function LeafPlayback({ lenis }) {
  const [mode, setMode] = useState('idle');
  const button = useRef(null);

  useEffect(() => {
    if (mode !== 'playing') {
      const sync = () => {
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
        if (atEnd) setMode('ended');
        else if (mode === 'ended') setMode('idle');
        button.current.hidden = mode === 'idle' && window.scrollY > window.innerHeight && !atEnd;
      };
      sync();
      window.addEventListener('scroll', sync);
      return () => window.removeEventListener('scroll', sync);
    }

    // Stop residual wheel momentum. Native scrolling drives the same leaf and film timelines.
    lenis.current?.reset();
    let position = window.scrollY;
    const advance = (_, delta) => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      // Keep a fractional position for smooth movement on high refresh rate displays.
      position += window.innerHeight * Math.min(delta, 64) / 1600;
      window.scrollTo(0, Math.min(position, limit));
      if (position >= limit) setMode('ended');
    };
    const pause = () => setMode('paused');
    const onPointer = event => {
      if (!button.current.contains(event.target)) pause();
    };
    const onKey = event => {
      if (event.key === ' ' && event.target === button.current) return;
      if (scrollKeys.includes(event.key)) pause();
    };
    gsap.ticker.add(advance);
    window.addEventListener('wheel', pause, { passive: true });
    window.addEventListener('pointerdown', onPointer, true);
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', pause);
    return () => {
      gsap.ticker.remove(advance);
      window.removeEventListener('wheel', pause);
      window.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', pause);
    };
  }, [mode, lenis]);

  const toggle = () => {
    if (mode === 'ended') window.scrollTo(0, 0);
    setMode(mode === 'playing' ? 'paused' : 'playing');
  };

  return (
    <button type="button" ref={button} className="leaf-playback" onClick={toggle}
      aria-label={labels[mode] + (mode === 'idle' ? ' to watch the leaf fall' : ' leaf animation')}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d={mode === 'playing' ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M3 1.5 14 8 3 14.5z'} />
      </svg>
      {labels[mode]}
    </button>
  );
}
