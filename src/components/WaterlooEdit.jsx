import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion, useSmoothScroll } from '../useMotion';
import { waterloo } from '../data/navigation';
import { food } from '../data/waterlooFood';
import { photos, imagePath } from '../data/waterlooAssets';
import './WaterlooEdit.css';

const chapters = ['Food & Drink', 'Explore Waterloo', 'With Friends'];
const maps = name => 'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(name + ', Waterloo, Ontario');

function Arrow() {
  return <svg className="we-arrow" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M3 17 17 3M3 3h14v14" fill="none" stroke="currentColor" strokeWidth="1.7" />
  </svg>;
}

function Stamp() {
  return (
    <svg className="we-stamp" viewBox="0 0 150 150" aria-hidden="true">
      <defs><path id="we-ring" d="M75 75m-56 0a56 56 0 1 1 112 0a56 56 0 1 1 -112 0" /></defs>
      <circle cx="75" cy="75" r="71" fill="none" stroke="currentColor" />
      <text fill="currentColor" fontSize="10" fontWeight="700">
        <textPath href="#we-ring" textLength="350">STUDENT APPROVED · LAZSOC · WATERLOO · </textPath>
      </text>
      <path fill="currentColor" d="M75 30 Q79 71 116 75 Q79 79 75 120 Q71 79 34 75 Q71 71 75 30" />
    </svg>
  );
}

function Heading({ label, first, last, children }) {
  return <header className="we-heading">
    <div className="section-kicker">{label}</div>
    <h2>{first} <em>{last}</em></h2>
    <p>{children}</p>
  </header>;
}

function FoodGuide() {
  const [index, setIndex] = useState(0);
  const [preview, setPreview] = useState(null);
  const tabList = useRef(null);
  const category = food[index];
  const photo = preview || photos.categories[category.key];

  useLayoutEffect(() => {
    // The number of places changes the start of the pinned filmstrip.
    ScrollTrigger.refresh();
  }, [index]);

  function navigate(event) {
    const next = {
      Home: 0, End: food.length - 1,
      ArrowRight: (index + 1) % food.length,
      ArrowLeft: (index + food.length - 1) % food.length,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabList.current.children[next].focus();
    setIndex(next);
  }

  return (
    <section className="we-food section-padding" id="we-0" tabIndex={-1}>
      <Heading label="01 / THE FOOD GUIDE" first="Good food." last="Better company.">
        From meals between lectures to late-night cravings.
      </Heading>
      <div className="we-directory">
        <figure>
          <div className="we-portrait">
            {[...Object.values(photos.categories), ...Object.values(photos.restaurants)].map(file =>
              <img key={file} loading="lazy" alt="" src={imagePath(file)} data-visible={photo === file} />)}
          </div>
          <figcaption><strong>{category.title}</strong><span>{category.places.length} picks</span>
            <i>{category.caption}</i>
          </figcaption>
        </figure>
        <div>
          <div className="we-tabs" role="tablist" aria-label="Food categories" ref={tabList} onKeyDown={navigate}>
            {food.map(({ title, key }, i) =>
              <button key={key} role="tab" id={'tab-' + key} aria-controls={'list-' + key}
                aria-selected={i === index} tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}>{title}</button>)}
          </div>
          {food.map(({ key, places }, i) =>
            <div key={key} role="tabpanel" id={'list-' + key} aria-labelledby={'tab-' + key} hidden={index !== i}>
              {index === i && places.map(({ name, description }, n) => {
                const show = () => setPreview(photos.restaurants[name]);
                const clear = () => setPreview(null);
                return <a className="we-place" key={name} href={maps(name)} target="_blank" rel="noreferrer"
                  style={{ animationDelay: n * 38 + 'ms' }}
                  onMouseEnter={show} onMouseLeave={clear} onFocus={show} onBlur={clear}>
                  <small>{String(n + 1).padStart(2, '0')}</small>
                  <span><strong>{name}</strong>{description}</span>
                  <Arrow />
                </a>;
              })}
            </div>)}
          <p className="we-note">Prices and availability may change. Check with the restaurant before you go.</p>
        </div>
      </div>
    </section>
  );
}

function useEditorialMotion(root, reduced) {
  useLayoutEffect(() => {
    if (reduced) return;
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      gsap.from('.we-intro > *', { y: 30, opacity: 0, duration: .9, stagger: .11, ease: 'power3.out' });
      gsap.to('.we-hero > img', {
        yPercent: 10, ease: 'none',
        scrollTrigger: { trigger: '.we-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      for (const group of ['.we-heading', '.we-grid', '.we-ending']) {
        gsap.utils.toArray(group).forEach(element => {
          gsap.from(element.children, {
            y: 28, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          });
        });
      }
      media.add('(min-width: 960px) and (min-height: 660px) and (pointer: fine)', () => {
        const section = root.current.querySelector('.we-friends');
        const strip = section.querySelector('.we-strip');
        const distance = () => strip.scrollWidth - section.clientWidth;
        strip.scrollLeft = 0;
        gsap.to(strip, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: {
            trigger: section, pin: true, start: 'center center', end: () => '+=' + distance(),
            scrub: .45, invalidateOnRefresh: true,
          },
        });
      });
    }, root);
    return () => { media.revert(); context.revert(); };
  }, [root, reduced]);
}

export default function WaterlooEdit() {
  const root = useRef(null);
  const reduced = useReducedMotion();
  const lenis = useSmoothScroll(reduced);
  useLayoutEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta.content;
    document.title = waterloo.title + ' | LazSoc';
    meta.content = waterloo.description;
    window.scrollTo(0, 0);
    root.current.focus({ preventScroll: true });
    return () => { meta.content = previous; };
  }, []);
  useEditorialMotion(root, reduced);

  function jump(i) {
    const target = document.getElementById('we-' + i);
    target.focus({ preventScroll: true });
    if (lenis.current) lenis.current.scrollTo(target);
    else target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  }

  return (
    <main className="waterloo-edit" id="waterloo-favs" tabIndex={-1} ref={root}>
      <header className="we-hero">
        <img src={imagePath(photos.hero)} alt="Looking over the intersection in Uptown Waterloo" fetchPriority="high" />
        <div className="we-intro">
          <div className="section-kicker section-kicker--light">THE WATERLOO EDIT</div>
          <h1>Beyond the<br /><em>classroom.</em></h1>
          <strong>Eat. Explore. Experience Waterloo.</strong>
          <p>{waterloo.description}</p>
        </div>
        <Stamp />
        <button className="we-scroll" onClick={() => jump(0)}>SCROLL <Arrow /></button>
      </header>
      <nav className="we-index section-padding" aria-label="Guide sections">
        {chapters.map((name, i) => <button key={name} onClick={() => jump(i)}>
          <small>0{i + 1}</small>{name}<Arrow />
        </button>)}
      </nav>
      <FoodGuide />
      <section id="we-1" className="we-explore section-padding" tabIndex={-1}>
        <Heading label="02 / EXPLORE THE CITY" first="Make Waterloo" last="yours.">
          There's more to university than lectures and deadlines.
        </Heading>
        <div className="we-grid">
          {photos.city.map(place => <a key={place.name} href={maps(place.name)} target="_blank" rel="noreferrer">
            <div>
              <img loading="lazy" alt="" src={imagePath(place.image + '-3840.webp')}
                srcSet={[800, 1600, 3840].map(width =>
                  `${imagePath(place.image)}-${width}.webp ${width}w`).join(', ')}
                sizes="(max-width: 700px) 110vw, 64vw" />
            </div>
            <strong>{place.name}<Arrow /></strong>
            <p>{place.caption}</p>
          </a>)}
        </div>
      </section>
      <section className="we-friends" id="we-2" tabIndex={-1}>
        <Heading label="03 / BETTER TOGETHER" first="Make some" last="memories.">
          The best university memories aren't always made in the classroom.
        </Heading>
        <div className="we-strip" role="group" aria-label="Places to go with friends">
          {photos.friends.map(({ name, image, logo }, i) => <figure key={name}>
            <img loading="lazy" alt="" src={imagePath(image)} data-logo={logo} />
            <figcaption><small>0{i + 1}</small>{name}</figcaption>
          </figure>)}
        </div>
      </section>
      <section className="we-ending section-padding">
        <span>Four years.</span><span>Countless memories.</span><em>One Waterloo.</em>
        <p>Live, Love, LazSoc.</p>
      </section>
      <aside className="we-credits section-padding">
        <a href="https://commons.wikimedia.org/wiki/File:Uptown_Waterloo_Ontario.JPG">Uptown Waterloo by Giligone</a>
        {' '}(<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>)
        {' · '}<a href="https://commons.wikimedia.org/wiki/File:Athena_Lam_2016_(Unsplash).jpg">Latte art by Athena Lam</a>
        {' '}(<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>)<br />
        <a href="https://commons.wikimedia.org/wiki/File:Silver_Lake_-_Waterloo,_Ontario_2019-10-11_(01).jpg">Silver Lake by Ryan Hodnett</a>
        {' · '}<a href="https://commons.wikimedia.org/wiki/File:Spur_Line_Trail_near_Ferdinand.jpg">Spur Line Trail by Julius177</a>
        {' · '}<a href="https://commons.wikimedia.org/wiki/File:St_Jacobs_Farmers_Market_2021.jpg">St. Jacobs Farmers’ Market by Sylvia Fox McCarthy Bevan</a>
        {' '}(<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>). Photos resized and cropped for layout.
      </aside>
    </main>
  );
}
