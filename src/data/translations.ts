import { Lang } from '../types';

export const UI_COPY: Record<
  Lang,
  {
    tickerItems: string[];
    nav: {
      menu: string;
      story: string;
      visit: string;
      ctaMenu: string;
    };
    hero: {
      ctaMenu: string;
      ctaVisit: string;
    };
    quickLinks: {
      eyebrow: string;
      items: { title: string; subtitle: string; page: 'menu' | 'story' | 'visit' }[];
      infoBar: string;
    };
    categories: {
      eyebrow: string;
      title: string;
      fullMenuTitle: string;
      fullMenuSub: string;
    };
    showcase: {
      eyebrow: string;
      title: string;
      cta: string;
    };
    pillars: {
      eyebrow: string;
      items: { value: string; label: string }[];
    };
    groups: {
      eyebrow: string;
      title: string;
      body: string;
      nameLabel: string;
      contactLabel: string;
      dateLabel: string;
      guestsLabel: string;
      occasionLabel: string;
      submitBtn: string;
      confirmMsg: string;
    };
    reel: {
      eyebrow: string;
      title: string;
    };
    faq: {
      eyebrow: string;
      title: string;
    };
    menuPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      note: string;
    };
    storyPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      blocks: {
        eyebrow: string;
        heading: string;
        body: string;
        image: string;
        alt: string;
      }[];
    };
    visitPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      addressTitle: string;
      hoursTitle: string;
      phoneTitle: string;
      mapsCta: string;
      callCta: string;
    };
    footer: {
      eyebrow: string;
      headline: string;
      btnMenu: string;
      btnVisit: string;
      newsletterTitle: string;
      newsletterPlaceholder: string;
      newsletterBtn: string;
      newsletterSuccess: string;
      cols: {
        restaurant: string;
        cuisine: string;
        info: string;
        visit: string;
      };
      tagline: string;
      copyright: string;
    };
  }
> = {
  fr: {
    tickerItems: [
      'SPÉCIALITÉ POISSON & FRUITS DE MER',
      'AUCUN POISSON CONGELÉ · FAIT MAISON',
      '47 AVENUE ATLAS · AGDAL, RABAT',
      'OUVERT TOUS LES JOURS · 12:00 – 00:00',
      'TÉL. 05377-78384',
    ],
    nav: {
      menu: 'La Carte',
      story: 'Notre Restaurant',
      visit: 'Nous Trouver',
      ctaMenu: 'VOIR LA CARTE',
    },
    hero: {
      ctaMenu: 'DÉCOUVRIR LA CARTE',
      ctaVisit: 'NOUS TROUVER',
    },
    quickLinks: {
      eyebrow: 'Accès Rapide',
      items: [
        {
          title: 'LA CARTE COMPLÈTE',
          subtitle: 'Poissons vitrine, paellas, m’kilat & grillades',
          page: 'menu',
        },
        {
          title: 'NOTRE SAVOIR-FAIRE',
          subtitle: 'Aucun poisson congelé, cuisine fait maison',
          page: 'story',
        },
        {
          title: 'AVENUE ATLAS · AGDAL',
          subtitle: 'Ouvert 7j/7 de 12:00 à 00:00 · 05377-78384',
          page: 'visit',
        },
      ],
      infoBar: 'AGDAL, RABAT · MAROC  —  SPÉCIALITÉ POISSON & FRUITS DE MER  —  SERVICE CONTINU 12:00 – 00:00',
    },
    categories: {
      eyebrow: 'Explorer par envie',
      title: 'LA CARTE DE LA MER',
      fullMenuTitle: 'MENU COMPLET',
      fullMenuSub: 'Toutes nos entrées, poissons & desserts',
    },
    showcase: {
      eyebrow: 'Sélection du Chef',
      title: 'NOS INCONTOURNABLES',
      cta: 'VOIR À LA CARTE',
    },
    pillars: {
      eyebrow: 'Notre Engagement Qualité',
      items: [
        { value: '100% FRAIS', label: 'Aucun poisson congelé' },
        { value: 'FAIT MAISON', label: 'Sauces, fumets & desserts' },
        { value: '12H – 00H', label: 'Ouvert 7 jours sur 7' },
        { value: 'AGDAL', label: '47 Avenue Atlas, Rabat' },
      ],
    },
    groups: {
      eyebrow: 'Groupes & Grandes Tablées',
      title: 'DÎNERS EN FAMILLE & ÉVÉNEMENTS',
      body: 'Déjeuner d’affaires, anniversaire ou grande tablée entre amis : nous préparons sur demande nos paellas royales et grands plateaux de fruits de mer à partager dans notre salle d’Agdal.',
      nameLabel: 'Nom complet',
      contactLabel: 'Téléphone ou Email',
      dateLabel: 'Date souhaitée',
      guestsLabel: 'Nombre de convives',
      occasionLabel: 'Occasion / Précisions',
      submitBtn: 'ENVOYER LA DEMANDE',
      confirmMsg: 'Demande enregistrée en aperçu local. Pour une confirmation immédiate, appelez le 05377-78384.',
    },
    reel: {
      eyebrow: 'En Cuisine & En Salle',
      title: 'L’ATMOSPHÈRE SIRÈNE DE L’ATLAS',
    },
    faq: {
      eyebrow: 'Questions Fréquentes',
      title: 'BON À SAVOIR AVANT VOTRE VISITE',
    },
    menuPage: {
      eyebrow: 'Agdal · Rabat',
      title: 'LA CARTE DU JOUR',
      subtitle: 'Poissons sauvages de vitrine, m’kilat chaudes, paellas safranées et douceurs maison.',
      note: 'Carte officielle · Prix en Dirhams (DH) — selon arrivage frais du jour.',
    },
    storyPage: {
      eyebrow: 'Notre Maison',
      title: "SIRÈNE DE L'ATLAS",
      subtitle: 'Une adresse marine authentique au cœur d’Agdal, guidée par la fraîcheur du produit.',
      blocks: [
        {
          eyebrow: '01 · La Promesse',
          heading: 'AUCUN POISSON CONGELÉ, JAMAIS.',
          body: "Chez Sirène de l'Atlas, tout commence à la vitrine du jour. Sole, turbot, pageot, dorade, calamars et crustacés arrivent frais chaque matin. Rien n’est surgelé : chaque filet est levé, grillé, frit ou rôti au four à la minute.",
          image: '/images/poisson-four-serve.jpg',
          alt: "Service du poisson sauvage rôti au four chez Sirène de l'Atlas",
        },
        {
          eyebrow: '02 · La Cuisine',
          heading: 'RECETTES MAROCAINES & MÉDITERRANÉENNES.',
          body: 'Nos m’kilat crépitantes, notre tanja de poisson et nos paellas royales marient les épices marocaines, l’huile d’olive et les herbes de l’Atlas à la générosité méditerranéenne.',
          image: '/images/poelee-mer-1.jpg',
          alt: 'Mkilta de fruits de mer fumante préparée maison',
        },
        {
          eyebrow: '03 · Le Cadre',
          heading: 'UNE SALLE CHALEUREUSE AVENUE ATLAS.',
          body: 'Lumière douce, bois chaleureux et touches bleu océan : notre salle d’Agdal accueille aussi bien les déjeuners rapides que les longs dîners en famille jusqu’à minuit.',
          image: '/images/interior-dining.jpg',
          alt: "Salle intérieure du restaurant Sirène de l'Atlas à Agdal Rabat",
        },
      ],
    },
    visitPage: {
      eyebrow: 'Agdal · Rabat',
      title: 'NOUS TROUVER',
      subtitle: 'Retrouvez-nous sur l’Avenue Atlas pour le déjeuner ou le dîner, tous les jours jusqu’à minuit.',
      addressTitle: 'Adresse',
      hoursTitle: 'Horaires',
      phoneTitle: 'Téléphone',
      mapsCta: 'OUVRIR DANS GOOGLE MAPS',
      callCta: 'APPELER LE 05377-78384',
    },
    footer: {
      eyebrow: 'Envie de poisson frais ce soir ?',
      headline: 'PASSEZ À TABLE AVENUE ATLAS.',
      btnMenu: 'VOIR LA CARTE',
      btnVisit: 'ITINÉRAIRE MAPS',
      newsletterTitle: 'ACTUALITÉS & ARRIVAGES',
      newsletterPlaceholder: 'votre@email.com',
      newsletterBtn: "S'INSCRIRE",
      newsletterSuccess: 'Merci ! Inscription enregistrée (aperçu local).',
      cols: {
        restaurant: 'Restaurant',
        cuisine: 'Spécialités',
        info: 'Informations',
        visit: 'Nous Visiter',
      },
      tagline: 'SPÉCIALITÉ POISSON & FRUITS DE MER · AUCUN POISSON CONGELÉ · RABAT',
      copyright: "© 2026 Sirène de l'Atlas — Agdal, Rabat.",
    },
  },
  ar: {
    tickerItems: [
      'متخصصون في الأسماك وفواكه البحر',
      'لا أسماك مجمدة · تحضير منزلي 100%',
      '47 شارع الأطلس · أكدال، الرباط',
      'مفتوح يومياً · 12:00 ظهراً – 00:00 ليلاً',
      'الهاتف: 05377-78384',
    ],
    nav: {
      menu: 'قائمة الطعام',
      story: 'قصتنا',
      visit: 'موقعنا',
      ctaMenu: 'تصفح القائمة',
    },
    hero: {
      ctaMenu: 'اكتشف القائمة',
      ctaVisit: 'زيارتنا',
    },
    quickLinks: {
      eyebrow: 'روابط سريعة',
      items: [
        {
          title: 'القائمة الكاملة',
          subtitle: 'أسماك طازجة، باييلا، مقيلات ومشويات',
          page: 'menu',
        },
        {
          title: 'حرفتنا وجودتنا',
          subtitle: 'لا أسماك مجمدة، كل شيء محضر منزلياً',
          page: 'story',
        },
        {
          title: 'شارع الأطلس · أكدال',
          subtitle: 'مفتوح يومياً 12:00 – 00:00 · 05377-78384',
          page: 'visit',
        },
      ],
      infoBar: 'أكدال، الرباط · المغرب  —  تخصص الأسماك وفواكه البحر  —  خدمة متواصلة 12:00 – 00:00',
    },
    categories: {
      eyebrow: 'تصفح حسب الاختيار',
      title: 'أطباق البحر',
      fullMenuTitle: 'القائمة الكاملة',
      fullMenuSub: 'جميع المقبلات، الأسماك والحلويات',
    },
    showcase: {
      eyebrow: 'اختيارات الشيف',
      title: 'الأطباق الأكثر طلباً',
      cta: 'عرض في القائمة',
    },
    pillars: {
      eyebrow: 'التزامنا بالجودة',
      items: [
        { value: '100% طازج', label: 'لا أسماك مجمدة' },
        { value: 'تحضير منزلي', label: 'صلصات وحلويات الدار' },
        { value: '12:00 – 00:00', label: 'مفتوح طوال الأسبوع' },
        { value: 'أكدال', label: '47 شارع الأطلس، الرباط' },
      ],
    },
    groups: {
      eyebrow: 'المجموعات والعائلات',
      title: 'موائد عائلية ومناسبات خاصة',
      body: 'غداء عمل، احتفال عائلي أو عشاء مع الأصدقاء: نحضر حسب الطلب أطباق الباييلا الملكية وصواني فواكه البحر للمشاركة في قاعتنا بأكدال.',
      nameLabel: 'الاسم الكامل',
      contactLabel: 'رقم الهاتف أو البريد الإلكتروني',
      dateLabel: 'التاريخ المطلوب',
      guestsLabel: 'عدد الأشخاص',
      occasionLabel: 'المناسبة / ملاحظات',
      submitBtn: 'إرسال الطلب',
      confirmMsg: 'تم تسجيل طلبك في المعاينة المحلية. للتأكيد الفوري يرجى الاتصال على 05377-78384.',
    },
    reel: {
      eyebrow: 'من المطبخ والقاعة',
      title: 'أجواء حورية الأطلس',
    },
    faq: {
      eyebrow: 'أسئلة شائعة',
      title: 'معلومات تهمك قبل الزيارة',
    },
    menuPage: {
      eyebrow: 'أكدال · الرباط',
      title: 'قائمة الطعام',
      subtitle: 'أسماك طازجة من واجهة العرض، مقيلات ساخنة، باييلا بالزعفران وحلويات منزلية.',
      note: 'الأسعار بالدرهم المغربي (DH) — حسب الصيد الطازج اليومي.',
    },
    storyPage: {
      eyebrow: 'مطعمنا',
      title: 'حورية الأطلس',
      subtitle: 'عنوان بحري أصيل في قلب حي أكدال بالرباط، يقوم على جودة المكونات وطراوتها.',
      blocks: [
        {
          eyebrow: '01 · وعدنا',
          heading: 'لا أسماك مجمدة، أبداً.',
          body: 'في حورية الأطلس، كل شيء يبدأ من واجهة الأسماك اليومية. الصول، التوربو، الدوراد، الكالامار والقشريات تصل طازجة كل صباح وتُحضّر عند الطلب.',
          image: '/images/poisson-four-serve.jpg',
          alt: 'تقديم سمك مشوي طازج في الفرن بمطعم حورية الأطلس',
        },
        {
          eyebrow: '02 · مطبخنا',
          heading: 'نكهات مغربية ومتوسطية.',
          body: 'مقيلاتنا الساخنة، طنجية السمك والباييلا الملكية تجمع بين التوابل المغربية الأصيلة وزيت الزيتون وأعشاب الأطلس مع الكرم المتوسطي.',
          image: '/images/poelee-mer-1.jpg',
          alt: 'مقيلة فواكه البحر المحضرة منزلياً',
        },
        {
          eyebrow: '03 · القاعة',
          heading: 'أجواء أنيقة في شارع الأطلس.',
          body: 'إضاءة دافئة وتصميم مستوحى من ألوان المحيط: قاعتنا في أكدال ترحب بكم للغداء والعشاء يومياً حتى منتصف الليل.',
          image: '/images/interior-dining.jpg',
          alt: 'القاعة الداخلية لمطعم حورية الأطلس في الرباط',
        },
      ],
    },
    visitPage: {
      eyebrow: 'أكدال · الرباط',
      title: 'موقعنا وساعات العمل',
      subtitle: 'زورونا في شارع الأطلس للغداء أو العشاء يومياً حتى منتصف الليل.',
      addressTitle: 'العنوان',
      hoursTitle: 'أوقات العمل',
      phoneTitle: 'الهاتف',
      mapsCta: 'فتح في خرائط جوجل',
      callCta: 'اتصل على 05377-78384',
    },
    footer: {
      eyebrow: 'تبحث عن سمك طازج الليلة؟',
      headline: 'طاولتك في انتظارك بشارع الأطلس.',
      btnMenu: 'تصفح القائمة',
      btnVisit: 'الخريطة',
      newsletterTitle: 'أخبار وعروض المطعم',
      newsletterPlaceholder: 'email@example.com',
      newsletterBtn: 'اشتراك',
      newsletterSuccess: 'شكراً! تم تسجيل بريدك الإلكتروني (معاينة محلية).',
      cols: {
        restaurant: 'المطعم',
        cuisine: 'التخصصات',
        info: 'معلومات',
        visit: 'زيارتنا',
      },
      tagline: 'تخصص الأسماك وفواكه البحر · لا أسماك مجمدة · الرباط',
      copyright: '© 2026 حورية الأطلس — أكدال، الرباط.',
    },
  },
  en: {
    tickerItems: [
      'FRESH FISH & SEAFOOD SPECIALTY',
      'ZERO FROZEN FISH · HOMEMADE KITCHEN',
      '47 AVENUE ATLAS · AGDAL, RABAT',
      'OPEN DAILY · 12:00 PM – 12:00 AM',
      'TEL. 05377-78384',
    ],
    nav: {
      menu: 'Menu',
      story: 'Our Restaurant',
      visit: 'Find Us',
      ctaMenu: 'VIEW MENU',
    },
    hero: {
      ctaMenu: 'EXPLORE MENU',
      ctaVisit: 'FIND US',
    },
    quickLinks: {
      eyebrow: 'Quick Access',
      items: [
        {
          title: 'FULL MENU',
          subtitle: "Fresh counter fish, paellas, m'kilat & grills",
          page: 'menu',
        },
        {
          title: 'OUR CRAFT',
          subtitle: 'Zero frozen fish, everything made in-house',
          page: 'story',
        },
        {
          title: 'AVENUE ATLAS · AGDAL',
          subtitle: 'Open daily 12:00 – 00:00 · 05377-78384',
          page: 'visit',
        },
      ],
      infoBar: 'AGDAL, RABAT · MOROCCO  —  FISH & SEAFOOD SPECIALTY  —  OPEN DAILY 12:00 PM – 12:00 AM',
    },
    categories: {
      eyebrow: 'Browse by Craving',
      title: 'FROM THE OCEAN',
      fullMenuTitle: 'FULL MENU',
      fullMenuSub: 'All starters, fresh fish & desserts',
    },
    showcase: {
      eyebrow: "Chef's Highlights",
      title: 'HOUSE FAVORITES',
      cta: 'SEE ON MENU',
    },
    pillars: {
      eyebrow: 'Our Kitchen Standards',
      items: [
        { value: '100% FRESH', label: 'Zero frozen fish' },
        { value: 'HOMEMADE', label: 'Stocks, sauces & desserts' },
        { value: '12PM – 12AM', label: 'Open 7 days a week' },
        { value: 'AGDAL', label: '47 Avenue Atlas, Rabat' },
      ],
    },
    groups: {
      eyebrow: 'Groups & Gatherings',
      title: 'FAMILY DINNERS & EVENTS',
      body: 'Business lunches, birthdays, or celebratory tables with friends: we prepare royal paellas and generous shared seafood platters to order in our Agdal dining room.',
      nameLabel: 'Full Name',
      contactLabel: 'Phone or Email',
      dateLabel: 'Preferred Date',
      guestsLabel: 'Guest Count',
      occasionLabel: 'Occasion / Notes',
      submitBtn: 'SEND INQUIRY',
      confirmMsg: 'Inquiry saved in local preview. For immediate confirmation, please call 05377-78384.',
    },
    reel: {
      eyebrow: 'Kitchen & Dining Room',
      title: "INSIDE SIRÈNE DE L'ATLAS",
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'GOOD TO KNOW BEFORE YOU VISIT',
    },
    menuPage: {
      eyebrow: 'Agdal · Rabat',
      title: 'OUR MENU',
      subtitle: "Fresh counter fish, sizzling m'kilat, saffron paellas, and homemade desserts.",
      note: 'Official Menu · Prices in Moroccan Dirhams (DH) — subject to daily fresh catch.',
    },
    storyPage: {
      eyebrow: 'Our Story',
      title: "SIRÈNE DE L'ATLAS",
      subtitle: 'An authentic seafood house in the heart of Agdal, Rabat, built on daily freshness.',
      blocks: [
        {
          eyebrow: '01 · Our Promise',
          heading: 'ZERO FROZEN FISH, EVER.',
          body: "At Sirène de l'Atlas, every meal begins at our fresh fish counter. Sole, turbot, sea bream, calamari, and shellfish arrive fresh each morning and are cooked to order.",
          image: '/images/poisson-four-serve.jpg',
          alt: "Oven-roasted wild fish served at Sirène de l'Atlas",
        },
        {
          eyebrow: '02 · Our Kitchen',
          heading: 'MOROCCAN & MEDITERRANEAN CRAFT.',
          body: "From sizzling m'kilat skillets to fish tanja and royal saffron paellas, we pair Moroccan olive oil and Atlas herbs with classic Mediterranean seafood technique.",
          image: '/images/poelee-mer-1.jpg',
          alt: 'Sizzling homemade seafood skillet',
        },
        {
          eyebrow: '03 · Our Space',
          heading: 'A WARM ROOM ON AVENUE ATLAS.',
          body: 'Warm timber, ocean-blue accents, and attentive service make our Agdal dining room welcoming for midday lunches and late Rabat dinners until midnight.',
          image: '/images/interior-dining.jpg',
          alt: "Dining room interior of Sirène de l'Atlas in Agdal, Rabat",
        },
      ],
    },
    visitPage: {
      eyebrow: 'Agdal · Rabat',
      title: 'FIND US',
      subtitle: 'Join us on Avenue Atlas for lunch or dinner, open every day until midnight.',
      addressTitle: 'Address',
      hoursTitle: 'Hours',
      phoneTitle: 'Phone',
      mapsCta: 'OPEN IN GOOGLE MAPS',
      callCta: 'CALL 05377-78384',
    },
    footer: {
      eyebrow: 'Craving fresh seafood tonight?',
      headline: 'PULL UP A CHAIR ON AVENUE ATLAS.',
      btnMenu: 'VIEW MENU',
      btnVisit: 'GOOGLE MAPS',
      newsletterTitle: 'FRESH CATCH UPDATES',
      newsletterPlaceholder: 'you@email.com',
      newsletterBtn: 'SUBSCRIBE',
      newsletterSuccess: 'Thanks! Email saved in local preview.',
      cols: {
        restaurant: 'Restaurant',
        cuisine: 'Specialties',
        info: 'Information',
        visit: 'Come Visit',
      },
      tagline: 'FISH & SEAFOOD SPECIALTY · ZERO FROZEN FISH · RABAT',
      copyright: "© 2026 Sirène de l'Atlas — Agdal, Rabat.",
    },
  },
};
