export type Language = 'ar' | 'fr';
export type PageId = 'home' | 'about';
export type ActivityCategory = 'all' | 'learning' | 'nature' | 'events';

export interface BilingualText {
  ar: string;
  fr: string;
}

export interface ProgramItem {
  id: string;
  image: string;
  alt: BilingualText;
  title: BilingualText;
  description: BilingualText;
  highlights: BilingualText[];
  ageGroup: BilingualText;
}

export interface EnvironmentPillar {
  id: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
}

export interface ActivityItem {
  id: string;
  category: Exclude<ActivityCategory, 'all'>;
  image: string;
  alt: BilingualText;
  title: BilingualText;
  description: BilingualText;
  details: BilingualText;
}

export interface NewsItem {
  id: string;
  badge: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  fullText: BilingualText;
  targetSection: 'cta-inquiry' | 'activities';
}

export interface IdentityPillar {
  id: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: BilingualText;
  title: BilingualText;
  caption: BilingualText;
}

export const IMAGES = {
  logo: '/assets/aistudio/download_ab800649.jpeg',
  heroEnvironment: '/src/assets/images/hero_school_environment_1797010560651.jpg',
  schoolBuilding: '/src/assets/images/about_school_building_1797010561356.jpg',
  programPreschool: '/src/assets/images/program_preschool_1797010562036.jpg',
  programSchoolActivities:
    '/src/assets/images/program_school_activities_1797010562714.jpg',
  programInteractiveLearning:
    '/src/assets/images/program_interactive_learning_1797010563260.jpg',
  activityLetters: '/src/assets/images/program_preschool_1797010562036.jpg',
  activityNature: '/src/assets/images/activity_nature_1797010564270.jpg',
  activityCelebrations:
    '/src/assets/images/about_school_building_1797010561356.jpg',
} as const;

export const CONTACT_INFO = {
  address: 'Rue Mohamed GACEM N°05, Sur la route principale de Brakni, Blida, Algeria',
  phoneDisplay: '0557 86 19 05',
  phoneHref: 'tel:0557861905',
  email: 'ecoleelwoudjoud@gmail.com',
  emailHref: 'mailto:ecoleelwoudjoud@gmail.com',
  facebookUrl: 'https://www.facebook.com/ELWOUDJOUDSCHOOL/?locale=ar_AR',
} as const;

export const PAGE_TITLES: Record<PageId, BilingualText> = {
  home: {
    ar: 'مدرسة الوجود — El Woudjoud School | البليدة',
    fr: 'El Woudjoud School — Blida | Accueil',
  },
  about: {
    ar: 'من نحن | مدرسة الوجود — El Woudjoud School',
    fr: 'À propos | El Woudjoud School — Blida',
  },
};

export const BRAND = {
  name: {
    ar: 'مدرسة الوجود',
    fr: 'El Woudjoud School',
  },
  location: {
    ar: 'البليدة، الجزائر',
    fr: 'Blida, Algérie',
  },
  logoAlt: {
    ar: 'شعار مدرسة الوجود — El Woudjoud School',
    fr: 'Logo officiel El Woudjoud School — Blida',
  },
  slogan: {
    ar: 'مدرسة الوجود — معًا نصنع مستقبلًا أفضل لأبنائنا.',
    fr: 'El Woudjoud School — Ensemble, construisons le meilleur avenir pour nos enfants.',
  },
} as const;

export const NAV_LABELS = {
  home: { ar: 'الرئيسية', fr: 'Accueil' },
  about: { ar: 'من نحن', fr: 'À propos' },
  programs: { ar: 'برامجنا التعليمية', fr: 'Programmes' },
  activities: { ar: 'الأنشطة', fr: 'Activités' },
  news: { ar: 'الأخبار والإعلانات', fr: 'Actualités' },
  gallery: { ar: 'معرض الصور', fr: 'Galerie' },
  enrollment: { ar: 'التسجيل', fr: 'Inscription' },
  contact: { ar: 'اتصل بنا', fr: 'Contact' },
  cta: { ar: 'استفسر عن التسجيل', fr: 'Demander des infos' },
  openMenu: { ar: 'فتح القائمة', fr: 'Ouvrir le menu' },
  closeMenu: { ar: 'إغلاق القائمة', fr: 'Fermer le menu' },
  mainNavAria: { ar: 'القائمة الرئيسية', fr: 'Navigation principale' },
  mobileNavAria: { ar: 'القائمة للجوال', fr: 'Menu mobile' },
  languageGroupAria: { ar: 'اختيار اللغة', fr: 'Choix de la langue' },
} as const;

export const HOME_COPY = {
  heroBadge: {
    ar: 'معًا نصنع مستقبلًا أفضل لأبنائنا',
    fr: 'Ensemble, construisons le meilleur avenir',
  },
  heroTitle: {
    ar: 'مدرسة الوجود… معًا نصنع مستقبلًا أفضل لأبنائنا',
    fr: 'El Woudjoud School — Ensemble, construisons le meilleur avenir pour nos enfants.',
  },
  heroSubtitle: {
    ar: 'مساحة للتعلم والاكتشاف والإبداع، نرافق فيها أبناءنا في خطواتهم التعليمية ونشجعهم على تنمية قدراتهم ومهاراتهم.',
    fr: "Un environnement d'apprentissage, de découverte et de créativité, où nous accompagnons les enfants dans leur parcours éducatif.",
  },
  heroPrimaryCta: {
    ar: 'اكتشف مدرستنا',
    fr: 'Découvrir notre école',
  },
  heroSecondaryCta: {
    ar: 'تواصل معنا',
    fr: 'Nous contacter',
  },
  heroPhotoAlt: {
    ar: 'البيئة التعليمية والمكتبة في مدرسة الوجود — البليدة',
    fr: "Environnement éducatif et bibliothèque d'El Woudjoud School — Blida",
  },
  aboutBadge: {
    ar: 'عن المدرسة',
    fr: "À propos de l'école",
  },
  aboutTitle: {
    ar: 'مرحبًا بكم في مدرسة الوجود',
    fr: 'Bienvenue à El Woudjoud School',
  },
  aboutBody: {
    ar: 'مدرسة الوجود مؤسسة تعليمية تهتم بمرافقة الأطفال في رحلتهم التعليمية، من خلال أنشطة تعليمية وتربوية تشجع على التعلم والاكتشاف وتنمية المهارات.',
    fr: "El Woudjoud School est un établissement éducatif dédié à l'accompagnement des enfants dans leur parcours scolaire, à travers des activités pédagogiques qui favorisent la découverte et l'épanouissement.",
  },
  aboutNote: {
    ar: 'نص مقترح قابل للتعديل والمراجعة من طرف إدارة المدرسة.',
    fr: "Texte proposé soumis à l'approbation de la direction de l'école.",
  },
  aboutReadMore: {
    ar: 'اكتشف المزيد',
    fr: 'En savoir plus',
  },
  aboutBuildingAlt: {
    ar: 'مبنى ومدخل مدرسة الوجود — البليدة',
    fr: "Bâtiment et entrée d'El Woudjoud School — Blida",
  },
  programsKicker: {
    ar: 'المسارات التربوية',
    fr: 'Parcours pédagogiques',
  },
  programsTitle: {
    ar: 'رحلة التعلم تبدأ هنا',
    fr: "Le parcours d'apprentissage commence ici",
  },
  environmentKicker: {
    ar: 'بيئتنا التعليمية',
    fr: 'Notre environnement éducatif',
  },
  environmentTitle: {
    ar: 'نتعلم، نبدع، ونكبر معًا',
    fr: 'Apprendre, créer et grandir ensemble',
  },
  activitiesKicker: {
    ar: 'الحياة المدرسية',
    fr: 'Vie scolaire',
  },
  activitiesTitle: {
    ar: 'الحياة المدرسية في الوجود',
    fr: 'La vie scolaire à El Woudjoud',
  },
  activitiesFilterAria: {
    ar: 'تصفية الأنشطة',
    fr: 'Filtrer les activités',
  },
  newsKicker: {
    ar: 'المستجدات',
    fr: 'Actualités',
  },
  newsTitle: {
    ar: 'آخر أخبار مدرسة الوجود',
    fr: "Dernières actualités d'El Woudjoud",
  },
  readMore: {
    ar: 'اقرأ المزيد',
    fr: 'Lire la suite',
  },
  ctaTitle: {
    ar: 'هل ترغب في معرفة المزيد عن مدرسة الوجود؟',
    fr: 'Vous souhaitez en savoir plus sur El Woudjoud School ?',
  },
  ctaBody: {
    ar: 'يسعدنا استقبال استفساراتكم وتقديم المعلومات اللازمة حول المدرسة وأنشطتها التعليمية.',
    fr: "Nous sommes à votre écoute pour répondre à vos questions concernant l'école et ses activités éducatives.",
  },
  ctaPrimary: {
    ar: 'أرسل استفسارك',
    fr: 'Envoyer une demande',
  },
  ctaSecondary: {
    ar: 'اتصل بنا',
    fr: 'Nous contacter',
  },
} as const;

export const ABOUT_COPY = {
  heroBadge: {
    ar: 'من نحن — مدرسة الوجود',
    fr: 'À propos — El Woudjoud School',
  },
  heroTitle: {
    ar: 'معًا نصنع مستقبلًا أفضل لأبنائنا',
    fr: 'Ensemble, construisons le meilleur avenir pour nos enfants',
  },
  heroBody: {
    ar: 'تعرّف على مدرسة الوجود بالبليدة، هويتها التربوية، ورسالتها في مرافقة الأطفال ضمن بيئة تعليمية دافئة ومنفتحة على الأولياء.',
    fr: 'Découvrez El Woudjoud School à Blida, son identité éducative et son engagement auprès des enfants et de leurs familles.',
  },
  heroPrimaryCta: {
    ar: 'رسالتنا ورؤيتنا',
    fr: 'Mission et Vision',
  },
  heroSecondaryCta: {
    ar: 'تواصل معنا',
    fr: 'Nous contacter',
  },
  emblemTitle: {
    ar: 'مدرسة الوجود — البليدة',
    fr: 'El Woudjoud School — Blida',
  },
  emblemSubtitle: {
    ar: 'الشعار الرسمي المعتمد للمؤسسة',
    fr: "Emblème officiel original de l'établissement",
  },
  introBadge: {
    ar: 'التعريف بالمؤسسة',
    fr: 'Présentation',
  },
  introTitle: {
    ar: 'مرحبًا بكم في مدرسة الوجود',
    fr: 'Bienvenue à El Woudjoud School',
  },
  introBody: {
    ar: 'مدرسة الوجود مؤسسة تعليمية تهتم بمرافقة الأطفال في رحلتهم التعليمية، من خلال أنشطة تعليمية وتربوية تشجع على التعلم والاكتشاف وتنمية المهارات.',
    fr: "El Woudjoud School est un établissement éducatif dédié à l'accompagnement des enfants dans leur parcours scolaire, à travers des activités pédagogiques qui favorisent la découverte et l'épanouissement.",
  },
  introAdminNote: {
    ar: 'ملاحظة: هذا النص التعريفي مقترح وقابل للتعديل والمراجعة من طرف إدارة المدرسة قبل النشر النهائي.',
    fr: "Note : Ce texte de présentation est proposé pour relecture et validation par la direction de l'école.",
  },
  missionKicker: {
    ar: 'الرسالة والرؤية',
    fr: 'Mission et Vision',
  },
  missionSectionTitle: {
    ar: 'توجهنا التربوي نحو مستقبل أبنائنا',
    fr: 'Notre engagement éducatif',
  },
  missionTitle: {
    ar: 'رسالتنا',
    fr: 'Notre mission',
  },
  missionBody: {
    ar: 'مرافقة الأطفال في مسيرتهم التعليمية، وتشجيعهم على التعلم والاكتشاف وتنمية قدراتهم.',
    fr: "Accompagner les enfants dans leur parcours scolaire tout en encourageant l'apprentissage, la découverte et le développement de leurs capacités.",
  },
  visionTitle: {
    ar: 'رؤيتنا',
    fr: 'Notre vision',
  },
  visionBody: {
    ar: 'المساهمة في بناء مستقبل أفضل للأبناء من خلال بيئة تعليمية تشجع على المعرفة والإبداع.',
    fr: 'Contribuer à bâtir un meilleur avenir pour nos enfants grâce à un environnement éducatif propice au savoir et à la créativité.',
  },
  approvalNote: {
    ar: 'نص مقترح خاضع لموافقة الإدارة',
    fr: 'Texte proposé soumis à approbation',
  },
  identityKicker: {
    ar: 'هويتنا التربوية',
    fr: 'Identité éducative',
  },
  identityTitle: {
    ar: 'ركائز العمل التربوي في مدرسة الوجود',
    fr: 'Les piliers de notre approche éducative',
  },
  galleryKicker: {
    ar: 'صور حقيقية من المدرسة',
    fr: 'Photos authentiques',
  },
  galleryTitle: {
    ar: 'فضاءات وأنشطة مدرسة الوجود',
    fr: "Espaces et activités d'El Woudjoud School",
  },
  galleryDescription: {
    ar: 'نلتزم بعرض الصور الحقيقية فقط للمدرسة وأنشطتها المعتمدة، وتبقى هذه المساحات مخصصة لإدراج الصور الرسمية فور رفعها.',
    fr: "Nous présentons exclusivement les photographies officielles de l'école et de ses activités réelles.",
  },
  ctaTitle: {
    ar: 'هل لديكم استفسار حول مدرسة الوجود؟',
    fr: 'Une question sur El Woudjoud School ?',
  },
  ctaBody: {
    ar: 'يسعد فريق الإدارة استقبال استفسارات الأولياء وتقديم كافة التوضيحات حول المدرسة وأنشطتها.',
    fr: "Notre équipe administrative est à votre disposition pour répondre à toutes vos demandes d'information.",
  },
  ctaPrimary: {
    ar: 'تواصل معنا',
    fr: 'Nous contacter',
  },
} as const;

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'preschool',
    image: IMAGES.programPreschool,
    alt: {
      ar: 'أنشطة التعليم التحضيري في مدرسة الوجود',
      fr: "Activités du préscolaire à El Woudjoud School",
    },
    title: {
      ar: 'التعليم التحضيري',
      fr: 'Préscolaire',
    },
    description: {
      ar: 'أنشطة تربوية وتعليمية تساعد الأطفال على التعلم والاكتشاف من خلال تجارب مناسبة لمرحلتهم.',
      fr: 'Des activités éducatives et ludiques qui aident les enfants à apprendre et découvrir à travers des expériences adaptées à leur âge.',
    },
    ageGroup: {
      ar: 'المرحلة التحضيرية قبل التمدرس',
      fr: 'Cycle préparatoire préscolaire',
    },
    highlights: [
      {
        ar: 'تنمية المهارات اللغوية والتواصل الشفهي الأولي في بيئة محفزة.',
        fr: "Développement du langage et de l'expression orale dans un cadre bienveillant.",
      },
      {
        ar: 'أنشطة حركية وفنية متوازنة لتعزيز الاستقلالية والثقة بالنفس.',
        fr: "Ateliers psychomoteurs et artistiques pour renforcer l'autonomie et la confiance.",
      },
      {
        ar: 'تمهيد تدريجي للحروف والأرقام عبر أساليب بصرية وتفاعلية مبسطة.',
        fr: "Initiation douce aux lettres et aux chiffres par des approches visuelles ludiques.",
      },
    ],
  },
  {
    id: 'school-activities',
    image: IMAGES.programSchoolActivities,
    alt: {
      ar: 'الأنشطة المدرسية والأقسام التعليمية',
      fr: 'Activités scolaires et salles de classe',
    },
    title: {
      ar: 'الأنشطة المدرسية',
      fr: 'Activités scolaires',
    },
    description: {
      ar: 'أنشطة تعليمية متنوعة تشجع التلاميذ على المشاركة والتفاعل وتنمية مهاراتهم.',
      fr: "Des activités pédagogiques variées qui encouragent la participation, l'interaction et le développement des compétences des élèves.",
    },
    ageGroup: {
      ar: 'الأقسام التربوية والمرافقة المدرسية',
      fr: 'Classes éducatives et accompagnement scolaire',
    },
    highlights: [
      {
        ar: 'متابعة تربوية منتظمة داخل الأقسام لتعزيز الفهم والاستيعاب.',
        fr: 'Suivi pédagogique régulier en classe pour consolider la compréhension.',
      },
      {
        ar: 'مشاريع جماعية وتطبيقات صفية تشجع روح التعاون والانضباط الإيجابي.',
        fr: "Projets collectifs et exercices favorisant l'esprit d'équipe et la participation.",
      },
      {
        ar: 'تواصل شفاف مع الأولياء لمتابعة تطور التلميذ طوال السنة الدراسية.',
        fr: "Communication claire avec les parents tout au long de l'année scolaire.",
      },
    ],
  },
  {
    id: 'interactive-learning',
    image: IMAGES.programInteractiveLearning,
    alt: {
      ar: 'التعلم التفاعلي والألعاب التربوية',
      fr: 'Apprentissage interactif et jeux éducatifs',
    },
    title: {
      ar: 'التعلم التفاعلي',
      fr: 'Apprentissage interactif',
    },
    description: {
      ar: 'تجارب تعليمية وألعاب تربوية تجعل التعلم أكثر تفاعلًا ومتعة.',
      fr: "Des expériences pédagogiques et des jeux éducatifs qui rendent l'apprentissage plus interactif et stimulant.",
    },
    ageGroup: {
      ar: 'ورشات الاكتشاف والتعلم باللعب',
      fr: 'Ateliers de découverte et apprentissage ludique',
    },
    highlights: [
      {
        ar: 'ألعاب تربوية هادفة تنمّي التركيز والذاكرة والتفكير المنطقي.',
        fr: 'Jeux éducatifs structurés stimulant la concentration, la mémoire et la logique.',
      },
      {
        ar: 'تجارب حسية وورشات يدوية تعزز الإبداع والعمل المشترك.',
        fr: 'Expériences sensorielles et ateliers manuels cultivant la créativité.',
      },
      {
        ar: 'تشجيع المبادرة الفردية وطرح الأسئلة في جو تربوي دافئ.',
        fr: "Encouragement de la curiosité et de l'initiative dans un climat chaleureux.",
      },
    ],
  },
];

export const ENVIRONMENT_PILLARS: EnvironmentPillar[] = [
  {
    id: 'discovery',
    icon: 'explore',
    title: {
      ar: 'التعلم والاكتشاف',
      fr: 'Apprentissage et découverte',
    },
    description: {
      ar: 'فضاءات تعليمية تشجع الفضول المعرفي وتمنح الطفل ثقة في طرح الأسئلة والاستكشاف.',
      fr: 'Des espaces pédagogiques qui encouragent la curiosité et donnent confiance aux enfants.',
    },
  },
  {
    id: 'interactive',
    icon: 'groups',
    title: {
      ar: 'الأنشطة التفاعلية',
      fr: 'Activités interactives',
    },
    description: {
      ar: 'ورشات جماعية وألعاب تربوية تعزز روح التعاون والمشاركة الإيجابية داخل القسم.',
      fr: "Des ateliers collectifs et jeux éducatifs favorisant l'esprit d'équipe et l'échange.",
    },
  },
  {
    id: 'skills',
    icon: 'psychology',
    title: {
      ar: 'تنمية المهارات',
      fr: 'Développement des compétences',
    },
    description: {
      ar: 'مرافقة متدرجة لقدرات كل تلميذ في القراءة والتعبير والعمل اليدوي والوعي البيئي.',
      fr: 'Un accompagnement attentif des capacités de chaque élève en expression et créativité.',
    },
  },
];

export const ACTIVITY_FILTERS: { id: ActivityCategory; label: BilingualText }[] = [
  { id: 'all', label: { ar: 'الكل', fr: 'Tout' } },
  { id: 'learning', label: { ar: 'تعليمية', fr: 'Éducatives' } },
  { id: 'nature', label: { ar: 'البيئة', fr: 'Nature' } },
  { id: 'events', label: { ar: 'مناسبات واحتفالات', fr: 'Événements' } },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'educational-activities',
    category: 'learning',
    image: IMAGES.programSchoolActivities,
    alt: {
      ar: 'الأنشطة التعليمية في مدرسة الوجود',
      fr: "Activités éducatives à El Woudjoud School",
    },
    title: {
      ar: 'الأنشطة التعليمية',
      fr: 'Activités éducatives',
    },
    description: {
      ar: 'تطبيقات صفية تدعم الفهم والمشاركة الفعالة.',
      fr: 'Exercices en classe favorisant la compréhension.',
    },
    details: {
      ar: 'تُنظَّم التطبيقات الصفية في مدرسة الوجود بأسلوب تشاركي يمنح كل طفل فرصة التعبير والفهم المتدرج مع مرافقة مستمرة من الطاقم التربوي.',
      fr: "Les séances en classe à El Woudjoud School privilégient la participation active et l'accompagnement attentif de chaque enfant par l'équipe pédagogique.",
    },
  },
  {
    id: 'educational-games',
    category: 'learning',
    image: IMAGES.programInteractiveLearning,
    alt: {
      ar: 'الألعاب التربوية التفاعلية',
      fr: 'Jeux éducatifs interactifs',
    },
    title: {
      ar: 'الألعاب التربوية',
      fr: 'Jeux éducatifs',
    },
    description: {
      ar: 'التعلم باللعب لتنمية التركيز والمهارات الحركية.',
      fr: 'Apprendre par le jeu pour développer la concentration.',
    },
    details: {
      ar: 'تساعد الألعاب التربوية الموجَّهة على تطوير المهارات الحركية الدقيقة والانتباه وروح الفريق، مما يجعل الحصص الدراسية ممتعة ومثمرة.',
      fr: "Les jeux pédagogiques encadrés renforcent la motricité fine, l'attention et l'entraide, tout en rendant les apprentissages vivants et motivants.",
    },
  },
  {
    id: 'letters-learning',
    category: 'learning',
    image: IMAGES.activityLetters,
    alt: {
      ar: 'تعليم الحروف والقراءة الأولى',
      fr: "Apprentissage des lettres et première lecture",
    },
    title: {
      ar: 'تعليم الحروف',
      fr: 'Apprentissage des lettres',
    },
    description: {
      ar: 'أساليب مبسطة لإتقان الحروف والقراءة الأولى.',
      fr: 'Approches adaptées pour découvrir les lettres et la lecture.',
    },
    details: {
      ar: 'نعتمد وسائل تعليمية مرئية وبطاقات تفاعلية لتقريب الحروف والأصوات من الأطفال وبناء علاقة محببة مع القراءة منذ المراحل الأولى.',
      fr: "Grâce à des supports visuels et des ateliers progressifs, les enfants découvrent les lettres, les sons et le plaisir de la lecture dès le plus jeune âge.",
    },
  },
  {
    id: 'nature-environment',
    category: 'nature',
    image: IMAGES.activityNature,
    alt: {
      ar: 'أنشطة الطبيعة والبيئة في المدرسة',
      fr: "Activités nature et environnement à l'école",
    },
    title: {
      ar: 'الطبيعة والبيئة',
      fr: 'Nature et environnement',
    },
    description: {
      ar: 'توعية الأطفال بأهمية الأشجار والحفاظ على البيئة.',
      fr: 'Sensibilisation à la protection des arbres et de la nature.',
    },
    details: {
      ar: 'تُشرك المدرسة التلاميذ في مبادرات تربوية للتعرف على النباتات وأهمية الأشجار والعناية بالبيئة المدرسية المحيطة بهم.',
      fr: "L'école implique les élèves dans des ateliers de sensibilisation écologique pour découvrir la nature, les arbres et les gestes responsables au quotidien.",
    },
  },
  {
    id: 'national-events',
    category: 'events',
    image: IMAGES.heroEnvironment,
    alt: {
      ar: 'المناسبات الوطنية في مدرسة الوجود',
      fr: "Événements nationaux à El Woudjoud School",
    },
    title: {
      ar: 'المناسبات الوطنية',
      fr: 'Événements nationaux',
    },
    description: {
      ar: 'تخليد المحطات الوطنية بروح تربوية ومسؤولية.',
      fr: 'Célébration des journées nationales avec les élèves.',
    },
    details: {
      ar: 'تحرص مدرسة الوجود على إحياء المناسبات الوطنية عبر أنشطة ثقافية وتربوية تغرس في نفوس التلاميذ قيم الانتماء والاحترام.',
      fr: "El Woudjoud School commémore les journées nationales à travers des activités culturelles et éducatives porteuses de valeurs citoyennes.",
    },
  },
  {
    id: 'school-celebrations',
    category: 'events',
    image: IMAGES.activityCelebrations,
    alt: {
      ar: 'الاحتفالات المدرسية في مدرسة الوجود',
      fr: "Célébrations scolaires à El Woudjoud School",
    },
    title: {
      ar: 'الاحتفالات المدرسية',
      fr: 'Célébrations scolaires',
    },
    description: {
      ar: 'لحظات فرح ومشاركة تجمع التلاميذ والأسرة التربوية.',
      fr: "Moments de joie réunissant les élèves et l'équipe éducative.",
    },
    details: {
      ar: 'تشكل الاحتفالات الموسمية وحفلات التكريم محطات مميزة لتثمين مجهودات التلاميذ ومشاركة الفرح مع الأولياء والأسرة التربوية.',
      fr: "Les fêtes scolaires et cérémonies saisonnières valorisent les progrès des enfants et créent de beaux souvenirs partagés avec la communauté éducative.",
    },
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'admin-announcements',
    badge: {
      ar: 'إعلانات الإدارة',
      fr: 'Annonces',
    },
    title: {
      ar: 'إعلانات الإدارة للأولياء',
      fr: 'Annonces de la direction',
    },
    summary: {
      ar: 'مساحة مخصصة لنشر البلاغات الرسمية والمواعيد المعتمدة بعد تأكيدها من إدارة المدرسة.',
      fr: 'Espace dédié aux communiqués officiels et informations confirmées par la direction.',
    },
    fullText: {
      ar: 'تُنشر في هذا الركن البلاغات الرسمية الصادرة عن إدارة مدرسة الوجود بالبليدة، بما في ذلك مواعيد الدخول المدرسي، لقاءات الأولياء، والتوجيهات التنظيمية المعتمدة. للاستفسار المباشر يمكنكم التواصل مع الإدارة عبر الهاتف أو استمارة الاستفسار.',
      fr: "Cette rubrique regroupe les communiqués officiels validés par la direction d'El Woudjoud School à Blida : calendrier scolaire, rencontres avec les parents et informations pratiques. Pour toute demande précise, notre secrétariat reste joignable par téléphone ou via le formulaire de contact.",
    },
    targetSection: 'cta-inquiry',
  },
  {
    id: 'educational-activities-follow-up',
    badge: {
      ar: 'الأنشطة والفعاليات',
      fr: 'Activités',
    },
    title: {
      ar: 'متابعة الأنشطة التربوية',
      fr: 'Suivi des activités éducatives',
    },
    summary: {
      ar: 'ملخصات وتقارير مصورة للأنشطة المدرسية والألعاب التربوية المنظمة مع التلاميذ.',
      fr: 'Comptes rendus et photos des ateliers éducatifs et jeux organisés avec les élèves.',
    },
    fullText: {
      ar: 'نشارك مع الأولياء لمحات منتظمة من الحياة اليومية داخل مدرسة الوجود، تشمل الورشات التفاعلية، أنشطة تعليم الحروف، والألعاب التربوية التي تساعد الأطفال على اكتساب المهارات بثقة ومتعة.',
      fr: "Nous partageons régulièrement des aperçus des ateliers pédagogiques, des jeux éducatifs et des séances de lecture organisés avec nos élèves afin de permettre aux familles de suivre la dynamique de l'école.",
    },
    targetSection: 'activities',
  },
  {
    id: 'seasonal-events',
    badge: {
      ar: 'أخبار المدرسة',
      fr: "Vie de l'école",
    },
    title: {
      ar: 'المناسبات والفعاليات الموسمية',
      fr: 'Événements et célébrations',
    },
    summary: {
      ar: 'توثيق للمشاركات الوطنية والاحتفالات المدرسية المعتمدة على الصفحة الرسمية للمدرسة.',
      fr: "Documentation des célébrations scolaires et journées nationales publiées par l'école.",
    },
    fullText: {
      ar: 'توثق المدرسة مختلف المحطات الوطنية والأنشطة البيئية والاحتفالات المدرسية التي تجمع التلاميذ والأسرة التربوية، بالتوازي مع الصفحة الرسمية لمدرسة الوجود على فيسبوك.',
      fr: "Retrouvez ici les temps forts de l'année : journées nationales, sensibilisation à l'environnement et célébrations scolaires officielles relayées en lien avec la page Facebook d'El Woudjoud School.",
    },
    targetSection: 'activities',
  },
];

export const IDENTITY_PILLARS: IdentityPillar[] = [
  {
    id: 'trust',
    icon: 'verified_user',
    title: {
      ar: 'الثقة والوضوح',
      fr: 'Confiance et clarté',
    },
    description: {
      ar: 'تواصل مستمر وواضح مع الأولياء لمتابعة مسار أبنائهم التربوي.',
      fr: 'Une communication transparente et régulière avec les parents.',
    },
  },
  {
    id: 'quality',
    icon: 'menu_book',
    title: {
      ar: 'جودة التعلم',
      fr: 'Qualité pédagogique',
    },
    description: {
      ar: 'الاهتمام بالأسس التعليمية السليمة بما يتناسب مع كل مرحلة عمرية.',
      fr: 'Attention portée aux fondamentaux scolaires adaptés à chaque âge.',
    },
  },
  {
    id: 'welcoming',
    icon: 'sentiment_satisfied',
    title: {
      ar: 'بيئة مرحّبة',
      fr: 'Cadre accueillant',
    },
    description: {
      ar: 'مناخ مدرسي دافئ يشعر فيه الطفل بالأمان والانتماء وحب التعلم.',
      fr: 'Un climat scolaire chaleureux où chaque enfant se sent en confiance.',
    },
  },
  {
    id: 'growth',
    icon: 'diversity_3',
    title: {
      ar: 'تنمية المهارات',
      fr: 'Épanouissement',
    },
    description: {
      ar: 'أنشطة مدرسية وتربوية تشجع الإبداع والمشاركة والعمل الجماعي.',
      fr: "Des activités éducatives qui stimulent la créativité et l'esprit d'équipe.",
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'spaces',
    image: IMAGES.heroEnvironment,
    alt: {
      ar: 'فضاء المطالعة والمكتبة في مدرسة الوجود',
      fr: "Espace de lecture et bibliothèque à El Woudjoud School",
    },
    title: {
      ar: 'فضاءات المدرسة',
      fr: "Espaces de l'école",
    },
    caption: {
      ar: 'فضاءات مهيأة ومريحة تشجع على المطالعة والاكتشاف داخل مدرسة الوجود بالبليدة.',
      fr: "Des espaces accueillants et aménagés pour la lecture et la découverte à El Woudjoud School.",
    },
  },
  {
    id: 'classrooms',
    image: IMAGES.programSchoolActivities,
    alt: {
      ar: 'الأقسام التعليمية في مدرسة الوجود',
      fr: "Salles de classe à El Woudjoud School",
    },
    title: {
      ar: 'الأقسام التعليمية',
      fr: 'Salles de classe',
    },
    caption: {
      ar: 'أقسام تربوية منظمة ومضيئة تدعم التركيز والتفاعل الإيجابي بين التلاميذ والمربين.',
      fr: "Des salles de classe lumineuses et structurées favorisant l'attention et l'échange.",
    },
  },
  {
    id: 'educational-workshops',
    image: IMAGES.programPreschool,
    alt: {
      ar: 'الأنشطة التربوية في مدرسة الوجود',
      fr: "Activités éducatives à El Woudjoud School",
    },
    title: {
      ar: 'الأنشطة التربوية',
      fr: 'Activités éducatives',
    },
    caption: {
      ar: 'أنشطة تعليمية وتحضيرية مصممة لتنمية قدرات الأطفال وتعزيز حب التعلم.',
      fr: 'Des activités éducatives et préscolaires conçues pour stimuler les capacités des enfants.',
    },
  },
];

export const FOOTER_COPY = {
  quickLinksTitle: {
    ar: 'روابط سريعة',
    fr: 'Navigation',
  },
  contactTitle: {
    ar: 'معلومات الاتصال',
    fr: 'Contact',
  },
  socialTitle: {
    ar: 'التواصل واللغة',
    fr: 'Réseaux & Langue',
  },
  facebookLabel: {
    ar: 'الصفحة الرسمية على فيسبوك',
    fr: 'Page Facebook officielle',
  },
  switchLangLabel: {
    ar: 'التبديل إلى الفرنسية (FR)',
    fr: 'Passer en arabe (العربية)',
  },
  copyright: {
    ar: '© مدرسة الوجود — البليدة، الجزائر. جميع البيانات قابلة للمراجعة من طرف الإدارة.',
    fr: '© El Woudjoud School — Blida, Algérie. Informations soumises à validation de la direction.',
  },
} as const;
