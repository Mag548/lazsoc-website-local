import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const labels = { idle: 'Auto-scroll', playing: 'Pause', paused: 'Resume', ended: 'Replay' };
const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape'];

export default function LeafPlayback() {
  const [mode, setMode] = useState('idle');
  const button = useRef(null);

  useEffect(() => {
    // Measure only when the viewport or page changes, outside the frame loop.
    let height, limit;
    const sync = () => {
      if (mode === 'playing') return;
      const y = window.scrollY;
      const atEnd = y >= limit - 1;
      if (atEnd && mode !== 'ended') setMode('ended');
      else if (!atEnd && mode === 'ended') setMode('idle');
      const hidden = mode === 'idle' && y > height && !atEnd;
      if (button.current.hidden !== hidden) button.current.hidden = hidden;
    };
    const measure = () => {
      height = window.innerHeight;
      limit = document.documentElement.scrollHeight - height;
      sync();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('resize', measure);
    const stopMeasuring = () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };

    if (mode !== 'playing') {
      window.addEventListener('scroll', sync, { passive: true });
      return () => {
        stopMeasuring();
        window.removeEventListener('scroll', sync);
      };
    }

    let position = window.scrollY;
    const advance = (_, delta) => {
      // Keep a fractional position for smooth movement on high refresh rate displays.
      position += height * Math.min(delta, 64) / 1600;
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
      stopMeasuring();
      gsap.ticker.remove(advance);
      window.removeEventListener('wheel', pause);
      window.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', pause);
    };
  }, [mode]);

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
