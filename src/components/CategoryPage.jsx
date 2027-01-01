import { useLayoutEffect, useState } from 'react';
import WaterlooEdit from './WaterlooEdit';
import { pagePath, sections, waterloo } from '../data/navigation';
import './CategoryPage.css';

export default function CategoryPage({ page }) {
  const [hash, setHash] = useState(window.location.hash);
  const showEdit = page.id === 'about' && (hash === '#waterloo-favs' ||
    window.location.pathname.replace(/\/?(index\.html)?$/, '/') === pagePath(waterloo));
  useLayoutEffect(() => {
    const update = () => {
      // Keep the guide URL when the shared footer targets #top.
      if (showEdit && window.location.hash === '#top') {
        window.history.replaceState(window.history.state, '', hash || window.location.pathname);
        window.scrollTo(0, 0);
        return;
      }
      setHash(window.location.hash);
    };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [hash, showEdit]);

  useLayoutEffect(() => {
    if (showEdit) return;
    document.title = `${page.title} | LazSoc`;
    // A direct link can arrive before React has mounted the target section.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
    target?.focus({ preventScroll: true });
  }, [page, showEdit]);

  return (
    <>
      {showEdit ? <WaterlooEdit /> : (
      <main className="category" id="top">
        <header className="category-banner">
          <div className="section-kicker section-kicker--light">Lazaridis Students’ Society</div>
          <h1>{page.title}<em>.</em></h1>
          <p>{page.intro}</p>
        </header>
        {page.links.map(({ id, label, body, source, action, page: destination }, index) => (
          <section key={id} id={id} className="category-topic" data-selected={hash === `#${id}`} tabIndex={-1} aria-labelledby={id + '-title'}>
            <span aria-hidden="true">0{index + 1}</span>
            <h2 id={id + '-title'}>{label}</h2>
            <div>
              <p>{body}</p>
              {id === 'refund-policy' && (
                <p>Complete the <a href="https://forms.gle/1BRV9Xfv7d3C57Gr8">refund form</a>, then
                  email <a href="mailto:info@lazsoc.ca">info@lazsoc.ca</a> to confirm your request.</p>
              )}
              {id === 'events' && <p>Before booking, review the <a href="/resources/#refund-policy">refund policy</a>.</p>}
              <a className="text-link" href={destination ? pagePath(destination) : source ? `https://lazsoc.ca${source}` : '#' + id}>{action} <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 13 13 1M2 1h11v11" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></a>
            </div>
          </section>
        ))}
      </main>)}
      <footer className="category-footer">
        <a href="/">Home</a>
        {sections.filter(other => other !== page).map(other => <a key={other.id} href={pagePath(other)}>{other.title}</a>)}
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
