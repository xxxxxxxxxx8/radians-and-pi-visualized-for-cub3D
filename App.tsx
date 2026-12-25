
import React, { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import { PAGES, PAGES_BY_ID, type PageId } from './site/siteMap';

const pageFromAddress = () => PAGES_BY_ID[window.location.hash.slice(1) as PageId] ?? PAGES[0];

const goTo = (id: PageId) => {
  window.location.hash = id;
};

const App: React.FC = () => {
  const [activePage, setActivePage] = useState(pageFromAddress);
  const main = useRef<HTMLElement>(null);
  const Page = activePage.Component;
  const next = PAGES[PAGES.indexOf(activePage) + 1];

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
      <Sidebar activePageId={activePage.id} pages={PAGES} />

      <main ref={main} className="flex-1 min-w-0 overflow-y-auto h-screen">
        <TopBar activePage={activePage} pages={PAGES} onNavigate={goTo} />
        <div className="max-w-6xl mx-auto p-5 md:p-12">
          <Page />
          {next && (
            <a href={`#${next.id}`} className="block max-w-4xl mt-10 p-6 rounded-3xl border border-slate-800 bg-slate-900 hover:border-emerald-500">
              <span className="block text-sm text-slate-400">Next</span>
              <span className="block mt-1 text-lg font-bold text-white">{next.title}</span>
            </a>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
