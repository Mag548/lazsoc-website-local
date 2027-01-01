import { useReducedMotion, useSmoothScroll } from './useMotion';
import ClubDirectory from './components/ClubDirectory';
import { sections, clubDirectory, pagePath } from './data/navigation';
import CategoryPage from './components/CategoryPage';
import Header from './components/Header';
import Hero from './components/Hero';
import FallingLeaf from './components/FallingLeaf';
import LeafPlayback from './components/LeafPlayback';
import FilmChapter from './components/FilmChapter';
import { About, Discovery, Store, Life, Partners, Questions, Finale } from './components/HomeSections';

function Home() {
  const reducedMotion = useReducedMotion();
  const lenis = useSmoothScroll(reducedMotion);
  return (
    <>
      <Header />
      <FallingLeaf reducedMotion={reducedMotion} />
      {!reducedMotion && <LeafPlayback lenis={lenis} />}
      <main>
        <Hero reducedMotion={reducedMotion} lenis={lenis} />
        <About reducedMotion={reducedMotion} />
        <Discovery reducedMotion={reducedMotion} />
        <FilmChapter reducedMotion={reducedMotion} />
        <Store reducedMotion={reducedMotion} />
        <Life />
        <Partners />
        <Questions />
      </main>
      <Finale reducedMotion={reducedMotion} />
    </>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/?(index\.html)?$/, '/');
  const slug = window.location.pathname.split('/')[1];
  const current = sections.find(page => page.id === slug);
  if (!current) return <Home />;
  return (
    <>
      <Header current={current} />
      {path === pagePath(clubDirectory) ? <ClubDirectory /> : <CategoryPage page={current} />}
    </>
  );
}
