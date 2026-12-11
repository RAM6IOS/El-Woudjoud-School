import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import {
  InquiryModal,
  NewsModal,
  PhotoLightboxModal,
  ProgramModal,
} from './components/Modals';
import {
  PAGE_TITLES,
  type ActivityItem,
  type GalleryPhoto,
  type Language,
  type NewsItem,
  type PageId,
  type ProgramItem,
} from './data/content';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('elwoudjoud_lang');
    if (saved === 'fr' || saved === 'ar') return saved;
  } catch {
    // ignore storage access errors
  }
  return 'ar';
}

function getInitialPage(): PageId {
  const hash = window.location.hash.toLowerCase();
  if (hash.startsWith('#about')) return 'about';
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);

  // Modal States
  const [inquiryState, setInquiryState] = useState<{
    open: boolean;
    subject?: string;
  }>({ open: false });
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );
  const [lightboxItem, setLightboxItem] = useState<
    | { kind: 'activity'; data: ActivityItem }
    | { kind: 'gallery'; data: GalleryPhoto }
    | null
  >(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  // Synchronize HTML lang, dir, and document title
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = PAGE_TITLES[activePage][lang];

    try {
      localStorage.setItem('elwoudjoud_lang', lang);
    } catch {
      // ignore
    }
  }, [lang, activePage]);

  // Listen to browser hashchange for back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#about' || hash.startsWith('#about-')) {
        setActivePage('about');
      } else if (hash === '#home' || hash === '' || hash === '#hero') {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback(
    (targetPage: PageId, sectionId?: string) => {
      const pageChanged = targetPage !== activePage;
      setActivePage(targetPage);

      const newHash =
        targetPage === 'about'
          ? sectionId && sectionId !== 'about-hero'
            ? `#${sectionId}`
            : '#about'
          : sectionId && sectionId !== 'hero'
            ? `#${sectionId}`
            : '#hero';

      if (window.location.hash !== newHash) {
        window.history.pushState(null, '', newHash);
      }

      const scrollToTarget = () => {
        if (!sectionId || sectionId === 'hero' || sectionId === 'about-hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      if (pageChanged) {
        window.requestAnimationFrame(() => {
          window.setTimeout(scrollToTarget, 40);
        });
      } else {
        scrollToTarget();
      }
    },
    [activePage]
  );

  const openInquiry = useCallback((subject?: string) => {
    setSelectedProgram(null);
    setLightboxItem(null);
    setSelectedNews(null);
    setInquiryState({ open: true, subject });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        lang={lang}
        activePage={activePage}
        onSetLanguage={setLang}
        onNavigate={handleNavigate}
        onOpenInquiry={() => openInquiry()}
      />

      {activePage === 'home' ? (
        <HomePage
          lang={lang}
          onNavigate={handleNavigate}
          onOpenInquiry={openInquiry}
          onSelectProgram={(program) => setSelectedProgram(program)}
          onSelectActivity={(activity) =>
            setLightboxItem({ kind: 'activity', data: activity })
          }
          onSelectNews={(news) => setSelectedNews(news)}
        />
      ) : (
        <AboutPage
          lang={lang}
          onOpenInquiry={openInquiry}
          onSelectGalleryPhoto={(photo) =>
            setLightboxItem({ kind: 'gallery', data: photo })
          }
        />
      )}

      <Footer lang={lang} onSetLanguage={setLang} onNavigate={handleNavigate} />

      {/* Interactive Modals */}
      {inquiryState.open && (
        <InquiryModal
          lang={lang}
          initialSubject={inquiryState.subject}
          onClose={() => setInquiryState({ open: false })}
        />
      )}

      {selectedProgram && (
        <ProgramModal
          lang={lang}
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
          onInquire={(programId) => openInquiry(programId)}
        />
      )}

      {lightboxItem && (
        <PhotoLightboxModal
          lang={lang}
          item={lightboxItem}
          onClose={() => setLightboxItem(null)}
          onInquire={() => openInquiry()}
        />
      )}

      {selectedNews && (
        <NewsModal
          lang={lang}
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
          onInquire={() => openInquiry('general')}
        />
      )}
    </div>
  );
}
