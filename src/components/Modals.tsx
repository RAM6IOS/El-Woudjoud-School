import { useEffect, useState, type FormEvent } from 'react';
import {
  CONTACT_INFO,
  type ActivityItem,
  type GalleryPhoto,
  type Language,
  type NewsItem,
  type ProgramItem,
} from '../data/content';
import { SchoolImage } from './SchoolImage';

interface ModalBackdropProps {
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}

function ModalBackdrop({ onClose, ariaLabel, children }: ModalBackdropProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-brand-charcoal/70 backdrop-blur-[2px] flex items-center justify-center p-gutter-md overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl overflow-hidden my-auto"
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Enrollment & Parent Inquiry Modal                                       */
/* -------------------------------------------------------------------------- */

interface InquiryModalProps {
  lang: Language;
  initialSubject?: string;
  onClose: () => void;
}

interface StoredInquiry {
  reference: string;
  parentName: string;
  phone: string;
  program: string;
  submittedAt: string;
}

export function InquiryModal({
  lang,
  initialSubject = '',
  onClose,
}: InquiryModalProps) {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(initialSubject || 'preschool');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<StoredInquiry | null>(null);

  const labels = {
    title: {
      ar: 'استفسر عن التسجيل في مدرسة الوجود',
      fr: "Demande d'information — El Woudjoud School",
    },
    subtitle: {
      ar: 'اترك بياناتك وسيتواصل معك فريق الإدارة لتقديم كافة التفاصيل.',
      fr: 'Laissez vos coordonnées, notre équipe administrative vous contactera rapidement.',
    },
    parentName: { ar: 'اسم الولي الكامل *', fr: 'Nom complet du parent *' },
    parentNamePlaceholder: {
      ar: 'مثال: محمد أمين بن علي',
      fr: 'Ex : Mohamed Amine Benali',
    },
    phone: { ar: 'رقم الهاتف *', fr: 'Numéro de téléphone *' },
    phonePlaceholder: { ar: '05XX XX XX XX', fr: '05XX XX XX XX' },
    email: {
      ar: 'البريد الإلكتروني (اختياري)',
      fr: 'Adresse e-mail (optionnel)',
    },
    program: { ar: 'موضوع الاستفسار', fr: 'Objet de la demande' },
    message: { ar: 'رسالتكم أو استفساركم', fr: 'Votre message ou question' },
    messagePlaceholder: {
      ar: 'أذكر عمر الطفل أو أي أسئلة حول البرامج والمواعيد...',
      fr: "Indiquez l'âge de l'enfant ou vos questions sur les programmes...",
    },
    submit: { ar: 'إرسال الاستفسار', fr: 'Envoyer la demande' },
    cancel: { ar: 'إغلاق', fr: 'Fermer' },
    directCall: {
      ar: 'أو اتصل بنا مباشرة على:',
      fr: 'Ou appelez-nous directement au :',
    },
    errName: {
      ar: 'يرجى إدخال الاسم الكامل للولي.',
      fr: 'Veuillez renseigner le nom complet du parent.',
    },
    errPhone: {
      ar: 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
      fr: 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
    },
    errEmail: {
      ar: 'يرجى التحقق من صيغة البريد الإلكتروني.',
      fr: "Veuillez vérifier le format de l'adresse e-mail.",
    },
    successTitle: {
      ar: 'تم استلام استفساركم بنجاح',
      fr: 'Votre demande a bien été enregistrée',
    },
    successBody: {
      ar: 'شكرًا لتواصلكم مع مدرسة الوجود. سيتواصل معكم طاقم الإدارة على الرقم المسجل في أقرب وقت.',
      fr: "Merci de votre intérêt pour El Woudjoud School. Notre direction vous contactera très prochainement au numéro indiqué.",
    },
    refLabel: { ar: 'رقم المرجع:', fr: 'Référence :' },
    done: { ar: 'العودة إلى الموقع', fr: 'Retour au site' },
  };

  const programOptions = [
    {
      value: 'preschool',
      label: { ar: 'التعليم التحضيري', fr: 'Préscolaire' },
    },
    {
      value: 'school-activities',
      label: { ar: 'الأنشطة المدرسية', fr: 'Activités scolaires' },
    },
    {
      value: 'interactive-learning',
      label: { ar: 'التعلم التفاعلي', fr: 'Apprentissage interactif' },
    },
    {
      value: 'general',
      label: { ar: 'استفسار عام / زيارة المدرسة', fr: 'Renseignement général / Visite' },
    },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (parentName.trim().length < 2) {
      setError(labels.errName[lang]);
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      setError(labels.errPhone[lang]);
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(labels.errEmail[lang]);
      return;
    }

    const ref = `EW-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: StoredInquiry = {
      reference: ref,
      parentName: parentName.trim(),
      phone: phone.trim(),
      program,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem('elwoudjoud_inquiries');
      const existing: StoredInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        'elwoudjoud_inquiries',
        JSON.stringify([record, ...existing].slice(0, 10))
      );
    } catch {
      // ignore storage quota errors
    }

    setConfirmation(record);
  };

  return (
    <ModalBackdrop onClose={onClose} ariaLabel={labels.title[lang]}>
      {/* Modal Header */}
      <div className="bg-brand-burgundy text-on-brand-burgundy px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md border-b-4 border-brand-gold">
        <div className="flex flex-col">
          <h2 className="font-headline text-title-lg text-on-brand-burgundy">
            {labels.title[lang]}
          </h2>
          <p className="font-body text-body-sm text-on-brand-burgundy/90">
            {labels.subtitle[lang]}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.cancel[lang]}
          className="inline-flex items-center justify-center w-10 h-10 rounded-md text-on-brand-burgundy hover:bg-brand-red shrink-0 cursor-pointer transition-colors duration-150"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      {/* Modal Content */}
      <div className="p-gutter-lg">
        {confirmation ? (
          <div className="flex flex-col items-center text-center gap-gutter-md py-4">
            <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                check_circle
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              {labels.successTitle[lang]}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              {labels.successBody[lang]}
            </p>
            <div className="bg-surface-container-low border border-outline-variant rounded-md px-gutter-lg py-gutter-sm flex items-center gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant">
                {labels.refLabel[lang]}
              </span>
              <span className="font-headline text-title-md text-primary tabular-nums" dir="ltr">
                {confirmation.reference}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-gutter-xl py-3 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              {labels.done[lang]}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            {error && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container px-gutter-md py-gutter-sm rounded-md font-label text-label-md flex items-center gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="inquiry-parent-name"
                className="font-label text-label-md text-on-surface"
              >
                {labels.parentName[lang]}
              </label>
              <input
                id="inquiry-parent-name"
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder={labels.parentNamePlaceholder[lang]}
                className="w-full px-gutter-md py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none text-body-md text-on-surface"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-phone"
                  className="font-label text-label-md text-on-surface"
                >
                  {labels.phone[lang]}
                </label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={labels.phonePlaceholder[lang]}
                  className="w-full px-gutter-md py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none text-body-md text-on-surface tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-email"
                  className="font-label text-label-md text-on-surface"
                >
                  {labels.email[lang]}
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none text-body-md text-on-surface"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="inquiry-program"
                className="font-label text-label-md text-on-surface"
              >
                {labels.program[lang]}
              </label>
              <select
                id="inquiry-program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full px-gutter-md py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none text-body-md text-on-surface"
              >
                {programOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="inquiry-message"
                className="font-label text-label-md text-on-surface"
              >
                {labels.message[lang]}
              </label>
              <textarea
                id="inquiry-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={labels.messagePlaceholder[lang]}
                className="w-full px-gutter-md py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant focus:border-primary focus:outline-none text-body-md text-on-surface resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline-variant">
              <div className="flex items-center gap-gutter-xs text-body-sm text-on-surface-variant">
                <span>{labels.directCall[lang]}</span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  dir="ltr"
                  className="font-label text-primary hover:underline tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-2.5 rounded-md border border-outline-variant text-on-surface hover:bg-surface-container font-label text-label-md cursor-pointer transition-colors duration-150"
                >
                  {labels.cancel[lang]}
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy font-label text-label-lg shadow-sm cursor-pointer transition-colors duration-150"
                >
                  {labels.submit[lang]}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </ModalBackdrop>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Program Detail Modal                                                    */
/* -------------------------------------------------------------------------- */

interface ProgramModalProps {
  lang: Language;
  program: ProgramItem;
  onClose: () => void;
  onInquire: (programId: string) => void;
}

export function ProgramModal({
  lang,
  program,
  onClose,
  onInquire,
}: ProgramModalProps) {
  return (
    <ModalBackdrop onClose={onClose} ariaLabel={program.title[lang]}>
      <div className="relative">
        <SchoolImage
          src={program.image}
          alt={program.alt[lang]}
          className="w-full h-56 object-cover border-b border-outline-variant"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'ar' ? 'إغلاق' : 'Fermer'}
          className="absolute top-3 end-3 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface hover:bg-surface-container-lowest shadow-sm flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-md">
        <span className="inline-flex self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
          {program.ageGroup[lang]}
        </span>
        <h2 className="font-headline text-headline-sm text-on-surface">
          {program.title[lang]}
        </h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {program.description[lang]}
        </p>

        <ul className="flex flex-col gap-gutter-sm bg-surface-container-low border border-outline-variant rounded-md p-gutter-md">
          {program.highlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface"
            >
              <span
                className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>{item[lang]}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2.5 rounded-md border border-outline-variant text-on-surface hover:bg-surface-container font-label text-label-md cursor-pointer transition-colors duration-150"
          >
            {lang === 'ar' ? 'إغلاق' : 'Fermer'}
          </button>
          <button
            type="button"
            onClick={() => onInquire(program.id)}
            className="px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy font-label text-label-lg cursor-pointer transition-colors duration-150"
          >
            {lang === 'ar' ? 'استفسر عن هذا البرنامج' : 'Demander des infos'}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Activity / Photo Lightbox Modal                                         */
/* -------------------------------------------------------------------------- */

interface PhotoLightboxModalProps {
  lang: Language;
  item:
    | { kind: 'activity'; data: ActivityItem }
    | { kind: 'gallery'; data: GalleryPhoto };
  onClose: () => void;
  onInquire: () => void;
}

export function PhotoLightboxModal({
  lang,
  item,
  onClose,
  onInquire,
}: PhotoLightboxModalProps) {
  const image = item.data.image;
  const alt = item.data.alt[lang];
  const title = item.data.title[lang];
  const body =
    item.kind === 'activity'
      ? item.data.details[lang]
      : item.data.caption[lang];

  return (
    <ModalBackdrop onClose={onClose} ariaLabel={title}>
      <div className="relative bg-brand-charcoal">
        <SchoolImage
          src={image}
          alt={alt}
          className="w-full max-h-[360px] object-cover"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'ar' ? 'إغلاق' : 'Fermer'}
          className="absolute top-3 end-3 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface hover:bg-surface-container-lowest shadow-sm flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-on-surface">
          {title}
        </h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {body}
        </p>
        <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2 border-t border-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2.5 rounded-md border border-outline-variant text-on-surface hover:bg-surface-container font-label text-label-md cursor-pointer transition-colors duration-150"
          >
            {lang === 'ar' ? 'إغلاق' : 'Fermer'}
          </button>
          <button
            type="button"
            onClick={onInquire}
            className="px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy font-label text-label-lg cursor-pointer transition-colors duration-150"
          >
            {lang === 'ar' ? 'استفسر عن التسجيل' : 'Demander des infos'}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. News Reader Modal                                                       */
/* -------------------------------------------------------------------------- */

interface NewsModalProps {
  lang: Language;
  news: NewsItem;
  onClose: () => void;
  onInquire: () => void;
}

export function NewsModal({ lang, news, onClose, onInquire }: NewsModalProps) {
  return (
    <ModalBackdrop onClose={onClose} ariaLabel={news.title[lang]}>
      <div className="px-gutter-lg pt-gutter-lg pb-gutter-md border-b border-outline-variant flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
            {news.badge[lang]}
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface">
            {news.title[lang]}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'ar' ? 'إغلاق' : 'Fermer'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-md text-on-surface hover:bg-surface-container shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant text-pretty leading-relaxed">
          {news.fullText[lang]}
        </p>
        <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex items-center justify-between flex-wrap gap-gutter-sm">
          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              public
            </span>
            <span>
              {lang === 'ar'
                ? 'تابع التحديثات على فيسبوك'
                : 'Suivre les actualités sur Facebook'}
            </span>
          </a>
          <button
            type="button"
            onClick={onInquire}
            className="px-gutter-md py-2 rounded-md bg-primary text-on-primary hover:bg-brand-burgundy font-label text-label-md cursor-pointer transition-colors duration-150"
          >
            {lang === 'ar' ? 'تواصل مع الإدارة' : 'Contacter la direction'}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
