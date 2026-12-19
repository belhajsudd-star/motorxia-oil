export type Language = 'fr' | 'ar';

export type ViewId =
  | 'accueil'
  | 'catalogue'
  | 'produit'
  | 'scanner'
  | 'demande'
  | 'about'
  | 'contact';

export type CategoryId =
  | 'huiles-moteur'
  | 'huiles-boite'
  | 'graisses'
  | 'refroidissement'
  | 'atf';

export interface Product {
  id: string;
  barcode: string;
  name: string;
  category: CategoryId;
  viscosity: string;
  baseFr: string;
  baseAr: string;
  typeLabelFr: string;
  typeLabelAr: string;
  typeFilters: Array<'Essence' | 'Diesel' | 'Transmission' | 'Graisse' | 'Refroidissement'>;
  sizes: string[];
  priceRange: string;
  norms: string;
  accentHex: '#FF6B00' | '#E31E24';
  packagingStyle: 'canister' | 'bottle' | 'pail';
  descriptionFr: {
    protection: string;
    performance: string;
    usage: string;
  };
  descriptionAr: {
    protection: string;
    performance: string;
    usage: string;
  };
}

export interface CategoryItem {
  id: CategoryId;
  titleFr: string;
  titleAr: string;
  subtitleFr: string;
  subtitleAr: string;
}

export interface PillarItem {
  index: string;
  titleFr: string;
  titleAr: string;
  descFr: string;
  descAr: string;
}

export interface BrochureFeature {
  id: string;
  side: 'left' | 'right';
  icon: 'factory' | 'rig' | 'gauge' | 'globe' | 'badge' | 'droplet' | 'headset' | 'microscope';
  textFr: string;
  textAr: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'sae40',
    barcode: '6111234500407',
    name: 'MOTORXIA OIL HD40 CH-4/SJ',
    category: 'huiles-moteur',
    viscosity: 'SAE 40',
    baseFr: 'Synthétique',
    baseAr: 'تخليقي بالكامل',
    typeLabelFr: 'Diesel Lourds & Stationnaires',
    typeLabelAr: 'ديزل ثقيل ومحركات ثابتة',
    typeFilters: ['Diesel'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'API CF/SF · MIL-L-2104E · MTU TYPE 1 · ACEA E2-96/A3/B3 · CAT TO-2 · ALLISON C-4 · MB 228.2 · MAN 270',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: 'Huile moteur monograde développée pour la lubrification des véhicules utilitaires lourds (transport général, terrassement, carrières, construction) et moteurs diesel stationnaires.',
      performance: 'Spécialement conçue pour les moteurs diesel à aspiration naturelle et turbo légèrement suralimentés conformes à la norme API CH-4.',
      usage: "Formulée pour des conditions d'utilisation modérées à sévères selon le niveau de soufre du carburant diesel et la fréquence des vidanges."
    },
    descriptionAr: {
      protection: 'زيت محرك أحادي الدرجة مطور لتشحيم المركبات النفعية الثقيلة (النقل العام، أشغال الحفر، المقالع، البناء) ومحركات الديزل الثابتة.',
      performance: 'مصمم خصيصاً لمحركات الديزل ذات السحب الطبيعي والتيربو الخفيف المطابقة لمعيار API CH-4.',
      usage: 'مناسب لظروف التشغيل المتوسطة إلى الشديدة حسب نسبة الكبريت في وقود الديزل ووتيرة تغيير الزيت.'
    }
  },
  {
    id: '5w40-prime',
    barcode: '6111234505400',
    name: 'MOTORXIA PRIME 5W-40',
    category: 'huiles-moteur',
    viscosity: '5W-40',
    baseFr: 'Synthétique · Prime Engine Oil',
    baseAr: 'تخليقي بالكامل · Prime Engine Oil',
    typeLabelFr: 'Essence & Diesel',
    typeLabelAr: 'بنزين وديزل',
    typeFilters: ['Essence', 'Diesel'],
    sizes: ['1L', '4L', '5L'],
    priceRange: '105 - 440 MAD',
    norms: 'API SP / SN / SL / SM · ACEA · OEM · JASO',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: 'Formulation Prime à base d’huiles de base et d’additifs de premier choix contre l’usure extrême.',
      performance: 'Stabilité thermique élevée pour moteurs routiers et tout-terrain (Off-Road) sous fortes sollicitations.',
      usage: 'Adapté aux motorisations modernes Essence et Diesel exigeant les grades API SP / SN.'
    },
    descriptionAr: {
      protection: 'تركيبة Prime من أفضل الزيوت الأساسية والإضافات لحماية فائقة ضد التآكل.',
      performance: 'ثبات حراري عالٍ لمحركات السيارات الطرقية والوعرة (Off-Road) تحت الضغط الشديد.',
      usage: 'مناسب لمحركات البنزين والديزل الحديثة التي تتطلب معايير API SP / SN.'
    }
  },
  {
    id: '10w50',
    barcode: '6111234510506',
    name: 'MOTORXIA 10W-50',
    category: 'huiles-moteur',
    viscosity: '10W-50',
    baseFr: 'Protection Renforcée · Haute Température',
    baseAr: 'حماية معززة · درجات الحرارة العالية',
    typeLabelFr: 'Essence & Sport / Off-Road',
    typeLabelAr: 'بنزين وطرق وعرة',
    typeFilters: ['Essence', 'Diesel'],
    sizes: ['1L', '4L', '5L'],
    priceRange: '115 - 470 MAD',
    norms: 'API SN · JASO MA2',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: 'Film d’huile renforcé conçu pour résister aux températures extrêmes et aux régimes soutenus.',
      performance: 'Maintien optimal de la pression d’huile en conditions sévères, route et tout-terrain.',
      usage: 'Recommandé pour moteurs sollicités, SUV, véhicules tout-terrain et climats chauds.'
    },
    descriptionAr: {
      protection: 'طبقة زيت معززة مقاومة للحرارة القصوى والسرعات العالية.',
      performance: 'حفاظ مثالي على ضغط الزيت في الظروف الصعبة والطرق الوعرة.',
      usage: 'موصى به للمحركات القوية وسيارات الدفع الرباعي والأجواء الحارة.'
    }
  },
  {
    id: '5w30',
    barcode: '6111234505301',
    name: 'MOTORXIA OIL 5W-30 API SP ACEA C2/C3',
    category: 'huiles-moteur',
    viscosity: '5W-30',
    baseFr: 'Semi-Synthétique',
    baseAr: 'نصف تخليقي',
    typeLabelFr: 'Essence & Gasoil (Pot catalytique)',
    typeLabelAr: 'بنزين وديزل (مع محول حفاز)',
    typeFilters: ['Essence', 'Diesel'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'API SP ACEA C2/C3 · MB 229.31/229.51/229.52 · BMW LL 04 · DEXOS 2 · Renault RN0700/RN0710 · VW 504 00/507 00',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: "Formulée et mélangée à partir d'huiles de base vierges pour offrir une protection maximale aux véhicules de tourisme, y compris les moteurs haute performance à faibles émissions et catalyseurs.",
      performance: "Économie de carburant optimale et réponse aux exigences de vidanges prolongées pour les moteurs de dernière génération dépassant API SM/CF.",
      usage: "Compatible avec tous les véhicules fonctionnant à l'essence sans plomb et gasoil équipés d'un pot catalytique."
    },
    descriptionAr: {
      protection: 'تركيبة عالية التقنية من زيوت أساس بكر لتوفير حماية قصوى لسيارات الركاب، بما فيها المحركات عالية الأداء ذات الانبعاثات المنخفضة والمزودة بمحول حفاز.',
      performance: 'اقتصاد مثالي في استهلاك الوقود وتلبية متطلبات فترات تغيير الزيت الممتدة لمحركات الجيل الحديث المتجاوزة لمعيار API SM/CF.',
      usage: 'متوافق مع جميع المركبات التي تعمل بالبنزين الخالي من الرصاص والديزل المزودة بمحول حفاز.'
    }
  },
  {
    id: '10w40',
    barcode: '6111234510407',
    name: 'MOTORXIA OIL 10W-40 API SN/CF ACEA C3',
    category: 'huiles-moteur',
    viscosity: '10W-40',
    baseFr: 'Synthétique',
    baseAr: 'تخليقي بالكامل',
    typeLabelFr: 'Essence & Gasoil (Pot catalytique)',
    typeLabelAr: 'بنزين وديزل (مع محول حفاز)',
    typeFilters: ['Essence', 'Diesel'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'API SN PLUS · MB 229.31/229.51/229.52 · BMW LL 04 · DEXOS 2 · Renault RN0700/RN0710 · VW 504 00/507 00',
    accentHex: '#E31E24',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: "Huile moteur essence de haute technologie conçue pour offrir une protection maximale aux véhicules de tourisme récents, y compris les moteurs haute performance à faibles émissions et catalyseurs.",
      performance: "Assure une économie de carburant optimale et répond aux exigences de vidanges prolongées avec des performances supérieures à API SN.",
      usage: "Compatible avec tous les véhicules fonctionnant à l'essence sans plomb et gasoil équipés d'un pot catalytique."
    },
    descriptionAr: {
      protection: 'زيت محرك تخليقي عالي التقنية مصمم لتوفير حماية قصوى لسيارات الركاب الحديثة، بما فيها المحركات عالية الأداء ذات الانبعاثات المنخفضة والمحول الحفاز.',
      performance: 'يضمن اقتصاداً مثالياً في استهلاك الوقود ويلبي متطلبات فترات التغيير الممتدة بأداء يفوق معيار API SN.',
      usage: 'متوافق مع جميع المركبات التي تعمل بالبنزين الخالي من الرصاص والديزل المزودة بمحول حفاز.'
    }
  },
  {
    id: '15w40',
    barcode: '6111234515402',
    name: 'MOTORXIA OIL 15W-40 CH-4/SJ',
    category: 'huiles-moteur',
    viscosity: '15W-40',
    baseFr: 'Synthétique',
    baseAr: 'تخليقي بالكامل',
    typeLabelFr: 'Diesel Haute Performance',
    typeLabelAr: 'ديزل عالي الأداء',
    typeFilters: ['Diesel'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'API CF-4/SJ · MB 228.2 · Cummins CES 20075/20074/73 · ACEA E2, A3/B3 · Renault RLD-2 · Mack EO/K2 · MTU TYPE 2 · MAN M3275-1 · VOLVO VDS',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: "Développée à partir d'huiles de base vierges en grade stable au cisaillement, répondant aux exigences élevées des flottes et des moteurs diesel longue durée.",
      performance: 'Huile moteur diesel haute performance à vidange prolongée, conforme aux dernières normes API CH-4.',
      usage: 'Idéale pour les camions diesel modernes longue distance fonctionnant selon des normes à faibles émissions et des intervalles de vidange prolongés.'
    },
    descriptionAr: {
      protection: 'مطور من زيوت أساس بكر بدرجة لزوجة ثابتة ضد القص، ويلبي المتطلبات العالية لأساطيل النقل ومحركات الديزل طويلة العمر.',
      performance: 'زيت محرك ديزل عالي الأداء بفترات تغيير ممتدة، مطابق لأحدث معايير API CH-4.',
      usage: 'مثالي لشاحنات الديزل الحديثة للمسافات الطويلة العاملة بمعايير انبعاثات منخفضة وفترات تغيير زيت طويلة.'
    }
  },
  {
    id: 'hd50',
    barcode: '6111234500506',
    name: 'MOTORXIA OIL HD50 CH-4/SJ',
    category: 'huiles-moteur',
    viscosity: 'SAE 50',
    baseFr: 'Semi-Synthétique',
    baseAr: 'نصف تخليقي',
    typeLabelFr: 'Diesel (Voitures & Camions)',
    typeLabelAr: 'ديزل (سيارات وشاحنات)',
    typeFilters: ['Diesel'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'API CF/SF · MIL-L-2104E · MTU TYPE 1 · ACEA E2-96/A3/B3 · CAT TO-2 · ALLISON C-4 · MB 228.2 · MAN 270',
    accentHex: '#E31E24',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: 'Huile moteur monograde adaptée aux moteurs diesel, offrant une lubrification fiable et économique.',
      performance: 'Répond aux standards API CF/SF, MIL-L-2104E et ACEA E2-96/A3/B3 avec des intervalles de vidange standards.',
      usage: 'Développée pour les voitures anciennes, les camions légers et certains moteurs de camions lourds.'
    },
    descriptionAr: {
      protection: 'زيت محرك أحادي الدرجة مناسب لمحركات الديزل، يوفر تشحيماً موثوقاً واقتصادياً.',
      performance: 'يطابق معايير API CF/SF وMIL-L-2104E وACEA E2-96/A3/B3 مع فترات تغيير زيت قياسية.',
      usage: 'مطور للسيارات القديمة والشاحنات الخفيفة وبعض محركات الشاحنات الثقيلة.'
    }
  },
  {
    id: '20w50',
    barcode: '6111234520505',
    name: 'MOTORXIA OIL 20W-50 CH-4/SJ',
    category: 'huiles-moteur',
    viscosity: '20W-50',
    baseFr: 'Minérale',
    baseAr: 'معدني',
    typeLabelFr: 'Diesel Lourds & Anciens/Modernes',
    typeLabelAr: 'ديزل ثقيل ومحركات قديمة وحديثة',
    typeFilters: ['Diesel', 'Essence'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'API CH-4/SJ · MB 228.3 · Caterpillar ECF-2 · Volvo VDS-2 · Cummins CES 20076/20077/78 · ACEA E7, A3/B3/B4 · Deutz DQC III-10 · Renault RLD-2 · Mack EO-N · MTU TYPE 2 · MAN M3275-1',
    accentHex: '#E31E24',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: "Développée à partir d'huiles de base vierges, elle offre une protection maximale pour les moteurs diesel lourds, y compris les moteurs à faibles émissions et haute performance.",
      performance: "Huile diesel moderne répondant et dépassant la norme API CH-4, avec une viscosité stable au cisaillement.",
      usage: "Convient à toutes les conditions de conduite et est compatible avec les moteurs diesel anciens et modernes."
    },
    descriptionAr: {
      protection: 'مطور من زيوت أساس بكر لتوفير حماية قصوى لمحركات الديزل الثقيلة، بما فيها المحركات ذات الانبعاثات المنخفضة والأداء العالي.',
      performance: 'زيت ديزل حديث يفي ويتجاوز معيار API CH-4 مع ثبات عالٍ للزوجة ضد القص.',
      usage: 'مناسب لجميع ظروف القيادة ومتوافق مع محركات الديزل القديمة والحديثة.'
    }
  },
  {
    id: 'atf',
    barcode: '6111234500018',
    name: 'MOTORXIA ATF DEX-VI',
    category: 'atf',
    viscosity: 'ATF',
    baseFr: 'Synthétique / Semi-Synthétique',
    baseAr: 'تخليقي / نصف تخليقي',
    typeLabelFr: 'Transmission Automatique',
    typeLabelAr: 'ناقل الحركة الأوتوماتيكي',
    typeFilters: ['Transmission'],
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'DEX VI · DEX III · DEX II · Hydra-Matic',
    accentHex: '#E31E24',
    packagingStyle: 'bottle',
    descriptionFr: {
      protection: "Fluide à faible viscosité et très stable offrant une meilleure stabilité à l'oxydation et à la chaleur ainsi qu'une réduction des vibrations.",
      performance: "Changements de vitesse plus doux, meilleure économie de carburant et intervalles de vidange prolongés (souvent « à vie »).",
      usage: "Spécification actuelle pour la plupart des véhicules de 2006 et plus récents (y compris Hydra-Matic). Rétrocompatible Dexron-III (H), III, IIE (consulter le manuel du véhicule)."
    },
    descriptionAr: {
      protection: 'سائل منخفض اللزوجة ومستقر جداً يوفر ثباتاً أفضل ضد الأكسدة والحرارة مع تقليل الاهتزازات.',
      performance: 'تغييرات سرعة أكثر سلاسة، اقتصاد أفضل في الوقود وفترات تغيير زيت ممتدة.',
      usage: 'المواصفة الحالية لمعظم المركبات منذ 2006 فما فوق (بما فيها Hydra-Matic)، ومتوافق عكسياً مع Dexron-III وIIE (يُنصح بمراجعة دليل المركبة).'
    }
  },
  {
    id: 'graisse',
    barcode: '6111234500025',
    name: 'MOTORXIA CALCIUM GREASE MP3',
    category: 'graisses',
    viscosity: 'NLGI 2',
    baseFr: 'Semi-Synthétique / Minérale · Savon de Calcium',
    baseAr: 'نصف تخليقي / معدني · صابون الكالسيوم',
    typeLabelFr: 'Multi-Usages (Environnements Humides)',
    typeLabelAr: 'متعدد الاستخدامات (بيئات رطبة)',
    typeFilters: ['Graisse'],
    sizes: ['500g', '1Kg', '5Kg', '15Kg', '180Kg'],
    priceRange: 'Prix sur demande',
    norms: 'NLGI 000 · 00 · 0 · 1 · 2 · 3',
    accentHex: '#FF6B00',
    packagingStyle: 'pail',
    descriptionFr: {
      protection: "Graisse multi-usage à base de savon de calcium de haute qualité offrant une bonne résistance à l'eau.",
      performance: 'Assure une lubrification fiable et durable en environnements humides et à température modérée.',
      usage: 'Conçue pour les applications de lubrification générale en milieux humides et température modérée.'
    },
    descriptionAr: {
      protection: 'شحم متعدد الاستخدامات يعتمد على صابون الكالسيوم عالي الجودة بمقاومة جيدة للماء.',
      performance: 'يوفر تشحيماً موثوقاً ومستقراً في البيئات الرطبة ودرجات الحرارة المعتدلة.',
      usage: 'مصمم لتطبيقات التشحيم العامة في البيئات الرطبة والحرارة المعتدلة.'
    }
  },
  {
    id: 'graisse-ep3',
    barcode: '6111234500032',
    name: 'MOTORXIA CALCIUM GREASE EP3',
    category: 'graisses',
    viscosity: 'EP3',
    baseFr: 'Synthétique · Additifs EP3',
    baseAr: 'تخليقي بالكامل · إضافات EP3',
    typeLabelFr: 'Charge Élevée & Anti-Usure',
    typeLabelAr: 'حمولة عالية وحماية ضد التآكل',
    typeFilters: ['Graisse'],
    sizes: ['500g', '1Kg', '5Kg', '15Kg', '180Kg'],
    priceRange: 'Prix sur demande',
    norms: 'EP3 · NLGI 000 · 00 · 0 · 1 · 2 · 3',
    accentHex: '#E31E24',
    packagingStyle: 'pail',
    descriptionFr: {
      protection: "Formulée avec un savon de calcium de haute qualité et des additifs (EP3) offrant une bonne résistance à l'eau et une capacité de charge élevée.",
      performance: 'Protection renforcée contre l’usure sous fortes charges mécaniques.',
      usage: 'Adaptée aux applications générales en environnements humides et à température modérée nécessitant une protection anti-usure renforcée.'
    },
    descriptionAr: {
      protection: 'مصنوع من صابون الكالسيوم عالي الجودة وإضافات الضغط العالي (EP3) بمقاومة جيدة للماء وقدرة تحمل عالية للحمولة.',
      performance: 'حماية معززة ضد التآكل تحت الأحمال الميكانيكية العالية.',
      usage: 'مناسب للتطبيقات العامة في البيئات الرطبة ودرجات الحرارة المعتدلة التي تتطلب حماية معززة ضد التآكل.'
    }
  },
  {
    id: 'graisse-ep2',
    barcode: '6111234500049',
    name: 'MOTORXIA CALCIUM GREASE EP2',
    category: 'graisses',
    viscosity: 'EP2',
    baseFr: 'Savon de Calcium · Additifs EP2',
    baseAr: 'صابون الكالسيوم · إضافات EP2',
    typeLabelFr: 'Multi-Usages Extrême Pression',
    typeLabelAr: 'متعدد الاستخدامات للضغط العالي',
    typeFilters: ['Graisse'],
    sizes: ['500g', '1Kg', '5Kg', '15Kg', '180Kg'],
    priceRange: 'Prix sur demande',
    norms: 'EP2 · NLGI 000 · 00 · 0 · 1 · 2 · 3',
    accentHex: '#E31E24',
    packagingStyle: 'pail',
    descriptionFr: {
      protection: "Graisse multi-usage lisse de type beurre, formulée avec un savon de calcium de haute qualité et des additifs extrême pression (EP2).",
      performance: "Offre une bonne résistance à l'eau et une capacité de charge améliorée contre l'usure.",
      usage: "Adaptée à la lubrification générale en environnements humides et à température modérée où une protection supplémentaire contre l'usure est requise."
    },
    descriptionAr: {
      protection: 'شحم متعدد الاستخدامات ناعم بقوام الزبدة، مصنوع من صابون الكالسيوم عالي الجودة وإضافات الضغط العالي (EP2).',
      performance: 'يوفر مقاومة جيدة للماء وقدرة تحمل محسنة للحمولة وحماية إضافية ضد التآكل.',
      usage: 'مناسب للتشحيم العام في البيئات الرطبة ودرجات الحرارة المعتدلة التي تتطلب حماية إضافية ضد التآكل.'
    }
  },
  {
    id: '10w40-200l',
    barcode: '6111234510414',
    name: 'MOTORXIA OIL 10W-40 — Fût 200L',
    category: 'huiles-moteur',
    viscosity: '10W-40',
    baseFr: 'Synthétique · Format Industriel 200L',
    baseAr: 'تخليقي بالكامل · برميل صناعي 200 لتر',
    typeLabelFr: 'Essence & Gasoil (Flottes & Garages)',
    typeLabelAr: 'بنزين وديزل (الأساطيل والورش)',
    typeFilters: ['Essence', 'Diesel'],
    sizes: ['200L'],
    priceRange: 'Prix sur demande',
    norms: 'API SN PLUS · MB 229.31/229.51/229.52 · BMW LL 04 · DEXOS 2 · Renault RN0700/RN0710 · VW 504 00/507 00',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: 'Huile moteur de haute technologie en fût 200L offrant une protection maximale aux moteurs à faibles émissions et véhicules équipés de catalyseurs.',
      performance: 'Assure une économie de carburant optimale et des intervalles de vidange prolongés, dépassant la norme API SN.',
      usage: "Format professionnel pour garages, ateliers et flottes. Compatible essence sans plomb et gasoil équipés d'un pot catalytique."
    },
    descriptionAr: {
      protection: 'زيت محرك عالي التقنية في برميل 200 لتر يوفر حماية قصوى للمحركات ذات الانبعاثات المنخفضة والمحول الحفاز.',
      performance: 'يضمن اقتصاداً مثالياً في الوقود وفترات تغيير ممتدة بأداء يفوق معيار API SN.',
      usage: 'حجم مهني للورش وأساطيل النقل، متوافق مع البنزين الخالي من الرصاص والديزل المزود بمحول حفاز.'
    }
  },
  {
    id: 'hydraulics-iso-vg',
    barcode: '6111234500681',
    name: 'MOTORXIA HYDRAULICS ISO VG',
    category: 'huiles-boite',
    viscosity: 'ISO VG',
    baseFr: 'Fluide Hydraulique Industriel',
    baseAr: 'سائل هيدروليكي صناعي',
    typeLabelFr: 'Systèmes Hydrauliques & Équipements Mobiles',
    typeLabelAr: 'الأنظمة الهيدروليكية والمعدات المتحركة',
    typeFilters: ['Transmission'],
    sizes: ['20L', '25L', '200L'],
    priceRange: 'Prix sur demande',
    norms: 'Anti-Usure · Anti-Corrosion · Haute Pression',
    accentHex: '#FF6B00',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: "Gamme de fluides hydrauliques de haute qualité offrant une excellente protection contre l'usure dans les pompes et composants hydrauliques actifs.",
      performance: "Contient des inhibiteurs protégeant le système hydraulique contre la corrosion et les effets de l'eau, assurant une longue durée de vie du fluide.",
      usage: 'Conçue pour les systèmes hydrauliques industriels à haute pression et les équipements mobiles.'
    },
    descriptionAr: {
      protection: 'سلسلة سوائل هيدروليكية عالية الجودة توفر حماية ممتازة ضد التآكل في المضخات والمكونات الهيدروليكية.',
      performance: 'تحتوي على مثبطات تحمي النظام الهيدروليكي من التآكل وتأثير الماء وتضمن عمراً طويلاً للسائل.',
      usage: 'مصممة للأنظمة الهيدروليكية الصناعية عالية الضغط والمعدات المتحركة.'
    }
  },
  {
    id: '80w90',
    barcode: '6111234580903',
    name: 'MOTORXIA 80W-90',
    category: 'huiles-boite',
    viscosity: '80W-90',
    baseFr: 'Huile Boîte & Pont',
    baseAr: 'زيت علبة السرعة',
    typeLabelFr: 'Transmission Manuelle',
    typeLabelAr: 'ناقل حركة يدوي',
    typeFilters: ['Transmission'],
    sizes: ['1L', '5L'],
    priceRange: '75 - 320 MAD',
    norms: 'API GL-5 · EP',
    accentHex: '#FF6B00',
    packagingStyle: 'bottle',
    descriptionFr: {
      protection: 'Additivation extrême pression protégeant les dentures hypoïdes sous forte contrainte.',
      performance: 'Passage fluide des vitesses et silence de fonctionnement du différentiel.',
      usage: 'Pour boîtes de vitesses manuelles et ponts arrière de voitures et poids lourds.'
    },
    descriptionAr: {
      protection: 'إضافات مقاومة للضغط العالي تحمي التروس من التلف والاحتكاك.',
      performance: 'تبديل سلس للسرعات وأداء هادئ للمحور التفاضلي.',
      usage: 'لعلب السرعة اليدوية والمحاور الخلفية للسيارات والشاحنات.'
    }
  },
  {
    id: 'coolant',
    barcode: '6111234500254',
    name: 'MOTORXIA Liquide -25°C',
    category: 'refroidissement',
    viscosity: 'Prêt à l’emploi',
    baseFr: 'Liquide Refroidissement',
    baseAr: 'سائل التبريد',
    typeLabelFr: 'Protection Radiateur',
    typeLabelAr: 'حماية المبرد',
    typeFilters: ['Refroidissement'],
    sizes: ['1L', '5L'],
    priceRange: '30 - 115 MAD',
    norms: 'Anti-Corrosion · -25°C / +110°C',
    accentHex: '#E31E24',
    packagingStyle: 'canister',
    descriptionFr: {
      protection: 'Protège le radiateur, la pompe à eau et la culasse contre l’entartrage et la rouille.',
      performance: 'Échange thermique optimal empêchant la surchauffe en été.',
      usage: 'Compatible avec tous les circuits de refroidissement aluminium et fonte.'
    },
    descriptionAr: {
      protection: 'يحمي المبرد ومضخة الماء ورأس المحرك من الصدأ والترسبات الكلسية.',
      performance: 'تبادل حراري مثالي يمنع ارتفاع حرارة المحرك في الصيف.',
      usage: 'متوافق مع جميع أنظمة التبريد المصنوعة من الألمنيوم والحديد.'
    }
  }
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'huiles-moteur',
    titleFr: 'Huiles Moteur',
    titleAr: 'زيوت المحرك',
    subtitleFr: '5W-30 · 10W-40 · 15W-40 · 20W-50',
    subtitleAr: '5W-30 · 10W-40 · 15W-40 · 20W-50'
  },
  {
    id: 'huiles-boite',
    titleFr: 'Huiles Boîte',
    titleAr: 'زيوت علبة السرعة',
    subtitleFr: 'Transmissions manuelles & ponts',
    subtitleAr: 'ناقل الحركة اليدوي والمحاور'
  },
  {
    id: 'graisses',
    titleFr: 'Graisses',
    titleAr: 'الشحوم الصناعية',
    subtitleFr: '1Kg / 5Kg Haute Pression',
    subtitleAr: '1 كغ / 5 كغ للضغط العالي'
  },
  {
    id: 'refroidissement',
    titleFr: 'Liquide Refroidissement',
    titleAr: 'سائل التبريد',
    subtitleFr: 'Protection anti-surchauffe',
    subtitleAr: 'حماية من الحرارة والصدأ'
  },
  {
    id: 'atf',
    titleFr: 'ATF',
    titleAr: 'زيت ATF الأوتوماتيكي',
    subtitleFr: 'Transmission automatique 1L',
    subtitleAr: 'علب السرعة الأوتوماتيكية 1 لتر'
  }
];

export const PILLARS: PillarItem[] = [
  {
    index: '01.',
    titleFr: 'Qualité',
    titleAr: 'الجودة',
    descFr: 'Formulations contrôlées conformes aux exigences API SN, ACEA et constructeurs.',
    descAr: 'تركيبات مراقبة مطابقة لمعايير API SN و ACEA الدولية.'
  },
  {
    index: '02.',
    titleFr: 'Protection',
    titleAr: 'الحماية',
    descFr: 'Réduction immédiate de l’usure, des dépôts et de l’oxydation interne.',
    descAr: 'تقليل فوري للتآكل والترسبات والأكسدة داخل المحرك.'
  },
  {
    index: '03.',
    titleFr: 'Performance',
    titleAr: 'الأداء',
    descFr: 'Viscosité stable du démarrage à froid jusqu’aux trajets intensifs.',
    descAr: 'لزوجة ثابتة من التشغيل البارد إلى ظروف القيادة الشاقة.'
  },
  {
    index: '04.',
    titleFr: 'Made in Morocco',
    titleAr: 'صنع في المغرب',
    descFr: 'Production et embouteillage à Tikiouine, Agadir avec traçabilité complète.',
    descAr: 'إنتاج وتعبئة في تيكيوين، أكادير مع تتبع كامل للجودة.'
  }
];

export const BROCHURE_FEATURES: BrochureFeature[] = [
  {
    id: 'in-house',
    side: 'left',
    icon: 'factory',
    textFr: 'Processus complet en interne, de la matière première au produit fini.',
    textAr: 'تتم العملية الإنتاجية بالكامل داخل وحدتنا، من المواد الخام إلى المنتج النهائي.'
  },
  {
    id: 'raw-materials',
    side: 'right',
    icon: 'rig',
    textFr: 'Utilisation garantie des meilleures matières premières, huiles de base et additifs.',
    textAr: 'استخدام مضمون لأفضل المواد الخام والزيوت الأساسية والإضافات.'
  },
  {
    id: 'constant-quality',
    side: 'left',
    icon: 'gauge',
    textFr: 'Qualité constante contrôlée sur chaque lot.',
    textAr: 'جودة ثابتة ومراقبة بدقة في كل دفعة إنتاج.'
  },
  {
    id: 'export-74',
    side: 'right',
    icon: 'globe',
    textFr: 'Standards d’exportation internationale (+74 pays dans le monde).',
    textAr: 'معايير تصدير دولية معتمدة لأكثر من 74 دولة حول العالم.'
  },
  {
    id: 'intl-specs',
    side: 'left',
    icon: 'badge',
    textFr: 'API, OEM, ACEA, JASO — Toutes spécifications internationales.',
    textAr: 'مطابق لجميع المواصفات الدولية: API، OEM، ACEA، JASO.'
  },
  {
    id: 'wide-range',
    side: 'right',
    icon: 'droplet',
    textFr: 'Large gamme de produits pour véhicules routiers et tout-terrain (Off-Road).',
    textAr: 'تشكيلة واسعة من المنتجات للمركبات الطرقية ومركبات الطرق الوعرة.'
  },
  {
    id: 'after-sales',
    side: 'left',
    icon: 'headset',
    textFr: 'Support technique après-vente disponible pour nos clients.',
    textAr: 'دعم تقني وخدمة ما بعد البيع متاحة لعملائنا.'
  },
  {
    id: 'lab-rd',
    side: 'right',
    icon: 'microscope',
    textFr: 'Laboratoire & R&D de haut niveau pour accompagner nos clients.',
    textAr: 'مختبر متطور والبحث والتطوير لدعم عملائنا وشركائنا.'
  }
];

export const COPY = {
  fr: {
    navHome: 'Accueil',
    navProducts: 'Nos Produits',
    navRequest: 'Demande',
    navAbout: 'À Propos',
    navContact: 'Contact',
    navScanner: 'Scanner',
    heroLocation: 'Tikiouine · Agadir · Maroc',
    heroTitle: 'La puissance qui protège votre moteur',
    heroTitleStart: 'La puissance qui',
    heroTitleAccent: 'protège',
    heroTitleEnd: 'votre moteur.',
    heroLead: 'Huiles moteur haute performance pour véhicules routiers et tout-terrain. Qualité internationale, protection maximale.',
    trust1: 'Qualité Constante',
    trust2: 'Export 74+ Pays',
    trust3: 'Normes API · ACEA · JASO',
    popKicker: 'Nos Huiles Moteur',
    popTitle: 'Nos Viscosités Populaires',
    popSub: 'Des formulations testées pour tous vos moteurs, en toutes conditions.',
    popViewAll: 'Voir tous les produits',
    discoverBtn: 'Découvrir',
    btnProducts: 'Nos Produits',
    btnScanner: 'Scanner Code Barre',
    btnRequest: 'Demande de Produits',
    catKicker: 'Gamme Complète',
    catTitle: 'Catégories de Produits',
    viewAll: 'Tout voir',
    whyKicker: 'Standards Industriels',
    whyTitle: 'Pourquoi MOTORXIA OIL',
    catalogKicker: 'Catalogue Officiel',
    catalogTitle: 'Nos Produits',
    filterViscosity: 'Viscosité',
    filterType: 'Type',
    filterCategory: 'Catégorie',
    allLabel: 'Tous',
    addCart: 'Ajouter au panier de demande',
    viewProduct: 'Fiche produit',
    backCatalog: 'Retour au catalogue',
    viscosityLabel: 'Viscosité',
    typeLabel: 'Type',
    normsLabel: 'Normes',
    barcodeLabel: 'Code Barre',
    sizeLabel: 'Contenance',
    descProtection: 'Protection moteur',
    descPerformance: 'Performance',
    descUsage: 'Utilisation',
    scannerKicker: 'Reconnaissance Instantanée',
    scannerTitle: 'Scanner Code Barre',
    scannerDesc: 'Ouvrez la caméra de votre téléphone pour scanner le code-barres d’un bidon MOTORXIA OIL ou saisissez le numéro manuellement.',
    startCamera: 'Ouvrir la caméra',
    stopCamera: 'Arrêter la caméra',
    cameraIdle: 'Caméra prête. Appuyez sur "Ouvrir la caméra" pour démarrer le scan.',
    cameraError: 'Accès caméra refusé ou indisponible. Utilisez la saisie manuelle ci-contre.',
    manualTitle: 'Entrée manuelle du code-barres',
    manualPlaceholder: 'Ex: 6111234505301',
    searchCodeBtn: 'Rechercher',
    notFoundTitle: 'Produit non trouvé',
    notFoundHint: 'Aucun produit MOTORXIA ne correspond à ce code-barres.',
    quickTests: 'Codes-barres de test rapide',
    orderKicker: 'Traitement Direct',
    orderTitle: 'Demande de Produits',
    formName: 'Nom complet / Garage',
    formPhone: 'Téléphone',
    formCity: 'Ville',
    formProduct: 'Produit',
    formQty: 'Quantité',
    formMessage: 'Message',
    formSubmit: 'Envoyer la demande',
    cartTitle: 'Panier de demande',
    cartClear: 'Vider',
    cartEmpty: 'Aucun produit ajouté pour le moment.',
    cartHint: 'Les articles du panier sont inclus automatiquement avec votre demande.',
    orderSuccessTitle: 'Demande enregistrée',
    orderSuccessDesc: 'Votre demande de produits MOTORXIA OIL a bien été préparée avec vos articles sélectionnés.',
    newOrderBtn: 'Nouvelle demande',
    aboutKicker: 'Industrie Marocaine · Tikiouine, Agadir',
    aboutTitle: 'Qui Sommes-Nous',
    aboutHeading: 'Production & Bottling des huiles moteur au Maroc',
    aboutP1: 'Implantée dans la zone industrielle de Tikiouine à Agadir, l’unité MOTORXIA OIL assure la formulation, le mélange et l’embouteillage de lubrifiants automobiles et industriels répondant aux normes internationales.',
    aboutP2: 'Chaque lot suit un contrôle qualité rigoureux en laboratoire afin de garantir une protection fiable face aux températures élevées, aux longs trajets et aux exigences des professionnels de la mécanique.',
    aboutPoint1: 'Contrôle viscosité et additifs sur chaque lot de production',
    aboutPoint2: 'Conditionnements adaptés : 1L, 4L, 5L, 1Kg et 5Kg',
    aboutPoint3: 'Traçabilité unitaire par code-barres EAN-13',
    contactKicker: 'Siège & Unité de Production',
    contactTitle: 'Contact & Localisation',
    addressLabel: 'Adresse',
    addressValue: 'N°1207, Tikiouine, Agadir, Maroc',
    hoursLabel: 'Horaires',
    hoursValue: 'Lundi - Samedi : 08h30 - 18h30',
    contactNote: 'Visitez notre unité à Tikiouine ou soumettez votre besoin via le formulaire Demande de Produits.',
    footerDesc: 'Production et embouteillage de lubrifiants automobiles haute performance à Tikiouine, Agadir, Maroc.',
    cartLabel: 'Panier',
    toastAdded: 'ajouté au panier de demande'
  },
  ar: {
    navHome: 'الرئيسية',
    navProducts: 'منتجاتنا',
    navRequest: 'طلب المنتجات',
    navAbout: 'من نحن',
    navContact: 'اتصل بنا',
    navScanner: 'ماسح الكود',
    heroLocation: 'تيكيوين · أكادير · المغرب',
    heroTitle: 'القوة التي تحمي محركك',
    heroTitleStart: 'القوة التي',
    heroTitleAccent: 'تحمي',
    heroTitleEnd: 'محركك.',
    heroLead: 'زيوت محركات عالية الأداء للسيارات الطرقية ومركبات الطرق الوعرة. جودة دولية وحماية قصوى.',
    trust1: 'جودة ثابتة ومراقبة',
    trust2: 'تصدير لأكثر من 74 دولة',
    trust3: 'معايير API · ACEA · JASO',
    popKicker: 'زيوت المحركات',
    popTitle: 'اللزوجات الأكثر طلباً',
    popSub: 'تركيبات مختبرة لجميع المحركات وفي أصعب الظروف.',
    popViewAll: 'عرض جميع المنتجات',
    discoverBtn: 'اكتشف المنتج',
    btnProducts: 'منتجاتنا',
    btnScanner: 'مسح الكود بار',
    btnRequest: 'طلب المنتجات',
    catKicker: 'تشكيلة متكاملة',
    catTitle: 'فئات المنتجات',
    viewAll: 'عرض الكل',
    whyKicker: 'معايير صناعية دقيقة',
    whyTitle: 'لماذا MOTORXIA OIL',
    catalogKicker: 'الكتالوج الرسمي',
    catalogTitle: 'منتجاتنا',
    filterViscosity: 'اللزوجة',
    filterType: 'النوع',
    filterCategory: 'الفئة',
    allLabel: 'الكل',
    addCart: 'أضف إلى سلة الطلب',
    viewProduct: 'تفاصيل المنتج',
    backCatalog: 'العودة إلى الكتالوج',
    viscosityLabel: 'اللزوجة',
    typeLabel: 'النوع',
    normsLabel: 'المعايير',
    barcodeLabel: 'الكود بار',
    sizeLabel: 'الحجم',
    descProtection: 'حماية المحرك',
    descPerformance: 'الأداء',
    descUsage: 'الاستخدام',
    scannerKicker: 'تعرف فوري على المنتج',
    scannerTitle: 'ماسح الكود بار',
    scannerDesc: 'افتح كاميرا الهاتف لمسح الكود بار الموجود على عبوة MOTORXIA OIL أو أدخل الرقم يدوياً.',
    startCamera: 'فتح الكاميرا',
    stopCamera: 'إيقاف الكاميرا',
    cameraIdle: 'الكاميرا جاهزة. اضغط على "فتح الكاميرا" لبدء المسح.',
    cameraError: 'تعذر الوصول إلى الكاميرا. يمكنك استخدام الإدخال اليدوي جانبه.',
    manualTitle: 'إدخال يدوي للكود بار',
    manualPlaceholder: 'مثال: 6111234505301',
    searchCodeBtn: 'بحث',
    notFoundTitle: 'المنتج غير موجود',
    notFoundHint: 'لا يوجد منتج MOTORXIA مطابق لهذا الكود بار.',
    quickTests: 'أكواد بار للتجربة السريعة',
    orderKicker: 'معالجة مباشرة',
    orderTitle: 'طلب المنتجات',
    formName: 'الاسم الكامل / الورشة',
    formPhone: 'رقم الهاتف',
    formCity: 'المدينة',
    formProduct: 'المنتج',
    formQty: 'الكمية',
    formMessage: 'رسالة',
    formSubmit: 'إرسال الطلب',
    cartTitle: 'سلة الطلب',
    cartClear: 'إفراغ',
    cartEmpty: 'لم تتم إضافة أي منتجات بعد.',
    cartHint: 'يتم إرفاق المنتجات الموجودة في السلة تلقائياً مع طلبك.',
    orderSuccessTitle: 'تم تسجيل الطلب بنجاح',
    orderSuccessDesc: 'تم حفظ طلب منتجات MOTORXIA OIL الخاص بك مع قائمة المنتجات المختارة.',
    newOrderBtn: 'طلب جديد',
    aboutKicker: 'صناعة مغربية · تيكيوين، أكادير',
    aboutTitle: 'من نحن',
    aboutHeading: 'إنتاج وتعبئة زيوت المحركات في المغرب',
    aboutP1: 'انطلاقاً من المنطقة الصناعية تيكيوين بأكادير، تعمل وحدة MOTORXIA OIL على تركيب وتعبئة زيوت السيارات والمعدات الصناعية وفق معايير الجودة الدولية.',
    aboutP2: 'يخضع كل منتج لمراقبة مخبرية دقيقة لضمان حماية موثوقة ضد الحرارة العالية والرحلات الطويلة ومتطلبات مهنيي الميكانيك.',
    aboutPoint1: 'مراقبة اللزوجة والإضافات في كل دفعة إنتاج',
    aboutPoint2: 'أحجام متنوعة: 1 لتر، 4 لتر، 5 لتر، 1 كغ و5 كغ',
    aboutPoint3: 'تتبع دقيق لكل عبوة عبر الكود بار EAN-13',
    contactKicker: 'المقر ووحدة الإنتاج',
    contactTitle: 'التواصل والموقع',
    addressLabel: 'العنوان',
    addressValue: 'رقم 1207، تيكيوين، أكادير، المغرب',
    hoursLabel: 'ساعات العمل',
    hoursValue: 'الإثنين - السبت : 08:30 - 18:30',
    contactNote: 'يمكنكم زيارة وحدتنا في تيكيوين أو إرسال طلبكم عبر صفحة طلب المنتجات.',
    footerDesc: 'إنتاج وتعبئة زيوت السيارات عالية الأداء في تيكيوين، أكادير، المغرب.',
    cartLabel: 'السلة',
    toastAdded: 'تمت إضافته إلى سلة الطلب'
  }
};
