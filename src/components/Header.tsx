import { useState } from 'react';
import {
  BRAND,
  IMAGES,
  NAV_LABELS,
  type Language,
  type PageId,
} from '../data/content';
import { SchoolImage } from './SchoolImage';

interface HeaderProps {
  lang: Language;
  activePage: PageId;
  onSetLanguage: (lang: Language) => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenInquiry: () => void;
}

export function Header({
  lang,
  activePage,
  onSetLanguage,
  onNavigate,
  onOpenInquiry,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageId, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const handleInquiryClick = () => {
    setMobileMenuOpen(false);
    onOpenInquiry();
  };

  const navItems: {
    id: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'home',
      label: NAV_LABELS.home[lang],
      isActive: activePage === 'home',
      onClick: () => handleLinkClick('home', 'hero'),
    },
    {
      id: 'about',
      label: NAV_LABELS.about[lang],
      isActive: activePage === 'about',
      onClick: () => handleLinkClick('about', 'about-hero'),
    },
    {
      id: 'programs',
      label: NAV_LABELS.programs[lang],
      isActive: false,
      onClick: () => handleLinkClick('home', 'programs'),
    },
    {
      id: 'activities',
      label: NAV_LABELS.activities[lang],
      isActive: false,
      onClick: () => handleLinkClick('home', 'activities'),
    },
    {
      id: 'news',
      label: NAV_LABELS.news[lang],
      isActive: false,
      onClick: () => handleLinkClick('home', 'news'),
    },
    {
      id: 'gallery',
      label: NAV_LABELS.gallery[lang],
      isActive: false,
      onClick: () =>
        activePage === 'about'
          ? handleLinkClick('about', 'school-gallery')
          : handleLinkClick('home', 'activities'),
    },
    {
      id: 'enrollment',
      label: NAV_LABELS.enrollment[lang],
      isActive: false,
      onClick: () =>
        activePage === 'about'
          ? handleLinkClick('about', 'about-cta')
          : handleLinkClick('home', 'cta-inquiry'),
    },
    {
      id: 'contact',
      label: NAV_LABELS.contact[lang],
      isActive: false,
      onClick: () => handleLinkClick(activePage, 'footer-contact'),
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
        {/* Original El Woudjoud Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'hero')}
          className="flex items-center gap-gutter-sm shrink-0 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <div className="bg-surface-container-lowest rounded-sm p-1 border border-outline-variant">
            <SchoolImage
              src={IMAGES.logo}
              alt={BRAND.logoAlt[lang]}
              className="h-12 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-headline text-title-md text-on-surface whitespace-nowrap">
              {BRAND.name[lang]}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
              {BRAND.location[lang]}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label={NAV_LABELS.mainNavAria[lang]}
          className="hidden xl:flex items-center gap-gutter-md"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`font-label text-label-md px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                item.isActive
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface hover:text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions: Language Switcher + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {/* Language Selector */}
          <div
            className="inline-flex items-center rounded-full bg-surface-container border border-outline-variant p-1"
            role="group"
            aria-label={NAV_LABELS.languageGroupAria[lang]}
          >
            <button
              type="button"
              onClick={() => onSetLanguage('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                lang === 'ar'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:text-primary'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => onSetLanguage('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                lang === 'fr'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:text-primary'
              }`}
            >
              FR
            </button>
          </div>

          {/* Header Primary CTA */}
          <button
            type="button"
            onClick={handleInquiryClick}
            className="hidden md:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy shadow-sm cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="font-label text-label-lg">
              {NAV_LABELS.cta[lang]}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={
              mobileMenuOpen
                ? NAV_LABELS.closeMenu[lang]
                : NAV_LABELS.openMenu[lang]
            }
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container cursor-pointer transition-colors duration-150"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant px-gutter-md py-gutter-md">
          <nav
            className="flex flex-col gap-gutter-sm"
            aria-label={NAV_LABELS.mobileNavAria[lang]}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`font-label text-label-lg py-2 px-3 rounded-md text-start cursor-pointer transition-colors duration-150 ${
                  item.isActive
                    ? 'text-primary bg-surface-container-low'
                    : 'text-on-surface hover:text-primary hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleInquiryClick}
              className="mt-2 inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              {NAV_LABELS.cta[lang]}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
