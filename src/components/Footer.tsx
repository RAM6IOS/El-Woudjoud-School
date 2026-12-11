import {
  BRAND,
  CONTACT_INFO,
  FOOTER_COPY,
  IMAGES,
  NAV_LABELS,
  type Language,
  type PageId,
} from '../data/content';
import { SchoolImage } from './SchoolImage';

interface FooterProps {
  lang: Language;
  onSetLanguage: (lang: Language) => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ lang, onSetLanguage, onNavigate }: FooterProps) {
  const nextLang: Language = lang === 'ar' ? 'fr' : 'ar';

  return (
    <footer
      id="footer-contact"
      className="bg-brand-charcoal text-on-brand-charcoal py-14 border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        {/* Brand Column */}
        <div className="flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home', 'hero')}
            className="inline-flex self-start bg-surface-container-lowest rounded-md p-2 cursor-pointer"
          >
            <SchoolImage
              src={IMAGES.logo}
              alt={BRAND.logoAlt[lang]}
              className="h-14 w-auto object-contain"
            />
          </button>
          <p className="font-body text-body-sm text-on-brand-charcoal">
            {BRAND.slogan[lang]}
          </p>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-brand-gold">
            {FOOTER_COPY.quickLinksTitle[lang]}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'hero')}
                className="hover:text-brand-gold transition-colors duration-150 cursor-pointer"
              >
                {NAV_LABELS.home[lang]}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about', 'about-hero')}
                className="hover:text-brand-gold transition-colors duration-150 cursor-pointer"
              >
                {NAV_LABELS.about[lang]}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'programs')}
                className="hover:text-brand-gold transition-colors duration-150 cursor-pointer"
              >
                {NAV_LABELS.programs[lang]}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'activities')}
                className="hover:text-brand-gold transition-colors duration-150 cursor-pointer"
              >
                {NAV_LABELS.activities[lang]}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'news')}
                className="hover:text-brand-gold transition-colors duration-150 cursor-pointer"
              >
                {NAV_LABELS.news[lang]}
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-brand-gold">
            {FOOTER_COPY.contactTitle[lang]}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm">
            <li className="flex items-start gap-gutter-xs">
              <span
                className="material-symbols-outlined text-title-md text-brand-gold shrink-0 mt-0.5"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-title-md text-brand-gold shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <a
                href={CONTACT_INFO.phoneHref}
                dir="ltr"
                className="hover:text-brand-gold tabular-nums transition-colors duration-150"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-title-md text-brand-gold shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <a
                href={CONTACT_INFO.emailHref}
                dir="ltr"
                className="hover:text-brand-gold transition-colors duration-150"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Social & Language Column */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-brand-gold">
            {FOOTER_COPY.socialTitle[lang]}
          </h3>
          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-brand-charcoal hover:text-brand-gold transition-colors duration-150"
          >
            <span
              className="material-symbols-outlined text-title-md text-brand-gold"
              aria-hidden="true"
            >
              public
            </span>
            <span>{FOOTER_COPY.facebookLabel[lang]}</span>
          </a>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSetLanguage(nextLang)}
              className="px-4 py-1.5 rounded-full border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-on-brand-gold font-label text-label-sm cursor-pointer transition-colors duration-150 whitespace-nowrap"
            >
              {FOOTER_COPY.switchLangLabel[lang]}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg mt-10 pt-6 border-t border-outline-variant/40 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm">
        <p>{FOOTER_COPY.copyright[lang]}</p>
      </div>
    </footer>
  );
}
