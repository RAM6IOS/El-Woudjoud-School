import {
  ABOUT_COPY,
  BRAND,
  CONTACT_INFO,
  GALLERY_PHOTOS,
  IDENTITY_PILLARS,
  IMAGES,
  type GalleryPhoto,
  type Language,
} from '../data/content';
import { SchoolImage } from './SchoolImage';

interface AboutPageProps {
  lang: Language;
  onOpenInquiry: (subject?: string) => void;
  onSelectGalleryPhoto: (photo: GalleryPhoto) => void;
}

export function AboutPage({
  lang,
  onOpenInquiry,
  onSelectGalleryPhoto,
}: AboutPageProps) {
  const scrollToMission = () => {
    const el = document.getElementById('mission-vision');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="flex-1">
      {/* 1. About Hero Section */}
      <section
        id="about-hero"
        className="bg-surface py-12 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center self-start gap-gutter-sm px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-brand-gold">
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                school
              </span>
              <span className="font-label text-label-md">
                {ABOUT_COPY.heroBadge[lang]}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {ABOUT_COPY.heroTitle[lang]}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {ABOUT_COPY.heroBody[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={scrollToMission}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy shadow-sm cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">
                  {ABOUT_COPY.heroPrimaryCta[lang]}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-surface-container-lowest text-primary border border-primary hover:bg-surface-container-low cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">
                  {ABOUT_COPY.heroSecondaryCta[lang]}
                </span>
              </button>
            </div>
          </div>

          {/* Original Logo & Authentic Institutional Card */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-xl shadow-md flex flex-col items-center text-center gap-gutter-md">
              <div className="p-gutter-md bg-surface-container-lowest rounded-lg border border-outline-variant">
                <SchoolImage
                  src={IMAGES.logo}
                  alt={BRAND.logoAlt[lang]}
                  className="h-32 w-auto object-contain mx-auto"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-title-lg text-on-surface">
                  {ABOUT_COPY.emblemTitle[lang]}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {ABOUT_COPY.emblemSubtitle[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. School Introduction */}
      <section
        id="school-intro"
        className="bg-surface-container-lowest py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-surface-container-lowest rounded-xl p-gutter-sm border border-outline-variant shadow-sm">
              <SchoolImage
                src={IMAGES.schoolBuilding}
                alt={
                  lang === 'ar'
                    ? 'واجهة ومدخل مدرسة الوجود — البليدة'
                    : "Façade et entrée d'El Woudjoud School — Blida"
                }
                className="w-full h-72 object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span
              role="status"
              className="inline-flex items-center self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container"
            >
              <span className="font-label text-label-sm">
                {ABOUT_COPY.introBadge[lang]}
              </span>
            </span>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {ABOUT_COPY.introTitle[lang]}
            </h2>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {ABOUT_COPY.introBody[lang]}
            </p>

            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-primary shrink-0"
                aria-hidden="true"
              >
                edit_note
              </span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {ABOUT_COPY.introAdminNote[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section
        id="mission-vision"
        className="bg-surface py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {ABOUT_COPY.missionKicker[lang]}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {ABOUT_COPY.missionSectionTitle[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Mission Card */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md h-full">
              <div className="w-12 h-12 rounded-md bg-primary text-on-primary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-headline-sm"
                  aria-hidden="true"
                >
                  volunteer_activism
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                {ABOUT_COPY.missionTitle[lang]}
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty flex-1">
                {ABOUT_COPY.missionBody[lang]}
              </p>
              <span className="font-label text-label-sm text-on-surface-variant">
                {ABOUT_COPY.approvalNote[lang]}
              </span>
            </article>

            {/* Vision Card */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md h-full">
              <div className="w-12 h-12 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-headline-sm"
                  aria-hidden="true"
                >
                  lightbulb
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                {ABOUT_COPY.visionTitle[lang]}
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty flex-1">
                {ABOUT_COPY.visionBody[lang]}
              </p>
              <span className="font-label text-label-sm text-on-surface-variant">
                {ABOUT_COPY.approvalNote[lang]}
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Educational Identity */}
      <section
        id="educational-identity"
        className="bg-surface-container-low py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {ABOUT_COPY.identityKicker[lang]}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {ABOUT_COPY.identityTitle[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {IDENTITY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <span
                  className="material-symbols-outlined text-headline-sm text-primary"
                  aria-hidden="true"
                >
                  {pillar.icon}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {pillar.title[lang]}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Authentic School Photographs Section */}
      <section
        id="school-gallery"
        className="bg-surface-container-lowest py-16 lg:py-20 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">
              {ABOUT_COPY.galleryKicker[lang]}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {ABOUT_COPY.galleryTitle[lang]}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ABOUT_COPY.galleryDescription[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {GALLERY_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectGalleryPhoto(photo)}
                className="group rounded-lg bg-surface-container-lowest border border-outline-variant hover:border-primary overflow-hidden shadow-sm flex flex-col cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="w-full overflow-hidden border-b border-outline-variant">
                  <SchoolImage
                    src={photo.image}
                    alt={photo.alt[lang]}
                    className="w-full h-52 object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-gutter-md text-center w-full">
                  <h3 className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                    {photo.title[lang]}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact CTA */}
      <section
        id="about-cta"
        className="bg-brand-burgundy text-on-brand-burgundy py-16 lg:py-20 border-t-4 border-brand-gold"
      >
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-brand-burgundy text-balance">
            {ABOUT_COPY.ctaTitle[lang]}
          </h2>
          <p className="font-body text-body-lg text-on-brand-burgundy max-w-prose text-pretty">
            {ABOUT_COPY.ctaBody[lang]}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-md bg-surface-container-lowest text-primary hover:bg-surface-container font-label text-label-lg shadow-sm cursor-pointer transition-colors duration-150 whitespace-nowrap"
            >
              {ABOUT_COPY.ctaPrimary[lang]}
            </button>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-md border border-on-brand-burgundy text-on-brand-burgundy hover:bg-brand-red font-label text-label-lg tabular-nums transition-colors duration-150 whitespace-nowrap"
              dir="ltr"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
