import React, { useEffect, useState } from 'react';
import { CategoryId, Lang, PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { StoryPage } from './pages/StoryPage';
import { VisitPage } from './pages/VisitPage';

function pathToPage(pathname: string): PageId {
  if (pathname.startsWith('/menu')) return 'menu';
  if (pathname.startsWith('/restaurant') || pathname.startsWith('/story')) return 'story';
  if (pathname.startsWith('/visit') || pathname.startsWith('/contact')) return 'visit';
  return 'home';
}

function pageToPath(page: PageId): string {
  switch (page) {
    case 'menu':
      return '/menu';
    case 'story':
      return '/restaurant';
    case 'visit':
      return '/visit';
    default:
      return '/';
  }
}

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('fr');
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    pathToPage(window.location.pathname)
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(pathToPage(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page: PageId, category?: CategoryId) => {
    if (category) {
      setSelectedCategory(category);
    } else if (page === 'menu' && currentPage !== 'menu') {
      setSelectedCategory('all');
    }
    setCurrentPage(page);
    const nextPath = pageToPath(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text">
      <Header
        lang={lang}
        onChangeLang={setLang}
        currentPage={currentPage}
        onNavigate={(p) => handleNavigate(p)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'menu' && (
          <MenuPage
            lang={lang}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
        {currentPage === 'story' && (
          <StoryPage lang={lang} onNavigate={(p) => handleNavigate(p)} />
        )}
        {currentPage === 'visit' && <VisitPage lang={lang} />}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
