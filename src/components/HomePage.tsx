import { useState } from 'react';
import {
  ACTIVITIES,
  ACTIVITY_FILTERS,
  CONTACT_INFO,
  ENVIRONMENT_PILLARS,
  HOME_COPY,
  IMAGES,
  NEWS_ITEMS,
  PROGRAMS,
  type ActivityCategory,
  type ActivityItem,
  type Language,
  type NewsItem,
  type PageId,
  type ProgramItem,
} from '../data/content';
import { SchoolImage } from './SchoolImage';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenInquiry: (subject?: string) => void;
  onSelectProgram: (program: ProgramItem) => void;
  onSelectActivity: (activity: ActivityItem) => void;
  onSelectNews: (news: NewsItem) => void;
}

export function HomePage({
  lang,
  onNavigate,
  onOpenInquiry,
  onSelectProgram,
  onSelectActivity,
  onSelectNews,
}: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>('all');

  const dirArrow = lang === 'ar' ? 'arrow_back' : 'arrow_forward';

  const filteredActivities =
    activeCategory === 'all'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeCategory);

  return (
    <main className="flex-1">
      {/* B. Hero Section */}
      <section
        id="hero"
        className="bg-surface py-12 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Text Content */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center self-start gap-gutter-sm px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-brand-gold">
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                auto_stories
              </span>
              <span className="font-label text-label-md">
                {HOME_COPY.heroBadge[lang]}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {HOME_COPY.heroTitle[lang]}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {HOME_COPY.heroSubtitle[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about', 'about-hero')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-brand-red text-on-brand-red hover:bg-brand-burgundy shadow-sm cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  school
                </span>
                <span className="font-label text-label-lg">
                  {HOME_COPY.heroPrimaryCta[lang]}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-surface-container-lowest text-primary border border-primary hover:bg-surface-container-low cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">
                  {HOME_COPY.heroSecondaryCta[lang]}
                </span>
              </button>
            </div>
          </div>

          {/* Hero Photo */}
          <div className="lg:col-span-6">
            <div className="bg-surface-container-lowest rounded-xl p-gutter-md border border-outline-variant shadow-md">
              <SchoolImage
                src={IMAGES.heroEnvironment}
                alt={HOME_COPY.heroPhotoAlt[lang]}
                className="w-full h-80 lg:h-96 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* C. About Section */}
      <section
        id="about"
        className="bg-surface-container-lowest py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* School Building Photo */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-surface-container-lowest rounded-xl p-gutter-sm border border-outline-variant shadow-sm">
              <SchoolImage
                src={IMAGES.schoolBuilding}
                alt={HOME_COPY.aboutBuildingAlt[lang]}
                className="w-full h-72 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* About Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span
              role="status"
              className="inline-flex items-center self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container"
            >
              <span className="font-label text-label-sm">
                {HOME_COPY.aboutBadge[lang]}
              </span>
            </span>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {HOME_COPY.aboutTitle[lang]}
            </h2>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {HOME_COPY.aboutBody[lang]}
            </p>

            <p className="font-body text-body-sm text-on-surface-variant">
              {HOME_COPY.aboutNote[lang]}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about', 'about-hero')}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-brand-burgundy cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
              >
                <span>{HOME_COPY.aboutReadMore[lang]}</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  {dirArrow}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* D. Educational Programs */}
      <section
        id="programs"
        className="bg-surface py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {HOME_COPY.programsKicker[lang]}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {HOME_COPY.programsTitle[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PROGRAMS.map((program) => (
              <article
                key={program.id}
                onClick={() => onSelectProgram(program)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProgram(program);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-lg overflow-hidden shadow-sm flex flex-col h-full cursor-pointer transition-colors duration-150 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="overflow-hidden border-b border-outline-variant">
                  <SchoolImage
                    src={program.image}
                    alt={program.alt[lang]}
                    className="w-full h-48 object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <header className="px-gutter-lg pt-gutter-lg pb-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
                    {program.title[lang]}
                  </h3>
                </header>
                <div className="px-gutter-lg pb-gutter-lg flex-1">
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {program.description[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Our Educational Environment */}
      <section
        id="environment"
        className="bg-surface-container-low py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-primary">
              {HOME_COPY.environmentKicker[lang]}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {HOME_COPY.environmentTitle[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {ENVIRONMENT_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-full"
              >
                <div className="w-12 h-12 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-headline-sm"
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {pillar.title[lang]}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. School Activities Preview */}
      <section
        id="activities"
        className="bg-surface-container-lowest py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-primary">
                {HOME_COPY.activitiesKicker[lang]}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                {HOME_COPY.activitiesTitle[lang]}
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="flex flex-wrap gap-gutter-sm"
              role="tablist"
              aria-label={HOME_COPY.activitiesFilterAria[lang]}
            >
              {ACTIVITY_FILTERS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface border border-outline-variant hover:border-primary'
                    }`}
                  >
                    {filter.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredActivities.map((activity) => (
              <button
                key={activity.id}
                type="button"
                onClick={() => onSelectActivity(activity)}
                className="group bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden hover:border-primary flex flex-col h-full text-start cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="w-full overflow-hidden border-b border-outline-variant">
                  <SchoolImage
                    src={activity.image}
                    alt={activity.alt[lang]}
                    className="w-full h-44 object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
                    {activity.title[lang]}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activity.description[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* G. News and Announcements */}
      <section
        id="news"
        className="bg-surface py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {HOME_COPY.newsKicker[lang]}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {HOME_COPY.newsTitle[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {NEWS_ITEMS.map((item) => (
              <article
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="inline-flex self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    {item.badge[lang]}
                  </span>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {item.title[lang]}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.summary[lang]}
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onSelectNews(item)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-brand-burgundy cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                  >
                    <span>{HOME_COPY.readMore[lang]}</span>
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      {dirArrow}
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Parent CTA */}
      <section
        id="cta-inquiry"
        className="bg-brand-burgundy text-on-brand-burgundy py-16 lg:py-20 border-t-4 border-brand-gold"
      >
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-brand-burgundy text-balance">
            {HOME_COPY.ctaTitle[lang]}
          </h2>
          <p className="font-body text-body-lg text-on-brand-burgundy max-w-prose text-pretty">
            {HOME_COPY.ctaBody[lang]}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-md bg-surface-container-lowest text-primary hover:bg-surface-container font-label text-label-lg shadow-sm cursor-pointer transition-colors duration-150 whitespace-nowrap"
            >
              {HOME_COPY.ctaPrimary[lang]}
            </button>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-md border border-on-brand-burgundy text-on-brand-burgundy hover:bg-brand-red font-label text-label-lg transition-colors duration-150 whitespace-nowrap"
            >
              {HOME_COPY.ctaSecondary[lang]}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
