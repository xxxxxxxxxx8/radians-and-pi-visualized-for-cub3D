
import React, { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import { PAGES, PAGES_BY_ID, type PageId } from './site/siteMap';

const pageFromAddress = () => PAGES_BY_ID[window.location.hash.slice(1) as PageId] ?? PAGES[0];

const LINKS = [
  ['Play the finished game', 'https://xxxxxxxxxx8.github.io/cub3d/'],
  ['Read the code', 'https://github.com/xxxxxxxxxx8/radians-and-pi-visualized-for-cub3D'],
  ['More projects', 'https://github.com/xxxxxxxxxx8'],
];

const goTo = (id: PageId) => {
  window.location.hash = id;
};

const App: React.FC = () => {
  const [activePage, setActivePage] = useState(pageFromAddress);
  const main = useRef<HTMLElement>(null);
  const Page = activePage.Component;

  useEffect(() => {
    const follow = () => setActivePage(pageFromAddress());
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  useEffect(() => {
    main.current?.scrollTo(0, 0);
    document.title = `${activePage.shortTitle}, raycasting explained`;
  }, [activePage]);

  return (
    <div className="flex bg-[#020617] min-h-screen text-slate-200">
      <Sidebar activePageId={activePage.id} pages={PAGES} onNavigate={goTo} />

      <main ref={main} className="flex-1 min-w-0 overflow-y-auto h-screen">
        <TopBar activePage={activePage} pages={PAGES} onNavigate={goTo} />
        <div className="max-w-6xl mx-auto p-5 md:p-12">
          <Page />
        </div>
        <footer className="max-w-6xl mx-auto px-5 md:px-12 pb-12 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {LINKS.map(([text, href]) => (
            <a key={href} href={href} className="text-emerald-400 underline underline-offset-4">{text}</a>
          ))}
        </footer>
      </main>
    </div>
  );
};

export default App;
