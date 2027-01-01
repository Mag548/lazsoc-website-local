import { useLayoutEffect, useRef, useState } from 'react';
import { clubs } from '../data/clubs';
import './ClubDirectory.css';

const clubRows = [clubs.slice(0, 8), clubs.slice(8, 16), clubs.slice(16)];

function Poster({ club }) {
  const extension = club.id === 'LBER' ? 'jpg' : 'png';
  return (
    <span className="club-poster" data-club={club.id}>
      <img src={`/media/clubs/${club.id.toLowerCase()}.${extension}`} alt={club.name} draggable="false" />
    </span>
  );
}

function tiltCard(event) {
  if (event.pointerType !== 'mouse') return;
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  button.style.setProperty('--pitch', -y * 9 + 'deg');
  button.style.setProperty('--yaw', x * 9 + 'deg');
}

function ClubRow({ row, index, paused, onSelect }) {
  const rail = useRef(null);
  const backwards = index === 1;

  useLayoutEffect(() => {
    const el = rail.current;
    let width, frame, previous, remainder = 0;
    const resize = new ResizeObserver(() => {
      const next = el.firstChild.getBoundingClientRect().width;
      el.scrollLeft = width ? el.scrollLeft * next / width : el.scrollLeft || next;
      width = next;
    });
    resize.observe(el.firstChild);
    // Keep a copy on each side so swiping and autoplay can wrap in either direction.
    function tick(now) {
      const dt = Math.min(now - (previous ?? now), 64);
      previous = now;
      if (width && !el.matches(':focus-within, :active')) {
        let x = el.scrollLeft;
        if (x < width * .5) x += width;
        if (x >= width * 1.5) x -= width;
        if (!paused && !el.parentElement.matches(':hover')) {
          remainder += dt * width / row.length / [6900, 5800, 5200][index];
          x += Math.floor(remainder) * (backwards ? -1 : 1);
          remainder %= 1;
        }
        if (x !== el.scrollLeft) el.scrollLeft = x;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [backwards, index, paused, row]);

  return (
    <div className="club-row">
      <div className="club-rail" ref={rail} tabIndex={-1}>
        {[-1, 0, 1].map(copy => (
          <div className="club-set" key={copy} aria-hidden={copy !== 0}>
            {row.map(club => (
              <button key={club.id} type="button" tabIndex={copy ? -1 : 0}
                aria-haspopup="dialog"
                onPointerMove={tiltCard}
                onMouseDown={event => event.preventDefault()}
                onFocus={event => {
                  if (event.target.matches(':focus-visible')) {
                    event.target.scrollIntoView({ inline: 'center', block: 'nearest' });
                  }
                }}
                onClick={() => onSelect(club)}>
                <Poster club={club} />
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClubDirectory() {
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const dialog = useRef(null);
  useLayoutEffect(() => {
    document.title = 'Club Directory | LazSoc';
    if (selected) dialog.current.showModal();
  }, [selected]);

  return (
    <main className="club-directory">
      <div className="club-heading">
        <h1>Club Directory<em>.</em></h1>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play club rows' : 'Pause club rows'}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d={paused ? 'M3 1L15 8 3 15Z' : 'M3 2h3v12H3zM10 2h3v12h-3z'} />
          </svg>
        </button>
      </div>
      {clubRows.map((row, index) => (
        <ClubRow key={row[0].id} row={row} index={index} paused={paused || !!selected}
          onSelect={setSelected} />
      ))}
      <dialog ref={dialog} className="club-detail" aria-label={selected?.name}
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        {selected && <>
          <Poster club={selected} />
          <h2>{selected.name}</h2>
          <div className="club-actions">
            <a href={selected.url} target="_blank" rel="noreferrer">Visit {selected.id} ↗</a>
            <button type="button" onClick={() => dialog.current.close()}>Close <span>×</span></button>
          </div>
        </>}
      </dialog>
    </main>
  );
}
