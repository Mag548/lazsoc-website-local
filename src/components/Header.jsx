import { useEffect, useRef, useState } from 'react';
import { sections, pagePath, sectionPath } from '../data/navigation';
import './Header.css';

function Brand() {
  return (
    <a className="brand" href="/" aria-label="LazSoc home">
      <svg className="brand__symbol" viewBox="0 0 44 44" aria-hidden="true">
        <path d="M22 3 17 15 9 10l3 11-9 2 9 8-3 8 12-5 1 7 2-7 11 5-3-8 9-8-9-2 3-11-8 5Z" fill="currentColor" />
        <path d="M22 22v20" stroke="#12141b" strokeWidth="1.5" />
      </svg>
      <span>laz<span className="brand__accent">soc</span><small>STUDENTS' SOCIETY</small></span>
    </a>
  );
}

export default function Header({ current }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState(null);
  const toggle = useRef(null);
  const header = useRef(null);
  const hovered = useRef(null);

  function close() {
    hovered.current = null;
    setOpen(null);
    setMenuOpen(false);
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)');
    const outside = event => {
      if (!header.current.contains(event.target)) close();
    };
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    function escape(event) {
      if (event.key !== 'Escape') return;
      if (open) {
        if (header.current.contains(document.activeElement)) {
          header.current.querySelector(`[aria-controls="links-${open}"]`).focus();
        }
        setOpen(null);
      } else if (menuOpen) {
        close();
        toggle.current.focus();
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open, menuOpen]);

  return (
    <header className="site-header" ref={header}
      onClick={event => { if (event.target.closest('a')) close(); }}>
      <Brand />
      <button className="menu-toggle" type="button" ref={toggle} aria-controls="main-nav"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}
        onClick={() => menuOpen ? close() : setMenuOpen(true)}>
        <span /><span />
      </button>
      <nav id="main-nav" className={`site-header__nav${menuOpen ? ' site-header__nav--open' : ''}`}
        aria-label="Main navigation" data-lenis-prevent>
        <a href="/" aria-current={!current ? "page" : undefined} onFocus={() => setOpen(null)}>Home</a>
        {sections.map(page => {
          const { id, title, links } = page;
          return (
          <div className="nav-group" key={id}
            onPointerEnter={event => {
              if (!menuOpen && event.pointerType === 'mouse') {
                hovered.current = id;
                setOpen(id);
              }
            }}
            onPointerLeave={event => {
              if (!menuOpen && event.pointerType === 'mouse') {
                hovered.current = null;
                setOpen(null);
              }
            }}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setOpen(current => current === id ? null : current);
              }
            }}>
            <div className="nav-label">
              <a href={pagePath(page)} aria-current={current === page ? "page" : undefined}>{title}</a>
              <button type="button" aria-label={`${title} links`} aria-controls={`links-${id}`}
                aria-expanded={open === id} onClick={() => {
                  setOpen(open === id && hovered.current !== id ? null : id);
                  hovered.current = null;
                }}>
                <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
                  <path d="M1.5 1.5 8 8l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <div className="nav-links" id={`links-${id}`} hidden={open !== id}>
              {links.map(link => <a key={link.id} href={sectionPath(page, link)}>{link.label}</a>)}
            </div>
          </div>
          );
        })}
      </nav>
      <a className="nav-cta" href="https://lazsoc.ca/" target="_blank" rel="noreferrer">Current LazSoc site <span><svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 11 11 1M2 1h9v9" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg></span></a>
    </header>
  );
}
