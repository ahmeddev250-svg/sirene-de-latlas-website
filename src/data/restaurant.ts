import { FaqItem, HeroSlide, LocalizedText } from '../types';

export const RESTAURANT_INFO = {
  name: "Sirène de l'Atlas",
  nameAr: 'حورية الأطلس',
  city: {
    fr: 'Agdal · Rabat',
    ar: 'أكدال · الرباط',
    en: 'Agdal · Rabat',
  } as LocalizedText,
  address: {
    fr: '47 Avenue Atlas, Agdal, Rabat, Maroc',
    ar: '47 شارع الأطلس، أكدال، الرباط، المغرب',
    en: '47 Avenue Atlas, Agdal, Rabat, Morocco',
  } as LocalizedText,
  hours: {
    fr: 'Tous les jours : 12:00 – 00:00',
    ar: 'يومياً: 12:00 ظهراً – 00:00 منتصف الليل',
    en: 'Daily: 12:00 PM – 12:00 AM',
  } as LocalizedText,
  phone: '05377-78384',
  phoneHref: 'tel:+212537778384',
  mapsUrl: "https://www.google.com/maps/place/sir%C3%A8ne+de+l'atlas/data=!4m2!3m1!1s0xda76dacdf46613b:0x959b37fa211bd2ea?sa=X&ved=1t:242&ictx=111",
  instagramUrl: 'https://www.instagram.com/sirenedelatlas/',
  facebookUrl: 'https://www.facebook.com/p/Sir%C3%A8ne-de-lAtlas-61558762119934/',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'paella',
    tabLabel: {
      fr: '01 · Poissons & Paellas',
      ar: '01 · أسماك وباييلا',
      en: '01 · Seafood & Paellas',
    },
    line1: { fr: "SIRÈNE DE", ar: 'حورية', en: "SIRÈNE DE" },
    line2: { fr: "L'ATLAS.", ar: 'الأطلس.', en: "L'ATLAS." },
    line3: { fr: 'POISSON FRAIS,', ar: 'سمك طازج،', en: 'FRESH CATCH,' },
    line4: { fr: 'FAIT MAISON.', ar: 'تحضير منزلي.', en: 'MADE FRESH.' },
    subtitle: {
      fr: 'Aucun poisson congelé — arrivage du jour préparé minute au cœur d’Agdal, Rabat.',
      ar: 'لا أسماك مجمدة — صيد اليوم يُحضّر طازجاً يومياً في قلب حي أكدال بالرباط.',
      en: 'Zero frozen fish — daily fresh catch prepared to order in the heart of Agdal, Rabat.',
    },
    image: '/images/hero-paella.jpg',
    imageAlt: {
      fr: "Paella aux fruits de mer servie chez Sirène de l'Atlas à Rabat",
      ar: 'باييلا بفواكه البحر في مطعم حورية الأطلس بالرباط',
      en: "Seafood paella served at Sirène de l'Atlas in Rabat",
    },
  },
  {
    id: 'platter',
    tabLabel: {
      fr: '02 · Plateaux & Vitrine',
      ar: '02 · أطباق الفواكه البحرية',
      en: '02 · Platters & Display',
    },
    line1: { fr: "SIRÈNE DE", ar: 'حورية', en: "SIRÈNE DE" },
    line2: { fr: "L'ATLAS.", ar: 'الأطلس.', en: "L'ATLAS." },
    line3: { fr: 'PLATEAUX ROYAUX,', ar: 'أطباق ملكية،', en: 'ROYAL PLATTERS,' },
    line4: { fr: 'À PARTAGER.', ar: 'للمشاركة.', en: 'TO SHARE.' },
    subtitle: {
      fr: 'Langoustes, gambas, calamars et poissons sauvages choisis directement à la vitrine.',
      ar: 'جراد البحر، الكروفيت، الكالامار والأسماك البرية مختارة مباشرة من واجهة العرض.',
      en: 'Lobsters, prawns, calamari, and wild fish selected straight from our fresh counter.',
    },
    image: '/images/hero-platter.jpg',
    imageAlt: {
      fr: "Grand plateau de fruits de mer présenté par notre équipe à Sirène de l'Atlas",
      ar: 'طبق كبير من فواكه البحر يقدمه فريق مطعم حورية الأطلس',
      en: "Generous seafood platter presented by the Sirène de l'Atlas team",
    },
  },
  {
    id: 'vongole',
    tabLabel: {
      fr: '03 · Accueil & Convivialité',
      ar: '03 · ضيافة وأجواء دافئة',
      en: '03 · Warm Hospitality',
    },
    line1: { fr: "SIRÈNE DE", ar: 'حورية', en: "SIRÈNE DE" },
    line2: { fr: "L'ATLAS.", ar: 'الأطلس.', en: "L'ATLAS." },
    line3: { fr: 'SAVEURS MARINES,', ar: 'نكهات بحرية،', en: 'COASTAL FLAVORS,' },
    line4: { fr: 'SOIRÉES À RABAT.', ar: 'أمسيات الرباط.', en: 'RABAT EVENINGS.' },
    subtitle: {
      fr: 'Une salle chaleureuse Avenue Atlas pour vos déjeuners d’affaires, dîners en famille et grandes tablées.',
      ar: 'قاعة أنيقة ودافئة في شارع الأطلس لغداء العمل وعشاء العائلة والمجموعات.',
      en: 'A warm dining room on Avenue Atlas for business lunches, family dinners, and group gatherings.',
    },
    image: '/images/hero-vongole.jpg',
    imageAlt: {
      fr: "Spaghetti aux palourdes servi avec soin chez Sirène de l'Atlas",
      ar: 'سباغيتي بالمحار مقدم بعناية في مطعم حورية الأطلس',
      en: "Clam spaghetti served at Sirène de l'Atlas",
    },
  },
];

export const REEL_PHOTOS = [
  {
    image: '/images/poelee-mer-1.jpg',
    caption: { fr: 'Poêlée de Fruits de Mer', ar: 'مقلاة فواكه البحر', en: 'Sizzling Seafood Pan' },
  },
  {
    image: '/images/poisson-four.jpg',
    caption: { fr: 'Poisson Sauvage au Four', ar: 'سمك بري في الفرن', en: 'Oven-Roasted Whole Fish' },
  },
  {
    image: '/images/calamari-2.jpg',
    caption: { fr: 'Calamars Frits Dorés', ar: 'كالامار مقلي مقرمش', en: 'Crispy Fried Calamari' },
  },
  {
    image: '/images/salade-poulpe.jpg',
    caption: { fr: 'Salade de Poulpe Fraîche', ar: 'سلطة الأخطبوط الطازجة', en: 'Fresh Octopus Salad' },
  },
  {
    image: '/images/pave-saumon.jpg',
    caption: { fr: 'Pavé de Saumon Crémé', ar: 'سلمون مشوي بالصلصة', en: 'Seared Salmon Fillet' },
  },
  {
    image: '/images/brochettes-poisson.jpg',
    caption: { fr: 'Brochettes aux Herbes', ar: 'أسياخ السمك بالأعشاب', en: 'Herb Fish Skewers' },
  },
  {
    image: '/images/cocktail-sunset.jpg',
    caption: { fr: 'Cocktails & Mocktails', ar: 'كوكتيلات ومشروبات', en: 'House Mocktails' },
  },
  {
    image: '/images/entrecote-grill.jpg',
    caption: { fr: 'Grillades & Viandes', ar: 'مشويات ولحوم', en: 'Chargrilled Steaks' },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: {
      fr: 'LE POISSON EST-IL VRAIMENT FRAIS DU JOUR ?',
      ar: 'هل السمك طازج يومياً فعلاً؟',
      en: 'IS THE FISH TRULY FRESH DAILY?',
    },
    answer: {
      fr: 'Oui. Notre règle est simple : aucun poisson congelé. Chaque matin, nous sélectionnons des poissons sauvages, crustacés et coquillages frais préparés fait maison à la commande.',
      ar: 'نعم، قاعدتنا واضحة: لا مكان للسمك المجمد. نختار يومياً الأسماك البرية والقشريات الطازجة ونحضرها منزلياً عند الطلب.',
      en: 'Yes. Our core promise is zero frozen fish. Every day we source fresh wild fish and shellfish and prepare each dish from scratch to order.',
    },
  },
  {
    question: {
      fr: 'QUELLES SONT VOS HORAIRES D’OUVERTURE ?',
      ar: 'ما هي ساعات العمل لديكم؟',
      en: 'WHAT ARE YOUR OPENING HOURS?',
    },
    answer: {
      fr: 'Nous vous accueillons tous les jours, du lundi au dimanche, en service continu de 12:00 à 00:00 au 47 Avenue Atlas à Agdal, Rabat.',
      ar: 'نستقبلكم طوال أيام الأسبوع من الاثنين إلى الأحد بشكل متواصل من الساعة 12:00 ظهراً إلى 00:00 منتصف الليل في 47 شارع الأطلس، أكدال، الرباط.',
      en: 'We are open daily from Monday to Sunday, 12:00 PM to 12:00 AM, at 47 Avenue Atlas in Agdal, Rabat.',
    },
  },
  {
    question: {
      fr: 'PROPOSEZ-VOUS DES PLATS POUR CEUX QUI NE MANGENT PAS DE POISSON ?',
      ar: 'هل تتوفر أطباق لمن لا يفضلون السمك؟',
      en: 'DO YOU OFFER NON-SEAFOOD OPTIONS?',
    },
    answer: {
      fr: 'Tout à fait. En plus de nos spécialités marines, notre carte propose des viandes grillées (filet de bœuf, émincé), des pâtes, des pizzas artisanales et des salades composées.',
      ar: 'بالتأكيد. بالإضافة إلى أطباق البحر، تضم قائمتنا مشويات اللحم والدجاج، الباستا، البيتزا والسلطات المتنوعة.',
      en: 'Yes. Alongside our seafood specialties, our kitchen serves grilled beef and chicken dishes, pastas, artisan pizzas, and fresh salads.',
    },
  },
  {
    question: {
      fr: 'PEUT-ON RÉSERVER POUR UN GROUPE OU UN ÉVÉNEMENT FAMILIAL ?',
      ar: 'هل يمكن الحجز للمجموعات أو المناسبات العائلية؟',
      en: 'CAN WE BOOK FOR GROUPS OR FAMILY GATHERINGS?',
    },
    answer: {
      fr: 'Oui, nous organisons des grandes tablées avec paellas royales et plateaux de fruits de mer à partager. Appelez-nous au 05377-78384 ou envoyez une demande via le formulaire d’accueil.',
      ar: 'نعم، نرحب بالمجموعات والعائلات مع أطباق الباييلا الملكية وصواني فواكه البحر. تواصلوا معنا على 05377-78384 أو عبر نموذج الطلب في الصفحة الرئيسية.',
      en: 'Yes, we host group tables with royal paellas and shared seafood platters. Call us at 05377-78384 or send a request using the inquiry form on the home page.',
    },
  },
];

export const REEL_VIDEOS = [
  {
    video: '/videos/reel-1.mp4',
    poster: '/images/poelee-mer-1.jpg',
    caption: { fr: "En direct d'Agdal", ar: 'مباشرة من أكدال', en: 'Live from Agdal' },
  },
  {
    video: '/videos/reel-2.mp4',
    poster: '/images/poisson-four.jpg',
    caption: { fr: 'Arrivage Frais du Jour', ar: 'صيد اليوم الطازج', en: 'Daily Fresh Catch' },
  },
  {
    video: '/videos/reel-3.mp4',
    poster: '/images/hero-paella.jpg',
    caption: { fr: "Dégustation Sirène de l'Atlas", ar: 'تجربة حورية الأطلس', en: "Sirène de l'Atlas Tasting" },
  },
  {
    video: '/videos/reel-1.mp4',
    poster: '/images/calamari-2.jpg',
    caption: { fr: 'Cuisine Fait Maison', ar: 'تحضير منزلي 100%', en: 'Homemade Kitchen' },
  },
  {
    video: '/videos/reel-2.mp4',
    poster: '/images/pave-saumon.jpg',
    caption: { fr: 'Poissons & Fruits de Mer', ar: 'أسماك وفواكه البحر', en: 'Fish & Seafood' },
  },
  {
    video: '/videos/reel-3.mp4',
    poster: '/images/cocktail-sunset.jpg',
    caption: { fr: 'Ambiance Avenue Atlas', ar: 'أجواء شارع الأطلس', en: 'Avenue Atlas Vibes' },
  },
];
