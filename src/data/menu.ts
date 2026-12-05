import { CategoryId, DishItem, LocalizedText } from '../types';

export interface MenuCategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  eyebrow?: LocalizedText;
  image?: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'all',
    label: { fr: 'Tout voir', ar: 'الكل', en: 'All' },
  },
  {
    id: 'salades',
    label: { fr: 'Salades & Entrées', ar: 'سلطات ومقبلات', en: 'Salads & Starters' },
    eyebrow: { fr: 'Fraîcheur Marine', ar: 'نكهات بحرية طازجة', en: 'Fresh Starters' },
    image: '/images/salade-poulpe.jpg',
  },
  {
    id: 'mkilat',
    label: { fr: "M'kilat & Fritures", ar: 'مقيلات ومقليات', en: "M'kilat & Crispy Fry" },
    eyebrow: { fr: 'Saisis à la minute', ar: 'تحضير فوري', en: 'Skillet & Crispy' },
    image: '/images/calamari-1.jpg',
  },
  {
    id: 'poissons',
    label: { fr: 'Poissons & Plats', ar: 'أسماك وأطباق رئيسية', en: 'Fresh Fish & Mains' },
    eyebrow: { fr: 'Aucun poisson congelé', ar: 'سمك طازج يومياً', en: 'Daily Fresh Catch' },
    image: '/images/poisson-four.jpg',
  },
  {
    id: 'paella',
    label: { fr: 'Paellas, Pasta & Pizzas', ar: 'باييلا وباستا وبيتزا', en: 'Paellas, Pasta & Pizza' },
    eyebrow: { fr: 'À partager ou en solo', ar: 'أطباق غنية', en: 'Rice, Pasta & Wood-Oven' },
    image: '/images/hero-paella.jpg',
  },
  {
    id: 'desserts',
    label: { fr: 'Desserts & Boissons', ar: 'حلويات ومشروبات', en: 'Desserts & Drinks' },
    eyebrow: { fr: 'Fait maison', ar: 'تحضير منزلي', en: 'House Sweets & Sips' },
    image: '/images/cocktail-sunset.jpg',
  },
];

export const MENU_DISHES: DishItem[] = [
  // Salades & Entrées
  {
    id: 'salade-poulpe',
    category: 'salades',
    name: { fr: 'Salade de Poulpe', ar: 'سلطة الأخطبوط', en: 'Octopus Salad' },
    description: {
      fr: 'Poulpe tendre mariné, poivrons croquants, oignons doux, citron frais et huile d’olive.',
      ar: 'أخطبوط طري متبل مع فلفل ملون وبصل طازج وليمون وزيت الزيتون.',
      en: 'Tender marinated octopus tossed with crisp bell peppers, herbs, lemon, and olive oil.',
    },
    price: '70 DH',
    image: '/images/salade-poulpe.jpg',
    featured: true,
  },
  {
    id: 'salade-sirene',
    category: 'salades',
    name: { fr: 'Salade La Sirène', ar: 'سلطة حورية الأطلس', en: 'La Sirène Signature Salad' },
    description: {
      fr: 'Salades variées, crevettes, moules, olives et vinaigrette maison aux agrumes.',
      ar: 'خضار موسمية مع القمرون والمحار والزيتون وصلصة الحمضيات المنزلية.',
      en: 'Mixed greens, prawns, mussels, olives, and house citrus vinaigrette.',
    },
    price: '110 DH',
    image: '/images/salade-nicoise.jpg',
  },
  {
    id: 'anchois-marines',
    category: 'salades',
    name: { fr: "Assiette d'Anchois Marinés", ar: 'طبق الأنشوبة المتبلة', en: 'Marinated Anchovies Plate' },
    description: {
      fr: 'Filets d’anchois frais marinés à l’huile d’olive, ail, herbes fines et vinaigre.',
      ar: 'شرائح الأنشوبة الطازجة المتبلة بزيت الزيتون والثوم والأعشاب.',
      en: 'Fresh anchovy fillets marinated in olive oil, garlic, herbs, and vinegar.',
    },
    price: '35 DH',
    image: '/images/salade-nicoise.jpg',
  },
  {
    id: 'huitres-gratinees',
    category: 'salades',
    name: { fr: 'Huîtres Gratinées (6 pcs)', ar: 'محار غراتان (6 قطع)', en: 'Gratinated Oysters (6 pcs)' },
    description: {
      fr: 'Six huîtres fraîches gratinées au four avec beurre persillé et chapelure dorée.',
      ar: 'ست حبات محار طازجة محمرة في الفرن بصلصة الزبدة والأعشاب.',
      en: 'Six fresh oysters baked with herb butter and golden gratin crust.',
    },
    price: '130 DH',
    image: '/images/poelee-mer-3.jpg',
  },

  // M'kilat & Fritures
  {
    id: 'mkilta-sirene',
    category: 'mkilat',
    name: { fr: "M'kilta Sirène", ar: 'مقيلة حورية الأطلس', en: "Sirène Signature M'kilta" },
    description: {
      fr: 'Poêlée généreuse de calamars, palourdes, crevettes et tomates cerises aux herbes.',
      ar: 'مقلاة غنية بالكالامار والمحار والقمرون والطماطم الكرزية بالأعشاب.',
      en: 'Sizzling skillet of calamari, clams, prawns, and cherry tomatoes with herbs.',
    },
    price: '110 DH',
    image: '/images/poelee-mer-1.jpg',
    featured: true,
  },
  {
    id: 'calamars-frits',
    category: 'mkilat',
    name: { fr: 'Calamars Frits ou Grillés', ar: 'كالامار مقلي أو مشوي', en: 'Crispy or Grilled Calamari' },
    description: {
      fr: 'Anneaux de calamars frais dorés à la perfection, servis avec citron et sauce tartare maison.',
      ar: 'حلقات الكالامار الطازج المقرمشة تقدم مع الليمون وصلصة التارتار المنزلية.',
      en: 'Fresh calamari rings golden-fried or grilled, served with lemon and house tartar sauce.',
    },
    price: '90 DH',
    image: '/images/calamari-2.jpg',
    featured: true,
  },
  {
    id: 'mkilta-poulpe',
    category: 'mkilat',
    name: { fr: "M'kilta du Poulpe", ar: 'مقيلة الأخطبوط', en: "Octopus M'kilta" },
    description: {
      fr: 'Poulpe saisi à l’huile d’olive, ail confit, persil plat et épices douces.',
      ar: 'أخطبوط مطهو في المقلاة بزيت الزيتون والثوم والبقدونس والتوابل.',
      en: 'Pan-seared octopus with olive oil, roasted garlic, parsley, and warm spices.',
    },
    price: '70 DH',
    image: '/images/poelee-mer-2.jpg',
  },
  {
    id: 'friture-royale',
    category: 'mkilat',
    name: { fr: 'Friture Royale (Frite ou Grillée)', ar: 'فريتور ملكي (مقلي أو مشوي)', en: 'Royal Seafood Fry or Grill' },
    description: {
      fr: 'Assortiment généreux de poissons du jour, calamars et crevettes croustillantes.',
      ar: 'تشكيلة ملكية من أسماك اليوم والكالامار والقمرون المقرمش.',
      en: 'Generous assortment of daily catch fillets, calamari, and crispy prawns.',
    },
    price: '170 DH',
    image: '/images/calamari-1.jpg',
  },

  // Poissons & Plats
  {
    id: 'poisson-four',
    category: 'poissons',
    name: { fr: 'Poisson Sauvage au Four', ar: 'سمك بري في الفرن', en: 'Oven-Roasted Wild Fish' },
    description: {
      fr: 'Poisson entier de la vitrine rôti sur lit d’oignons caramélisés, tomates cerises et citron.',
      ar: 'سمكة كاملة طازجة مشوية في الفرن على البصل المكرمل والطماطم الكرزية والليمون.',
      en: 'Whole fresh fish baked over caramelized onions, cherry tomatoes, and fresh lemon.',
    },
    price: '140 DH',
    image: '/images/poisson-four.jpg',
    featured: true,
  },
  {
    id: 'pave-saumon',
    category: 'poissons',
    name: { fr: 'Pavé de Saumon', ar: 'فيليه السلمون', en: 'Seared Salmon Fillet' },
    description: {
      fr: 'Saumon poêlé peau croustillante, purée onctueuse, haricots verts et sauce crème poivrée.',
      ar: 'شريحة سلمون مشوية مع بطاطس مهروسة وفاصوليا خضراء وصلصة الكريمة.',
      en: 'Pan-seared salmon with creamy mash, green beans, and peppercorn cream sauce.',
    },
    price: '170 DH',
    image: '/images/pave-saumon.jpg',
  },
  {
    id: 'brochette-poisson',
    category: 'poissons',
    name: { fr: 'Brochette de Poisson au Thym', ar: 'أسياخ السمك بالزعتر', en: 'Thyme-Grilled Fish Skewers' },
    description: {
      fr: 'Brochettes de poisson blanc marinées aux fleurs de thym, accompagnées de riz parfumé et sauce verte.',
      ar: 'أسياخ السمك الأبيض متبلة بأزهار الزعتر وتقدم مع الأرز والصلصة الخضراء.',
      en: 'White fish skewers marinated with wild thyme blossoms, served with rice and herb sauce.',
    },
    price: '120 DH',
    image: '/images/brochettes-poisson.jpg',
  },
  {
    id: 'filet-boeuf',
    category: 'poissons',
    name: { fr: 'Filet de Bœuf Sauce Champignons', ar: 'فيليه اللحم بصلصة الفطر', en: 'Beef Fillet Mushroom Sauce' },
    description: {
      fr: 'Pièce de bœuf tendre grillée à la plancha avec frites maison, salade fraîche et sauce forestière.',
      ar: 'قطعة لحم طرية مشوية تقدم مع البطاطس المقلية والسلطة وصلصة الفطر.',
      en: 'Tender grilled beef fillet served with crispy fries, garden salad, and mushroom sauce.',
    },
    price: '160 DH',
    image: '/images/entrecote-grill.jpg',
  },

  // Paellas, Pasta & Pizzas
  {
    id: 'paella-royale',
    category: 'paella',
    name: { fr: 'Paella Royale aux Fruits de Mer', ar: 'باييلا ملكية بفواكه البحر', en: 'Royal Seafood Paella' },
    description: {
      fr: 'Riz safrané cuit dans notre fumet maison avec gambas, moules, calamars et palourdes.',
      ar: 'أرز بالزعفران مطهو في مرق السمك المنزلي مع الكامبا والمحار والكالامار.',
      en: 'Saffron rice simmered in house fish stock with king prawns, mussels, calamari, and clams.',
    },
    price: '180 DH',
    image: '/images/hero-paella.jpg',
    featured: true,
  },
  {
    id: 'paella-fruits-mer',
    category: 'paella',
    name: { fr: 'Paella Fruits de Mer', ar: 'باييلا فواكه البحر', en: 'Seafood Paella' },
    description: {
      fr: 'Notre classique espagnol-marocain riche en fruits de mer frais et poivrons doux.',
      ar: 'طبق الباييلا الكلاسيكي الغني بفواكه البحر الطازجة والفلفل الحلو.',
      en: 'Our signature saffron paella loaded with fresh shellfish and sweet peppers.',
    },
    price: '110 DH',
    image: '/images/hero-platter.jpg',
  },
  {
    id: 'spaghetti-palourdes',
    category: 'paella',
    name: { fr: 'Tagliatelle & Spaghetti Fruits de Mer', ar: 'باستا بفواكه البحر والمحار', en: 'Seafood & Clam Pasta' },
    description: {
      fr: 'Pâtes al dente aux palourdes, crevettes, ail confit, huile d’olive et persil frais.',
      ar: 'معكرونة مطهوة مع المحار والقمرون والثوم وزيت الزيتون والبقدونس الطازج.',
      en: 'Al dente pasta tossed with clams, prawns, roasted garlic, olive oil, and parsley.',
    },
    price: '110 DH',
    image: '/images/hero-vongole.jpg',
  },
  {
    id: 'pizza-fruits-mer',
    category: 'paella',
    name: { fr: 'Pizza Fruits de Mer', ar: 'بيتزا فواكه البحر', en: 'Seafood Pizza' },
    description: {
      fr: 'Pâte fine maison, sauce tomate mijotée, mozzarella fondante, crevettes et calamars.',
      ar: 'عجينة منزلية رقيقة مع صلصة الطماطم والموزاريلا والقمرون والكالامار.',
      en: 'Thin house-made dough, tomato sauce, mozzarella, fresh prawns, and calamari.',
    },
    price: '105 DH',
    image: '/images/poelee-mer-3.jpg',
  },

  // Desserts & Boissons
  {
    id: 'cocktails-maison',
    category: 'desserts',
    name: { fr: 'Cocktails & Mocktails Maison', ar: 'كوكتيلات ومشروبات منزلية', en: 'House Mocktails' },
    description: {
      fr: 'Créations fruitées pressées à la minute aux agrumes, mangue et fruits rouges.',
      ar: 'كوكتيلات منعشة محضرة طازجة بالحوامض والمانجو والفواكه الحمراء.',
      en: 'Fresh-pressed fruit mocktails crafted to order with citrus, mango, and berries.',
    },
    price: '45 DH',
    image: '/images/cocktail-sunset.jpg',
  },
  {
    id: 'milkshake-choco',
    category: 'desserts',
    name: { fr: 'Milkshake Chocolat & Café Glacé', ar: 'ميلك شيك شوكولاتة وقهوة مثلجة', en: 'Chocolate Milkshake & Iced Coffee' },
    description: {
      fr: 'Milkshake onctueux au chocolat noir, chantilly légère et biscuits croustillants.',
      ar: 'ميلك شيك غني بالشوكولاتة والكريمة المخفوقة والبسكويت المقرمش.',
      en: 'Creamy dark chocolate milkshake topped with whipped cream and crisp wafers.',
    },
    price: '45 DH',
    image: '/images/milkshake-choco.jpg',
  },
  {
    id: 'creme-brulee',
    category: 'desserts',
    name: { fr: 'Crème Brûlée Maison', ar: 'كريم بروليه منزلي', en: 'House Crème Brûlée' },
    description: {
      fr: 'Crème vanille onctueuse caramélisée à la flamme juste avant le service.',
      ar: 'كريمة الفانيليا المحضرة منزلياً بطبقة سكر مكرمل مقرمشة.',
      en: 'Velvety vanilla custard finished with a crisp caramelized sugar crust.',
    },
    price: '40 DH',
    image: '/images/milkshake-choco.jpg',
  },
  {
    id: 'fondant-chocolat',
    category: 'desserts',
    name: { fr: 'Fondant au Chocolat', ar: 'فوندان بالشوكولاتة', en: 'Warm Chocolate Fondant' },
    description: {
      fr: 'Cœur coulant au chocolat noir servi tiède, idéal pour conclure le repas.',
      ar: 'كيك شوكولاتة دافئ بقلب سائل غني، مثالي لختام الوجبة.',
      en: 'Warm molten dark chocolate cake served fresh from the oven.',
    },
    price: '60 DH',
    image: '/images/milkshake-choco.jpg',
  },
];
