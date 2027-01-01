import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubs } from '../data/clubs';
import { links, photos, previews, store, gallery, partners, questions, payments } from '../data/homepage';
import Reveal from './Reveal';
import ScrollExpand from './ScrollExpand';
import './HomeSections.css';

const number = i => String(i + 1).padStart(2, '0');

function Photo({ name, sizes = '(max-width: 700px) 100vw, 46vw' }) {
  return <img {...photos[name]} sizes={sizes} loading="lazy" decoding="async" draggable="false" />;
}

function Arrow() {
  return <span aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 17 17 3M3 3h14v14" /></svg></span>;
}

function Link({ href, children }) {
  return <a className="home-link" href={href}>{children} <Arrow /></a>;
}

function TeamPortrait({ reducedMotion }) {
  const viewer = useRef(null);
  const detail = useRef(null);
  function enlarge() {
    viewer.current.showModal();
    const panel = detail.current;
    panel.scrollLeft = (panel.scrollWidth - panel.clientWidth) / 2;
    panel.scrollTop = (panel.scrollHeight - panel.clientHeight) / 2;
  }
  return (
    <figure className="home-team">
      <ScrollExpand enabled={!reducedMotion}>
        <button type="button" className="team-open" aria-haspopup="dialog"
          aria-label="Enlarge the LazSoc executive team portrait" onClick={enlarge}>
          <Photo name="team" sizes="(max-width: 700px) 87vw, 86vw" />
        </button>
      </ScrollExpand>
      <figcaption>LazSoc executive team <span>Waterloo, ON</span></figcaption>
      <dialog className="team-viewer" ref={viewer} aria-label="LazSoc executive team" data-lenis-prevent
        onClick={event => { if (event.target === viewer.current) viewer.current.close(); }}>
        <form method="dialog"><span>Swipe to explore the photo</span><button aria-label="Close team portrait">×</button></form>
        <div ref={detail} className="team-detail" tabIndex={0}>
          <Photo name="team" sizes="(max-width: 1000px) 1050px, 100vw" />
        </div>
      </dialog>
    </figure>
  );
}

export function About({ reducedMotion }) {
  const root = useRef(null);
  const count = useRef(null);
  useLayoutEffect(() => {
    let active = true;
    document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    const context = gsap.context(() => {
      if (reducedMotion) return;
      gsap.from(count.current, {
        innerText: 0, snap: { innerText: 1 }, duration: 1.2, ease: 'power2.out',
        scrollTrigger: { trigger: count.current, start: 'top 95%', once: true },
      });
    }, root);
    return () => { active = false; context.revert(); };
  }, [reducedMotion]);

  return (
    <section className="home-part home-about" id="about" ref={root} tabIndex={-1}>
      <TeamPortrait reducedMotion={reducedMotion} />
      <div>
        <div className="home-index">01 / Who we are</div>
        <Reveal reducedMotion={reducedMotion}><h2>Built by students.<br /><em>For students.</em></h2></Reveal>
      </div>
      <Reveal reducedMotion={reducedMotion} delay={0.12}>
          <p>The Lazaridis Students’ Society is the student-led governing body of the Lazaridis School of Business and Economics.</p>
          <p>We represent Lazaridis students and bring them together through events, initiatives and resources that support their personal and professional growth.</p>
          <Link href={links.team}>Meet LazSoc</Link>
      </Reveal>
      <div className="home-stat">
        <strong ref={count} aria-hidden="true">{clubs.length}</strong>
        <span><span className="home-sr">{clubs.length} </span>Clubs and associations</span>
        <Link href="#involved">Find your community</Link>
      </div>
    </section>
  );
}

// Native scrolling for touch and trackpads, with mouse drag and keyboard controls.
function Rail({ label, children }) {
  const rail = useRef(null);
  const drag = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useLayoutEffect(() => {
    const node = rail.current;
    const update = () => {
      const start = node.scrollLeft < 2;
      const end = node.scrollWidth - node.scrollLeft - node.clientWidth < 2;
      setEdges(old => old.start === start && old.end === end ? old : { start, end });
    };
    const observer = new ResizeObserver(update);
    observer.observe(node);
    node.addEventListener('scroll', update);
    return () => { observer.disconnect(); node.removeEventListener('scroll', update); };
  }, []);
  function step(direction) {
    const node = rail.current;
    const distance = node.children[1].offsetLeft - node.children[0].offsetLeft;
    node.scrollBy({ left: direction * distance });
  }
  function start(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag.current = { x: event.clientX, left: rail.current.scrollLeft, moved: false };
  }
  function move(event) {
    const origin = drag.current;
    if (!origin || !event.buttons) return;
    const dx = event.clientX - origin.x;
    if (!origin.moved && Math.abs(dx) < 5) return;
    if (!origin.moved) {
      rail.current.setPointerCapture(event.pointerId);
      rail.current.classList.add('dragging');
      origin.moved = true;
    }
    rail.current.scrollLeft = origin.left - dx;
  }
  function finish() {
    rail.current.classList.remove('dragging');
    drag.current = null;
  }
  return (
    <div role="region" aria-label={label} className="home-carousel">
      <div className="home-controls">
        <button type="button" disabled={edges.start} onClick={() => step(-1)} aria-label={'Previous ' + label}>←</button>
        <button type="button" disabled={edges.end} onClick={() => step(1)} aria-label={'Next ' + label}>→</button>
      </div>
      <div className="home-rail" tabIndex={0} ref={rail} onPointerDown={start} onPointerMove={move}
        onPointerLeave={() => { if (!drag.current?.moved) finish(); }} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
        onKeyDown={event => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            step(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}>
        {children}
      </div>
    </div>
  );
}

export function Discovery({ reducedMotion }) {
  return (
    <section className="home-part home-discovery" id="involved">
      <div className="home-index">02 / Find your community</div>
      <Reveal reducedMotion={reducedMotion}>
        <h2>Whatever drives you,<br /><em>there’s a place for you.</em></h2>
      </Reveal>
      <p>From finance and marketing to entrepreneurship and technology, meet people who share your interests and challenge you to grow.</p>
      <Rail label="club previews">
        {['fair', 'marketing', 'stand'].map((photo, i) => (
          <article className="home-club" key={photo}>
            <div className="home-club-art"><Photo name={photo} sizes="(max-width: 700px) 85vw, 38vw" /></div>
            {previews.slice(i * 2, i * 2 + 2).map(club => (
              <h3 key={club.id}>
                <a href={club.url} draggable="false" target="_blank" rel="noreferrer">
                  <img src={'/media/clubs/' + club.id.toLowerCase() + '.png'} loading="lazy" draggable="false" alt="" />
                  {club.name}<Arrow />
                </a>
              </h3>
            ))}
          </article>
        ))}
      </Rail>
      <div className="home-more"><span>{clubs.length} clubs. <em>Endless possibilities.</em></span><Link href={links.clubs}>Explore all clubs</Link></div>
    </section>
  );
}

export function Store({ reducedMotion }) {
  return (
    <section className="home-part home-store" id="shop">
      <div className="home-index">03 / The LazSoc store</div>
      <h2>Made for <em>students.</em></h2>
      <p>Everything you need to make the most of life at Laz.</p>
      <div className="home-shelves">
        {store.map(({ href, title, photo, copy }, i) => (
          <Reveal className={'home-item home-' + photo} key={photo} reducedMotion={reducedMotion} delay={i % 2 * .08}>
            <a href={href}>
              <div className="home-product"><Photo name={photo} sizes={i === 0 ? '75vw' : undefined} /></div>
              <div className="home-caption">
                <h3>{title}</h3><span>{copy}</span>
                <b>{photo === 'rental' && 'Explore the program '}<Arrow /></b>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Life() {
  return (
    <section className="home-part home-life">
      <div className="home-index">04 / The moments in between</div>
      <h2>The memories<br /><em>you take with you.</em></h2>
      <p>University is more than what happens in the classroom. These are the friendships and moments that make Laz feel like home.</p>
      <Rail label="student photos">
        {gallery.map((photo, i) => (
          <figure key={photo}>
            <Photo name={photo} sizes="(max-width: 700px) 85vw, 40vw" />
            <figcaption>Lazaridis Students’ Society <span>{number(i)} / {number(gallery.length - 1)}</span></figcaption>
          </figure>
        ))}
      </Rail>
    </section>
  );
}

export function Partners() {
  return (
    <section className="home-part home-partners">
      <div><div className="home-index">Making it all possible</div><h2>Supported by <em>our partners.</em></h2></div>
      {partners.map(({ name, logo }) => <img key={name} src={logo} alt={name} width="300" height="168" loading="lazy" />)}
    </section>
  );
}

export function Questions() {
  const [open, setOpen] = useState([]);
  const root = useRef(null);
  useLayoutEffect(() => {
    // Recalculate the leaf journey after the accordion finishes resizing.
    const refresh = gsap.delayedCall(.12, () => ScrollTrigger.refresh());
    const observer = new ResizeObserver(() => refresh.restart(true));
    observer.observe(root.current);
    return () => { observer.disconnect(); refresh.kill(); };
  }, []);
  return (
    <section className="home-part home-questions" id="faq" ref={root}>
      <div>
        <div className="home-index">05 / Your questions, answered</div>
        <h2>Good to <em>know.</em></h2>
        <p>Can’t find what you’re looking for? Reach out and our team will be happy to help.</p>
        <Link href="mailto:info@lazsoc.ca">Contact LazSoc</Link>
      </div>
      <div>
        {questions.map(({ title, answer, items, note, link }, i) => {
          const expanded = open.includes(i);
          return (
            <div className="home-question" key={title}>
              <h3><button aria-expanded={expanded} aria-controls={'answer-' + i}
                onClick={() => setOpen(expanded ? open.filter(n => n !== i) : [...open, i])}>
                <small>{number(i)}</small>{title}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
              </button></h3>
              <div id={'answer-' + i} className="home-answer" inert={!expanded}>
                <div>
                  <p>{answer}</p>
                  {items && <ol>{items.map(item => <li key={item}>{item}</li>)}</ol>}
                  {note && <p>{note}</p>}
                  {link && <Link href={link[0]}>{link[1]}</Link>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Finale({ reducedMotion }) {
  return (
    <>
      <section className="home-part home-close" id="connect">
        <Reveal reducedMotion={reducedMotion}>
          <div className="home-index">Your next chapter starts here.</div>
          <h2>Live.<br />Love.<br /><em>LazSoc.</em></h2>
          <p>Creating Canada’s best business school community at Wilfrid Laurier University.</p>
          <Link href="/get-involved/">Get involved</Link>
        </Reveal>
      </section>
      <footer className="home-part home-footer" id="resources">
        <nav aria-label="Footer">
          <a href="/">Home</a><a href="/about/">LazSoc</a><a href={links.clubs}>Clubs</a>
          <a href={links.hiring}>Hiring</a><a href="/resources/">Resources</a><a href={links.refund}>Refund Policy</a>
          <a href="#top">Back to top ↑</a>
        </nav>
        <div className="home-legal">
          <div><h2>Land Acknowledgement</h2>
            <p>Wilfrid Laurier University and its campuses are located on the Haldimand tract, traditional territory of the Neutral, Anishinaabe (Anish-nah-bay) and Haudenosaunee (Hoe-den-no-show-nee) Peoples.</p>
          </div>
          <div>
            <div className="home-payments">{Object.entries(payments).map(([id, name]) =>
              <img key={id} src={'/media/home/' + id + '.svg'} width="38" height="24" alt={name} loading="lazy" />)}</div>
            <p>© {new Date().getFullYear()} Lazaridis Students’ Society</p>
          </div>
        </div>
      </footer>
    </>
  );
}
