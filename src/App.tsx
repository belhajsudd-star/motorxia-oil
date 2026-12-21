import React, { useEffect, useMemo, useState } from 'react';
import Admin from './pages/Admin';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Car,
  CheckCircle2,
  Clock,
  Cog,
  Droplets,
  Factory,
  Gauge,
  Globe,
  Headphones,
  MapPin,
  Menu,
  Microscope,
  Minus,
  Plus,
  ScanBarcode,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import {
  BROCHURE_FEATURES,
  BrochureFeature,
  CATEGORIES,
  COPY,
  CategoryId,
  Language,
  PILLARS,
  PRODUCTS,
  Product,
  ViewId,
} from './data/motorxiaData';
import { BarcodeGraphic, ProductArtwork } from './components/ProductArtwork';
import { BarcodeScannerView } from './components/BarcodeScannerView';
import { HeroSlider } from './components/HeroSlider';

interface CartItem {
  id: string;
  name: string;
  size: string;
  qty: number;
}

interface SubmittedOrder {
  reference: string;
  name: string;
  phone: string;
  city: string;
  product: string;
  qty: number;
  message: string;
  items: CartItem[];
}

export default function App() {
  if (window.location.pathname === '/mrx-9k2x7-admin') return <Admin />;
  const [lang, setLang] = useState<Language>('fr');
  const [view, setView] = useState<ViewId>('accueil');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalog filters & card size selection
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viscosityFilter, setViscosityFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'ALL'>('ALL');
  const [cardSizes, setCardSizes] = useState<Record<string, string>>({});

  // Selected product for PDP
  const [selectedProductId, setSelectedProductId] = useState<string>('5w40-prime');
  const [selectedSize, setSelectedSize] = useState<string>('5L');

  // Demand cart persisted in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('motorxia_demand_cart');
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  // Order form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formProduct, setFormProduct] = useState(PRODUCTS[0].name);
  const [formQty, setFormQty] = useState(1);
  const [formMessage, setFormMessage] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('motorxia_demand_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const navigate = (nextView: ViewId) => {
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductPage = (product: Product) => {
    setSelectedProductId(product.id);
    setSelectedSize(product.sizes[product.sizes.length - 1]);
    navigate('produit');
  };

  const openCategoryInCatalog = (catId: CategoryId) => {
    setCategoryFilter(catId);
    setViscosityFilter('ALL');
    setTypeFilter('ALL');
    navigate('catalogue');
  };

  const addToCart = (product: Product, size?: string) => {
    const chosenSize = size || product.sizes[product.sizes.length - 1];
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.size === chosenSize);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === chosenSize ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { id: product.id, name: product.name, size: chosenSize, qty: 1 }];
    });
    showToast(`${product.name} (${chosenSize}) ${t.toastAdded}`);
  };

  const updateCartQty = (idx: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0],
    [selectedProductId]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.viscosity.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.norms.toLowerCase().includes(q);
      const matchV = viscosityFilter === 'ALL' || p.viscosity === viscosityFilter;
      const matchT =
        typeFilter === 'ALL' ||
        p.typeFilters.includes(typeFilter as Product['typeFilters'][number]);
      const matchC = categoryFilter === 'ALL' || p.category === categoryFilter;
      return matchQ && matchV && matchT && matchC;
    });
  }, [searchQuery, viscosityFilter, typeFilter, categoryFilter]);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reference = `MX-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: SubmittedOrder = {
      reference,
      name: formName.trim(),
      phone: formPhone.trim(),
      city: formCity.trim(),
      product: formProduct,
      qty: formQty,
      message: formMessage.trim(),
      items: [...cart],
    };

    try {
      const existing = JSON.parse(localStorage.getItem('motorxia_orders') || '[]') as SubmittedOrder[];
      localStorage.setItem('motorxia_orders', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors
    }

    setSubmittedOrder(record);
    setCart([]);
  };

  const resetOrderForm = () => {
    setSubmittedOrder(null);
    setFormName('');
    setFormPhone('');
    setFormCity('');
    setFormQty(1);
    setFormMessage('');
  };

  const handlePreselectProductRequest = (label: string) => {
    setFormProduct(selectedProduct.name);
    setFormMessage(label);
    setSubmittedOrder(null);
    navigate('demande');
  };

  const categoryIcon = (catId: CategoryId) => {
    switch (catId) {
      case 'huiles-moteur':
        return <Droplets className="w-5 h-5" />;
      case 'huiles-boite':
      case 'atf':
        return <Wrench className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  const brochureFeatureIcon = (icon: BrochureFeature['icon']) => {
    switch (icon) {
      case 'factory':
        return <Factory className="w-5 h-5" />;
      case 'rig':
        return <Cog className="w-5 h-5" />;
      case 'gauge':
        return <Gauge className="w-5 h-5" />;
      case 'globe':
        return <Globe className="w-5 h-5" />;
      case 'badge':
        return <BadgeCheck className="w-5 h-5" />;
      case 'droplet':
        return <Droplets className="w-5 h-5" />;
      case 'headset':
        return <Headphones className="w-5 h-5" />;
      case 'microscope':
        return <Microscope className="w-5 h-5" />;
    }
  };

  const featuredProducts = useMemo(
    () =>
      ['5w40-prime', '10w50', '5w30']
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      {/* Thin Black Top Bar */}
      <div className="bg-[#111111] text-white text-[12.5px] font-semibold tracking-[0.2px]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-[4%] py-[7px] flex items-center justify-center md:justify-between gap-4">
          <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-[#F7B500] shrink-0" />
            <span>
              {lang === 'ar'
                ? 'تيكيوين - أكادير - المغرب'
                : 'Tikiouine - Agadir - Maroc'}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-[#F7B500] whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === 'ar'
                ? 'الإثنين - السبت : 08:30 - 18:30'
                : 'Lun - Sam : 08h30 - 18h30'}
            </span>
          </span>

          <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
            <Truck className="w-3.5 h-3.5 text-[#F7B500] shrink-0" />
            <span>
              {lang === 'ar'
                ? 'توصيل لجميع أنحاء المغرب'
                : 'Livraison partout au Maroc'}
            </span>
          </span>
        </div>
      </div>

      {/* Sticky Glassmorphic Main Header */}
      <header className="sticky top-0 z-[100] bg-white/92 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)] border-0 text-[#111111]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-[4%] py-3 flex items-center justify-between gap-4">
          {/* Logo (Original Image Untouched) + Racing Typography Wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              navigate('accueil');
            }}
            className="inline-flex items-center gap-3 shrink-0 no-underline text-[#111111]"
          >
            <img
              src="/assets/motorxia/logo-nobg.png"
              alt="MOTORXIA OIL - Logo Original"
              referrerPolicy="no-referrer"
              className="h-[44px] md:h-[54px] w-auto object-contain shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.18)]"
            />
            <div dir="ltr" className="flex flex-col leading-[0.95]">
              <span className="motorxia-logo-name whitespace-nowrap">
                MOTOR<span className="motorxia-logo-xia">XIA</span>
              </span>
              <span className="motorxia-logo-sub whitespace-nowrap">
                <span className="motorxia-logo-oil">OIL</span>
                <span aria-hidden="true" className="text-[#f7b500] font-black">•</span>
                <span>زيت موتوركسيا</span>
              </span>
            </div>
          </a>

          {/* Primary Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {(
              [
                ['accueil', t.navHome],
                ['catalogue', t.navProducts],
                ['scanner', t.navScanner],
                ['about', t.navAbout],
                ['contact', t.navContact],
              ] as Array<[ViewId, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`relative py-1.5 text-[15px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  view === id
                    ? 'text-[#111111]'
                    : 'text-[#222222] hover:text-[#c98a00]'
                }`}
              >
                <span>{label}</span>
                {view === id && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#F7B500] rounded-full"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Header Actions (Black / Yellow / White Only) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('scanner')}
              className="hidden sm:inline-flex items-center gap-1.5 bg-white hover:bg-zinc-50 border border-[#e5e5e5] text-[#111111] px-3 py-2 rounded-[10px] font-bold text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <ScanBarcode className="w-4 h-4 text-[#111111] shrink-0" />
              <span className="hidden xl:inline">{t.navScanner}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('demande')}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-zinc-50 border border-[#e5e5e5] text-[#111111] px-2.5 sm:px-3 py-2 rounded-[10px] font-bold text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-[#111111] shrink-0" />
              <span className="hidden xl:inline">{t.cartLabel}</span>
              <span className="font-mono-num bg-[#111111] text-white text-[11px] px-[7px] py-[2px] rounded-full leading-none">
                {totalCartItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'))}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#111111] hover:bg-[#222222] text-white px-3.5 py-2.5 rounded-[10px] font-bold text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#F7B500] shrink-0" />
              <span>{lang === 'fr' ? 'العربية' : 'Français'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('demande')}
              className="inline-flex items-center gap-1.5 bg-[#F7B500] hover:bg-[#ffcc1a] text-[#111111] px-3.5 sm:px-5 py-2.5 rounded-[12px] font-extrabold text-[13px] sm:text-[14px] shadow-[0_8px_20px_rgba(247,181,0,0.4)] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span>{t.navRequest}</span>
              {lang === 'ar' ? (
                <ArrowLeft className="w-4 h-4 shrink-0" />
              ) : (
                <ArrowRight className="w-4 h-4 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#e5e5e5] bg-white text-[#111111] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-black/5 px-4 py-3 grid gap-2 shadow-lg">
            {(
              [
                ['accueil', t.navHome],
                ['catalogue', t.navProducts],
                ['scanner', t.navScanner],
                ['about', t.navAbout],
                ['contact', t.navContact],
                ['demande', t.navRequest],
              ] as Array<[ViewId, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`text-start px-3.5 py-2.5 rounded-[10px] text-sm font-bold cursor-pointer transition-colors ${
                  view === id
                    ? 'bg-[#F7B500] text-[#111111]'
                    : 'bg-zinc-100 text-[#111111] hover:bg-zinc-200'
                }`}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'));
                setMobileMenuOpen(false);
              }}
              className="md:hidden inline-flex items-center justify-center gap-2 bg-[#111111] text-white px-3.5 py-2.5 rounded-[10px] text-sm font-bold cursor-pointer mt-1"
            >
              <Globe className="w-4 h-4 text-[#F7B500]" />
              <span>{lang === 'fr' ? 'العربية' : 'Français'}</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Content Views */}
      <main className="flex-1">
        {/* 1. ACCUEIL */}
        {view === 'accueil' && (
          <>
            <HeroSlider
              lang={lang}
              onViewProduct={(product) => openProductPage(product)}
              onRequestQuote={(productName) => {
                setFormProduct(productName);
                setSubmittedOrder(null);
                navigate('demande');
              }}
              onOpenScanner={() => navigate('scanner')}
            />

            {/* NEW SECTION: Nos Viscosités Populaires (Clean White Studio Showcase) */}
            <section className="bg-white py-14 md:py-18 border-b border-zinc-200">
              <div className="max-w-[1200px] mx-auto px-4">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-extrabold tracking-widest text-[#D97706] uppercase">
                        {t.popKicker}
                      </span>
                      <span aria-hidden="true" className="w-8 h-[2px] bg-[#F59E0B]" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
                      {t.popTitle}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 max-w-xl">
                      {t.popSub}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('catalogue')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] hover:text-[#C2410C] cursor-pointer transition-colors"
                  >
                    <span>{t.popViewAll}</span>
                    {lang === 'ar' ? (
                      <ArrowLeft className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      id: '10w40',
                      img: '/assets/motorxia/catalogue-10w40.png',
                      alt: 'MOTORXIA OIL 10W-40 API SN/CF ACEA C3 SYNTHETIC - Emballage original',
                      tag: 'SYNTHETIC',
                      tagClass: 'bg-[#0A1931] text-white',
                      title: 'MOTORXIA OIL 10W-40',
                      ref: 'API SN/CF ACEA C3 - SYNTHETIC',
                      subFr: 'Huile moteur essence haute technologie',
                      subAr: 'زيت محرك بنزين عالي التقنية',
                      bulletsFr: [
                        'Protection maximale, performances supérieures',
                        'Pour tous véhicules de tourisme, essence et diesel',
                        'Économie de carburant, vidanges prolongées',
                        'Compatible pot catalytique',
                      ],
                      bulletsAr: [
                        'حماية قصوى وأداء متفوق',
                        'لجميع سيارات الركاب بنزين وديزل',
                        'اقتصاد في الوقود وفترات تغيير طويلة',
                        'متوافق مع المحول الحفاز',
                      ],
                      perf: 'API SN/CF, ACEA C3',
                      grades: '5W-30 / 5W-40 / 10W-30 / 10W-40',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: '5w30',
                      img: '/assets/motorxia/catalogue-5w30.png',
                      alt: 'MOTORXIA OIL 5W-30 API SP ACEA C2/C3 SEMI SYNTHETIC - Emballage original',
                      tag: 'SEMI SYNTHETIC',
                      tagClass: 'bg-[#FF6A00] text-white',
                      title: 'MOTORXIA OIL 5W-30',
                      ref: 'API SP ACEA C2/C3 - SEMI SYNTHETIC',
                      subFr: 'Huile moteur essence dernière génération',
                      subAr: 'زيت محرك بنزين من الجيل الحديث',
                      bulletsFr: [
                        'Mélange base vierge + additifs performance',
                        'Protection maximale pour véhicules tourisme',
                        'Faibles émissions, moteurs à catalyseur',
                        'Économie carburant, vidanges prolongées',
                      ],
                      bulletsAr: [
                        'خليط من زيوت أساس بكر وإضافات أداء',
                        'حماية قصوى لسيارات الركاب',
                        'انبعاثات منخفضة ومحركات بمحول حفاز',
                        'اقتصاد في الوقود وفترات تغيير طويلة',
                      ],
                      perf: 'API SP ACEA C2/C3',
                      grades: '5W-30 / 5W-40 / 10W-30 / 10W-40',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: '20w50',
                      img: '/assets/motorxia/catalogue-20w50.png',
                      alt: 'MOTORXIA OIL 20W-50 CH-4/SJ MINERAL - Emballage original',
                      tag: 'MINERAL',
                      tagClass: 'bg-[#111111] text-[#f7b500]',
                      title: 'MOTORXIA OIL 20W-50',
                      ref: 'CH-4/SJ - MINERAL',
                      subFr: 'Huile moteur diesel moderne et ancien',
                      subAr: 'زيت محرك ديزل للمحركات الحديثة والقديمة',
                      bulletsFr: [
                        'Viscosité stable, base vierge',
                        'Protection maximale moteurs diesel anciens et modernes',
                        'Faibles émissions, haute performance',
                        'Toutes conditions de conduite',
                      ],
                      bulletsAr: [
                        'لزوجة ثابتة ومن زيوت أساس بكر',
                        'حماية قصوى لمحركات الديزل القديمة والحديثة',
                        'انبعاثات منخفضة وأداء عالٍ',
                        'مناسب لجميع ظروف القيادة',
                      ],
                      perf: 'API CH-4/SJ, MB 228.3, Caterpillar ECF-2',
                      grades: '15W-40 / 20W-50 / 20W-60 / 25W-60',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: '15w40',
                      img: '/assets/motorxia/catalogue-15w40.png',
                      alt: 'MOTORXIA OIL 15W-40 CH-4/SJ FULLY SYNTHETIC - Emballage original',
                      tag: 'FULLY SYNTHETIC',
                      tagClass: 'bg-[#0A1931] text-white',
                      title: 'MOTORXIA OIL 15W-40',
                      ref: 'CH-4/SJ - FULLY SYNTHETIC',
                      subFr: 'Huile moteur diesel haute performance à vidange prolongée',
                      subAr: 'زيت محرك ديزل عالي الأداء بفترات تغيير ممتدة',
                      bulletsFr: [
                        'Viscosité stable au cisaillement, base vierge',
                        'Excellentes performances pour flottes et camions diesel',
                        'Longue durée de vie moteur longue distance',
                        'Normes à faibles émissions, vidange prolongée',
                      ],
                      bulletsAr: [
                        'ثبات اللزوجة ضد القص ومن زيوت أساس بكر',
                        'أداء ممتاز لأساطيل النقل والشاحنات',
                        'عمر أطول للمحرك في المسافات الطويلة',
                        'معايير انبعاثات منخفضة وفترات تغيير طويلة',
                      ],
                      perf: 'API CF-4/SJ, MB 228.2, Cummins CES 20075/20074/73, ACEA E2, A3/B3, Renault RLD-2, Mack EO/K2, MTU TYPE 2, MAN M3275-1, VOLVO VDS',
                      grades: 'SAE 10W-30 / SAE 10W-40 / SAE 15W-40',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: 'sae40',
                      img: '/assets/motorxia/catalogue-hd40.png',
                      alt: 'MOTORXIA OIL HD40 SAE 40 CH-4/SJ FULLY SYNTHETIC - Emballage original',
                      tag: 'FULLY SYNTHETIC',
                      tagClass: 'bg-[#0A1931] text-white',
                      title: 'MOTORXIA OIL HD40 (SAE 40)',
                      ref: 'CH-4/SJ - FULLY SYNTHETIC',
                      subFr: 'Huile monograde utilitaires lourds & stationnaires',
                      subAr: 'زيت أحادي الدرجة للمركبات الثقيلة والمحركات الثابتة',
                      bulletsFr: [
                        'Transport général, carrières, terrassement & construction',
                        'Moteurs diesel à aspiration naturelle et turbo léger',
                        'Conforme API CH-4 pour moteurs stationnaires',
                        'Conditions modérées à sévères',
                      ],
                      bulletsAr: [
                        'النقل العام والمقالع وأشغال الحفر والبناء',
                        'محركات الديزل العادية والتيربو الخفيف',
                        'مطابق لمعيار API CH-4 للمحركات الثابتة',
                        'لظروف التشغيل المتوسطة إلى الشديدة',
                      ],
                      perf: 'API CF/SF, MIL-L-2104E, MTU TYPE 1, ACEA E2-96/A3/B3, CAT TO-2, ALLISON C-4, MB 228.2, MAN 270',
                      grades: 'SAE 40 / SAE 50 / SAE 60',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: 'hd50',
                      img: '/assets/motorxia/catalogue-hd50.png',
                      alt: 'MOTORXIA OIL HD50 SAE 50 CH-4/SJ SEMI SYNTHETIC - Emballage original',
                      tag: 'SEMI SYNTHETIC',
                      tagClass: 'bg-[#FF6A00] text-white',
                      title: 'MOTORXIA OIL HD50 (SAE 50)',
                      ref: 'CH-4/SJ - SEMI SYNTHETIC',
                      subFr: 'Huile monograde pour moteurs diesel',
                      subAr: 'زيت أحادي الدرجة لمحركات الديزل',
                      bulletsFr: [
                        'Développée pour voitures anciennes et camions légers',
                        'Adaptée à certains moteurs de camions lourds',
                        'Lubrifiant économique à vidange standard',
                        'Fiabilité éprouvée en usage quotidien',
                      ],
                      bulletsAr: [
                        'مطور للسيارات القديمة والشاحنات الخفيفة',
                        'مناسب لبعض محركات الشاحنات الثقيلة',
                        'زيت اقتصادي بفترات تغيير قياسية',
                        'موثوقية عالية في الاستعمال اليومي',
                      ],
                      perf: 'API CF/SF, MIL-L-2104E, MTU TYPE 1, ACEA E2-96/A3/B3, CAT TO-2, ALLISON C-4, MB 228.2, MAN 270',
                      grades: 'SAE 40 / SAE 50 / SAE 60',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: 'atf',
                      img: '/assets/motorxia/catalogue-atf.png',
                      alt: 'MOTORXIA ATF DEX-VI SYNTHETIC/SEMI SYNTHETIC - Emballage original',
                      tag: 'SYNTHETIC / SEMI',
                      tagClass: 'bg-[#E31E24] text-white',
                      title: 'MOTORXIA ATF DEX-VI',
                      ref: 'DEX VI • DEX III • DEX II',
                      subFr: 'Fluide haute performance pour transmissions automatiques',
                      subAr: 'سائل عالي الأداء لناقل الحركة الأوتوماتيكي',
                      bulletsFr: [
                        'Changements de vitesse plus doux et vibrations réduites',
                        'Pour véhicules 2006+ (y compris Hydra-Matic)',
                        'Excellente stabilité à la chaleur et à l’oxydation',
                        'Rétrocompatible Dexron-III (H), III, IIE',
                      ],
                      bulletsAr: [
                        'تغييرات سرعة سلسة وتقليل الاهتزازات',
                        'لمركبات 2006 فما فوق (بما فيها Hydra-Matic)',
                        'ثبات ممتاز ضد الحرارة والأكسدة',
                        'متوافق عكسياً مع Dexron-III وIIE',
                      ],
                      perf: 'DEX VI, DEX III, DEX II',
                      grades: 'Hydra-Matic / Transmissions Automatiques',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: 'graisse',
                      img: '/assets/motorxia/catalogue-mp3.png',
                      alt: 'MOTORXIA CALCIUM GREASE MP3 - Emballage original',
                      tag: 'SEMI / MINERAL',
                      tagClass: 'bg-[#0A1931] text-white',
                      title: 'MOTORXIA CALCIUM GREASE MP3',
                      ref: 'SAVON DE CALCIUM - MULTI-USAGE',
                      subFr: 'Graisse multi-usage résistante à l’eau',
                      subAr: 'شحم متعدد الاستخدامات مقاوم للماء',
                      bulletsFr: [
                        'Base savon de calcium de haute qualité',
                        'Bonne résistance à l’eau et à l’humidité',
                        'Applications de lubrification générale',
                        'Environnements humides à température modérée',
                      ],
                      bulletsAr: [
                        'أساس صابون الكالسيوم عالي الجودة',
                        'مقاومة جيدة للماء والرطوبة',
                        'تطبيقات التشحيم العامة',
                        'مناسب للبيئات الرطبة والحرارة المعتدلة',
                      ],
                      perf: 'Résistance eau & lubrification générale',
                      grades: 'NLGI 000 / 00 / 0 / 1 / 2 / 3',
                      packs: '500g • 1Kg • 5Kg • 15Kg • 180Kg',
                    },
                    {
                      id: 'graisse-ep3',
                      img: '/assets/motorxia/catalogue-ep3.png',
                      alt: 'MOTORXIA CALCIUM GREASE EP3 FULLY SYNTHETIC - Emballage original',
                      tag: 'FULLY SYNTHETIC',
                      tagClass: 'bg-[#111111] text-[#f7b500]',
                      title: 'MOTORXIA CALCIUM GREASE EP3',
                      ref: 'ADDITIFS EP3 - FULLY SYNTHETIC',
                      subFr: 'Graisse multi-usage haute charge & anti-usure',
                      subAr: 'شحم متعدد الاستخدامات لتحمل الضغط العالي',
                      bulletsFr: [
                        'Savon de calcium + additifs Extrême Pression (EP3)',
                        'Capacité de charge élevée et protection anti-usure',
                        'Bonne résistance à l’eau',
                        'Environnements humides à température modérée',
                      ],
                      bulletsAr: [
                        'صابون الكالسيوم + إضافات الضغط العالي (EP3)',
                        'قدرة تحمل عالية وحماية ضد التآكل',
                        'مقاومة جيدة للماء',
                        'مناسب للبيئات الرطبة والحرارة المعتدلة',
                      ],
                      perf: 'EP3 · Anti-usure renforcée & forte charge',
                      grades: 'NLGI 000 / 00 / 0 / 1 / 2 / 3',
                      packs: '500g • 1Kg • 5Kg • 15Kg • 180Kg',
                    },
                    {
                      id: 'graisse-ep2',
                      img: '/assets/motorxia/catalogue-ep2.png',
                      alt: 'MOTORXIA CALCIUM GREASE EP2 - Emballage original',
                      tag: 'CALCIUM EP2',
                      tagClass: 'bg-[#E31E24] text-white',
                      title: 'MOTORXIA CALCIUM GREASE EP2',
                      ref: 'SAVON DE CALCIUM - ADDITIFS EP2',
                      subFr: 'Graisse multi-usage lisse extrême pression',
                      subAr: 'شحم متعدد الاستخدامات ناعم للضغط العالي',
                      bulletsFr: [
                        'Texture lisse de type beurre + additifs EP2',
                        'Bonne résistance à l’eau et à l’humidité',
                        'Capacité de charge améliorée',
                        'Protection supplémentaire contre l’usure',
                      ],
                      bulletsAr: [
                        'قوام ناعم مع إضافات الضغط العالي EP2',
                        'مقاومة جيدة للماء والرطوبة',
                        'قدرة تحمل محسنة للحمولة',
                        'حماية إضافية ضد التآكل',
                      ],
                      perf: 'EP2 · Extrême pression & résistance eau',
                      grades: 'NLGI 000 / 00 / 0 / 1 / 2 / 3',
                      packs: '500g • 1Kg • 5Kg • 15Kg • 180Kg',
                    },
                    {
                      id: '10w40-200l',
                      img: '/assets/motorxia/catalogue-10w40-200l.png',
                      alt: 'MOTORXIA OIL 10W-40 Fût 200L - Emballage original',
                      tag: 'FÛT 200L',
                      tagClass: 'bg-[#0A1931] text-white',
                      title: 'MOTORXIA OIL 10W-40 (200L)',
                      ref: 'API SN/CF ACEA C3 - FORMAT PRO',
                      subFr: 'Fût industriel pour garages et flottes',
                      subAr: 'برميل صناعي للورش وأساطيل النقل',
                      bulletsFr: [
                        'Performances supérieures à la norme API SN',
                        'Protection maximale moteurs à catalyseur',
                        'Économie de carburant et vidanges prolongées',
                        'Compatible essence sans plomb et gasoil',
                      ],
                      bulletsAr: [
                        'أداء يفوق معيار API SN',
                        'حماية قصوى للمحركات المزودة بمحول حفاز',
                        'اقتصاد في الوقود وفترات تغيير طويلة',
                        'متوافق مع البنزين الخالي من الرصاص والديزل',
                      ],
                      perf: 'API SN PLUS, MB 229.31/229.51/229.52, BMW LL 04, DEXOS 2, RN0700/RN0710, VW 504/507',
                      grades: '5W-30 / 5W-40 / 10W-30 / 10W-40',
                      packs: '1L • 1.8L • 4L • 5L • 200L',
                    },
                    {
                      id: 'hydraulics-iso-vg',
                      img: '/assets/motorxia/catalogue-hydraulics.png',
                      alt: 'MOTORXIA HYDRAULICS ISO VG 25L - Emballage original',
                      tag: 'HYDRAULIQUE',
                      tagClass: 'bg-[#111111] text-[#f7b500]',
                      title: 'MOTORXIA HYDRAULICS ISO VG',
                      ref: 'FLUIDE HYDRAULIQUE HAUTE PRESSION',
                      subFr: 'Systèmes hydrauliques industriels & mobiles',
                      subAr: 'للأنظمة الهيدروليكية الصناعية والمتحركة',
                      bulletsFr: [
                        'Excellente protection anti-usure des pompes',
                        'Inhibiteurs contre la corrosion et l’eau',
                        'Longue durée de vie du fluide',
                        'Fonctionnement fiable haute pression',
                      ],
                      bulletsAr: [
                        'حماية ممتازة ضد التآكل للمضخات الهيدروليكية',
                        'مثبطات ضد التآكل وتأثير الماء',
                        'عمر طويل للسائل الهيدروليكي',
                        'أداء موثوق في الضغط العالي',
                      ],
                      perf: 'Anti-usure · Anti-corrosion · Haute pression',
                      grades: 'Gamme ISO VG',
                      packs: '20L • 25L • 200L',
                    },
                  ].map((item) => {
                    const matchedProduct = PRODUCTS.find((p) => p.id === item.id);
                    return (
                      <article
                        key={item.id}
                        className="relative bg-white border border-[#eee] rounded-[18px] p-[18px] text-center shadow-xs hover:shadow-xl transition-shadow flex flex-col"
                      >
                        <span
                          className={`self-start inline-block px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase mb-2 ${item.tagClass}`}
                        >
                          {item.tag}
                        </span>

                        {/* Original Catalogue Bottle Cutout (Zero Redraw / Intact Label) */}
                        <button
                          type="button"
                          onClick={() => matchedProduct && openProductPage(matchedProduct)}
                          aria-label={item.title}
                          className="w-full h-[240px] flex items-center justify-center cursor-pointer my-1"
                        >
                          <img
                            src={item.img}
                            alt={item.alt}
                            referrerPolicy="no-referrer"
                            className="h-[230px] w-auto object-contain select-none drop-shadow-[0_15px_20px_rgba(0,0,0,0.18)]"
                          />
                        </button>

                        <h3 className="text-xl font-extrabold text-[#111111] mt-2">
                          {item.title}
                        </h3>
                        <p className="font-extrabold text-[#c98a00] text-[13px] my-1">
                          {item.ref}
                        </p>
                        <small className="text-xs text-slate-600 font-medium">
                          {lang === 'ar' ? item.subAr : item.subFr}
                        </small>

                        <ul className="list-none p-0 text-start text-[13px] flex flex-col gap-1.5 my-3 text-[#222222] font-medium">
                          {(lang === 'ar' ? item.bulletsAr : item.bulletsFr).map((b) => (
                            <li key={b} className="flex items-start gap-1.5">
                              <span aria-hidden="true" className="text-[#c98a00] font-bold shrink-0">✔</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="bg-[#F8F9FA] rounded-[10px] p-2.5 text-[12px] text-start leading-[1.5] text-slate-700 font-mono-num">
                          <div>
                            <strong className="text-[#111111] font-sans">Performance:</strong>{' '}
                            {item.perf}
                          </div>
                          <div>
                            <strong className="text-[#111111] font-sans">Viscosity Grades:</strong>{' '}
                            {item.grades}
                          </div>
                        </div>

                        <div className="text-[12px] text-[#555555] font-semibold my-2.5 font-mono-num">
                          {lang === 'ar' ? 'الأحجام المتوفرة: ' : 'Available Packs: '}
                          {item.packs}
                        </div>

                        <div className="mt-auto">
                          <div className="bg-[#FFF8E1] py-[9px] px-3 rounded-[10px] font-extrabold text-[14px] text-[#111111]">
                            {lang === 'ar'
                              ? 'السعر عند الطلب - طلب تسعيرة'
                              : 'Prix sur demande - Demande Devis'}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setFormProduct(item.title);
                              setSubmittedOrder(null);
                              navigate('demande');
                            }}
                            className="w-full inline-flex items-center justify-center gap-2 bg-[#f7b500] hover:bg-[#ffcc1a] text-[#111111] py-[11px] px-4 rounded-[11px] font-extrabold text-sm mt-2 cursor-pointer transition-colors"
                          >
                            <span>{lang === 'ar' ? 'طلب تسعيرة' : 'Demande Devis'}</span>
                            {lang === 'ar' ? (
                              <ArrowLeft className="w-4 h-4" />
                            ) : (
                              <ArrowRight className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Catégories */}
            <section className="py-12 md:py-16">
              <div className="max-w-[1200px] mx-auto px-4">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-semibold text-[#FF6B00] mb-1">{t.catKicker}</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold">{t.catTitle}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('catalogue')}
                    className="px-4 py-2 min-h-[40px] rounded-lg border border-zinc-300 hover:border-[#FF6B00] text-sm font-semibold cursor-pointer transition-colors"
                  >
                    {t.viewAll}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => openCategoryInCatalog(cat.id)}
                      className="bg-white border border-[#FF6B00] rounded-xl p-5 text-start flex flex-col gap-3 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center">
                        {categoryIcon(cat.id)}
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#0A0A0A]">
                          {lang === 'ar' ? cat.titleAr : cat.titleFr}
                        </h3>
                        <p className="text-xs text-zinc-600 mt-1">
                          {lang === 'ar' ? cat.subtitleAr : cat.subtitleFr}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Pourquoi Motorxia — Brochure Warm Ivory & Amber Gold Architectural Timeline */}
            <section className="bg-[#F6F2EA] text-[#1A1B1E] py-14 md:py-18 border-t border-[#E09F1F]/30">
              <div className="max-w-[1200px] mx-auto px-4">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                  <div>
                    <div className="w-28 h-2.5 bg-[#E09F1F] mb-3 rounded-sm" />
                    <p className="text-xs font-bold text-[#9A6700] tracking-wide uppercase mb-1">
                      {t.whyKicker}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1B1E]">
                      {t.whyTitle}
                    </h2>
                  </div>
                  <p className="text-xs font-mono-num font-bold text-[#1A1B1E] bg-[#E09F1F]/25 border border-[#E09F1F] px-3.5 py-2 rounded-lg">
                    API · OEM · ACEA · JASO
                  </p>
                </div>

                {/* Brochure 8-Point Central Architectural Timeline */}
                <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-12 md:gap-y-5 mb-12">
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-[2px] bg-[#1A1B1E]/25"
                  />
                  {BROCHURE_FEATURES.map((item, idx) => {
                    const isLeft = idx % 2 === 0;
                    return (
                      <div
                        key={item.id}
                        className={`relative flex items-center gap-4 bg-white border border-[#E09F1F]/60 rounded-xl p-4 shadow-xs ${
                          isLeft ? 'md:flex-row-reverse md:text-end' : ''
                        }`}
                      >
                        <div className="w-11 h-11 rounded-full bg-[#1A1B1E] text-[#FFC400] flex items-center justify-center shrink-0 border-2 border-[#E09F1F]">
                          {brochureFeatureIcon(item.icon)}
                        </div>
                        <p className="text-sm font-semibold text-[#1A1B1E] leading-snug flex-1">
                          {lang === 'ar' ? item.textAr : item.textFr}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* 4 Core Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {PILLARS.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="bg-[#1A1B1E] text-white border border-[#E09F1F]/40 rounded-xl p-6 space-y-2.5"
                    >
                      <span className="font-mono-num text-sm font-bold text-[#FFC400]">
                        {pillar.index}
                      </span>
                      <h3 className="text-2xl font-extrabold">
                        {lang === 'ar' ? pillar.titleAr : pillar.titleFr}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {lang === 'ar' ? pillar.descAr : pillar.descFr}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* 2. NOS PRODUITS - CATALOGUE */}
        {view === 'catalogue' && (
          <section className="py-10 md:py-14">
            <div className="max-w-[1200px] mx-auto px-4">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-semibold text-[#FF6B00] mb-1">{t.catalogKicker}</p>
                  <h1 className="text-3xl md:text-4xl font-extrabold">{t.catalogTitle}</h1>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('scanner')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#E31E24] hover:bg-[#c8191f] text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  <ScanBarcode className="w-4 h-4" />
                  <span>{t.btnScanner}</span>
                </button>
              </div>

              {/* Search + Filter Bar */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 mb-7 space-y-3.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'ابحث بالاسم أو اللزوجة (مثال: 5W-30) أو الكود بار...'
                        : 'Rechercher par nom, viscosité (ex: 5W-30) ou code-barres...'
                    }
                    className="w-full min-h-[44px] ps-10 pe-4 py-2 rounded-lg border border-zinc-300 bg-zinc-50 focus:bg-white text-sm focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-zinc-500 min-w-[76px]">
                    {t.filterViscosity}:
                  </span>
                  {['ALL', 'SAE 40', 'SAE 50', '5W-30', '5W-40', '10W-40', '10W-50', '15W-40', '20W-50', 'ATF', 'NLGI 2', 'EP2', 'EP3', 'ISO VG'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setViscosityFilter(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        viscosityFilter === v
                          ? 'bg-[#0A0A0A] text-white border-[#FF6B00]'
                          : 'bg-zinc-100 text-zinc-800 border-zinc-200 hover:border-[#FF6B00]'
                      }`}
                    >
                      {v === 'ALL' ? t.allLabel : v}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-zinc-500 min-w-[76px]">
                    {t.filterType}:
                  </span>
                  {['ALL', 'Essence', 'Diesel', 'Transmission', 'Graisse'].map((tp) => (
                    <button
                      key={tp}
                      type="button"
                      onClick={() => setTypeFilter(tp)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        typeFilter === tp
                          ? 'bg-[#0A0A0A] text-white border-[#FF6B00]'
                          : 'bg-zinc-100 text-zinc-800 border-zinc-200 hover:border-[#FF6B00]'
                      }`}
                    >
                      {tp === 'ALL' ? t.allLabel : tp}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-zinc-500 min-w-[76px]">
                    {t.filterCategory}:
                  </span>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      categoryFilter === 'ALL'
                        ? 'bg-[#0A0A0A] text-white border-[#FF6B00]'
                        : 'bg-zinc-100 text-zinc-800 border-zinc-200 hover:border-[#FF6B00]'
                    }`}
                  >
                    {t.allLabel}
                  </button>
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategoryFilter(c.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        categoryFilter === c.id
                          ? 'bg-[#0A0A0A] text-white border-[#FF6B00]'
                          : 'bg-zinc-100 text-zinc-800 border-zinc-200 hover:border-[#FF6B00]'
                      }`}
                    >
                      {lang === 'ar' ? c.titleAr : c.titleFr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-3">
                  <p className="text-zinc-600 font-semibold">
                    {lang === 'ar'
                      ? 'لا توجد منتجات مطابقة لبحثك حالياً.'
                      : 'Aucun produit ne correspond à votre recherche.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setViscosityFilter('ALL');
                      setTypeFilter('ALL');
                      setCategoryFilter('ALL');
                    }}
                    className="px-4 py-2 min-h-[40px] rounded-lg bg-[#FF6B00] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t.allLabel}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => {
                    const activeCardSize =
                      cardSizes[product.id] || product.sizes[product.sizes.length - 1];
                    return (
                      <article
                        key={product.id}
                        className="bg-white border-2 border-[#FF6B00] rounded-xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => openProductPage(product)}
                          className="h-52 w-full bg-[#ECEEEF] border-b border-zinc-200 overflow-hidden cursor-pointer"
                        >
                          <ProductArtwork product={product} fullFrame />
                        </button>

                        <div className="p-5 flex-1 flex flex-col gap-2.5">
                          <div className="text-xs font-semibold text-zinc-500">
                            {lang === 'ar' ? product.baseAr : product.baseFr} ·{' '}
                            {lang === 'ar' ? product.typeLabelAr : product.typeLabelFr}
                          </div>

                          <h3
                            onClick={() => openProductPage(product)}
                            className="text-2xl font-extrabold text-[#0A0A0A] cursor-pointer hover:text-[#FF6B00] transition-colors"
                          >
                            {product.name}
                          </h3>

                          <p className="text-xs font-mono-num text-zinc-600">{product.norms}</p>

                          {/* Interactive Pack Size Selector on Card */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            {product.sizes.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setCardSizes((prev) => ({ ...prev, [product.id]: sz }))
                                }
                                className={`px-2.5 py-1 rounded text-xs font-mono-num font-bold border cursor-pointer transition-colors ${
                                  activeCardSize === sz
                                    ? 'bg-[#1A1B1E] text-[#FFC400] border-[#E09F1F]'
                                    : 'bg-zinc-50 text-zinc-700 border-zinc-300 hover:border-[#FF6B00]'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>

                          <div className="mt-auto pt-3 border-t border-zinc-100 flex items-baseline justify-between">
                            <span className="font-mono-num text-base font-bold text-[#E31E24]">
                              {product.priceRange}
                            </span>
                            <span className="text-xs font-semibold text-zinc-500">
                              {product.viscosity}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                            <button
                              type="button"
                              onClick={() => addToCart(product, activeCardSize)}
                              className="px-3 py-2.5 min-h-[42px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white text-xs font-semibold cursor-pointer transition-colors"
                            >
                              {t.addCart}
                            </button>
                            <button
                              type="button"
                              onClick={() => openProductPage(product)}
                              className="px-3 py-2.5 min-h-[42px] rounded-lg border border-zinc-300 hover:border-[#FF6B00] text-zinc-900 text-xs font-semibold cursor-pointer transition-colors"
                            >
                              {t.viewProduct}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 3. PAGE PRODUIT */}
        {view === 'produit' && (
          <section className="py-10 md:py-14">
            <div className="max-w-[1200px] mx-auto px-4">
              <button
                type="button"
                onClick={() => navigate('catalogue')}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-zinc-300 hover:border-[#FF6B00] text-sm font-semibold mb-6 cursor-pointer transition-colors"
              >
                {lang === 'ar' ? (
                  <ArrowRight className="w-4 h-4" />
                ) : (
                  <ArrowLeft className="w-4 h-4" />
                )}
                <span>{t.backCatalog}</span>
              </button>

              <div className="bg-white border-2 border-[#FF6B00] rounded-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 bg-zinc-50 border border-zinc-200 rounded-xl p-5 flex flex-col items-center gap-5">
                  <div className="w-full h-64 sm:h-72 rounded-xl overflow-hidden border border-zinc-200">
                    <ProductArtwork product={selectedProduct} fullFrame />
                  </div>
                  <BarcodeGraphic code={selectedProduct.barcode} />
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-xs font-semibold text-[#FF6B00] mb-1">
                      {lang === 'ar' ? selectedProduct.baseAr : selectedProduct.baseFr} ·{' '}
                      {lang === 'ar'
                        ? selectedProduct.typeLabelAr
                        : selectedProduct.typeLabelFr}
                    </p>
                    <h1 className="text-4xl font-extrabold text-[#0A0A0A]">
                      {selectedProduct.name}
                    </h1>
                    <p className="font-mono-num text-xl font-bold text-[#E31E24] mt-1">
                      {selectedProduct.priceRange}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-zinc-50 border border-zinc-200 rounded-xl p-4">
                    <div>
                      <span className="block text-xs text-zinc-500">{t.viscosityLabel}</span>
                      <strong className="text-sm font-bold">{selectedProduct.viscosity}</strong>
                    </div>
                    <div>
                      <span className="block text-xs text-zinc-500">{t.typeLabel}</span>
                      <strong className="text-sm font-bold">
                        {lang === 'ar'
                          ? selectedProduct.typeLabelAr
                          : selectedProduct.typeLabelFr}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-xs text-zinc-500">{t.normsLabel}</span>
                      <strong className="text-sm font-bold">{selectedProduct.norms}</strong>
                    </div>
                    <div>
                      <span className="block text-xs text-zinc-500">{t.barcodeLabel}</span>
                      <strong className="font-mono-num text-sm font-bold">
                        {selectedProduct.barcode}
                      </strong>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-zinc-700 mb-2">{t.sizeLabel}</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
                            selectedSize === sz
                              ? 'bg-[#0A0A0A] text-white border-[#FF6B00]'
                              : 'bg-white text-zinc-800 border-zinc-300 hover:border-[#FF6B00]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 text-sm text-zinc-700 border-t border-zinc-200 pt-4">
                    <p>
                      <strong className="text-[#0A0A0A]">{t.descProtection} : </strong>
                      {lang === 'ar'
                        ? selectedProduct.descriptionAr.protection
                        : selectedProduct.descriptionFr.protection}
                    </p>
                    <p>
                      <strong className="text-[#0A0A0A]">{t.descPerformance} : </strong>
                      {lang === 'ar'
                        ? selectedProduct.descriptionAr.performance
                        : selectedProduct.descriptionFr.performance}
                    </p>
                    <p>
                      <strong className="text-[#0A0A0A]">{t.descUsage} : </strong>
                      {lang === 'ar'
                        ? selectedProduct.descriptionAr.usage
                        : selectedProduct.descriptionFr.usage}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => addToCart(selectedProduct, selectedSize)}
                      className="px-5 py-3 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white text-sm font-semibold cursor-pointer transition-colors"
                    >
                      {t.addCart}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handlePreselectProductRequest(`${selectedProduct.name} (${selectedSize})`)
                      }
                      className="px-5 py-3 min-h-[44px] rounded-lg bg-[#0A0A0A] hover:bg-zinc-800 text-white text-sm font-semibold cursor-pointer transition-colors"
                    >
                      {t.btnRequest}
                    </button>
                  </div>
                </div>
              </div>

              {/* Related Products */}
              <div className="mt-10">
                <h2 className="text-2xl font-extrabold mb-5">
                  {lang === 'ar' ? 'منتجات أخرى من MOTORXIA' : 'Autres produits MOTORXIA'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {PRODUCTS.filter((p) => p.id !== selectedProduct.id)
                    .slice(0, 3)
                    .map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => openProductPage(rel)}
                        className="bg-white border border-[#FF6B00] rounded-xl p-4 flex items-center gap-4 text-start hover:shadow-md transition-all cursor-pointer"
                      >
                        <ProductArtwork product={rel} size={74} />
                        <div>
                          <div className="font-display text-lg font-extrabold text-[#0A0A0A]">
                            {rel.name}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {rel.viscosity} · {rel.sizes.join(' / ')}
                          </div>
                          <div className="font-mono-num text-xs font-bold text-[#E31E24] mt-1">
                            {rel.priceRange}
                          </div>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. SCANNER CODE BARRE */}
        {view === 'scanner' && (
          <BarcodeScannerView
            lang={lang}
            onProductFound={(product) => openProductPage(product)}
            onRequestMissing={(missingCode) => {
              setFormProduct(PRODUCTS[0].name);
              setFormMessage(`Code-barres non référencé : ${missingCode}`);
              setSubmittedOrder(null);
              navigate('demande');
            }}
          />
        )}

        {/* 5. DEMANDE DE PRODUITS */}
        {view === 'demande' && (
          <section className="py-10 md:py-14">
            <div className="max-w-[1200px] mx-auto px-4">
              <div className="mb-8">
                <p className="text-xs font-semibold text-[#FF6B00] mb-1">{t.orderKicker}</p>
                <h1 className="text-3xl md:text-4xl font-extrabold">{t.orderTitle}</h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-white border-2 border-[#FF6B00] rounded-xl p-6">
                  {submittedOrder ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2.5 text-emerald-700">
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                        <h2 className="text-2xl font-extrabold">{t.orderSuccessTitle}</h2>
                      </div>
                      <p className="text-sm text-zinc-600">{t.orderSuccessDesc}</p>

                      <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-4 space-y-1.5 text-sm">
                        <p>
                          <strong>Réf :</strong>{' '}
                          <span className="font-mono-num">{submittedOrder.reference}</span>
                        </p>
                        <p>
                          <strong>{t.formName} :</strong> {submittedOrder.name}
                        </p>
                        <p>
                          <strong>{t.formPhone} :</strong> {submittedOrder.phone}
                        </p>
                        <p>
                          <strong>{t.formCity} :</strong> {submittedOrder.city}
                        </p>
                        <p>
                          <strong>{t.formProduct} :</strong> {submittedOrder.product} (×{' '}
                          {submittedOrder.qty})
                        </p>
                        {submittedOrder.items.length > 0 && (
                          <div className="pt-2 border-t border-zinc-200">
                            <strong>{t.cartTitle} :</strong>
                            <ul className="mt-1 space-y-1">
                              {submittedOrder.items.map((item) => (
                                <li key={`${item.id}-${item.size}`} className="font-mono-num text-xs">
                                  {item.name} ({item.size}) × {item.qty}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={resetOrderForm}
                        className="px-5 py-2.5 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white text-sm font-semibold cursor-pointer transition-colors"
                      >
                        {t.newOrderBtn}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleRequestSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="orderName" className="block text-sm font-semibold mb-1.5">
                            {t.formName}
                          </label>
                          <input
                            id="orderName"
                            type="text"
                            required
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:outline-none focus:border-[#FF6B00]"
                          />
                        </div>
                        <div>
                          <label htmlFor="orderPhone" className="block text-sm font-semibold mb-1.5">
                            {t.formPhone}
                          </label>
                          <input
                            id="orderPhone"
                            type="tel"
                            required
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:outline-none focus:border-[#FF6B00]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="orderCity" className="block text-sm font-semibold mb-1.5">
                            {t.formCity}
                          </label>
                          <input
                            id="orderCity"
                            type="text"
                            required
                            value={formCity}
                            onChange={(e) => setFormCity(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:outline-none focus:border-[#FF6B00]"
                          />
                        </div>
                        <div>
                          <label htmlFor="orderQty" className="block text-sm font-semibold mb-1.5">
                            {t.formQty}
                          </label>
                          <input
                            id="orderQty"
                            type="number"
                            min={1}
                            required
                            value={formQty}
                            onChange={(e) => setFormQty(Math.max(1, Number(e.target.value) || 1))}
                            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 font-mono-num focus:outline-none focus:border-[#FF6B00]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="orderProduct" className="block text-sm font-semibold mb-1.5">
                          {t.formProduct}
                        </label>
                        <select
                          id="orderProduct"
                          value={formProduct}
                          onChange={(e) => setFormProduct(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-white focus:outline-none focus:border-[#FF6B00]"
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name} ({p.sizes.join(' / ')})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="orderMsg" className="block text-sm font-semibold mb-1.5">
                          {t.formMessage}
                        </label>
                        <textarea
                          id="orderMsg"
                          rows={3}
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 focus:outline-none focus:border-[#FF6B00]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white text-sm font-semibold cursor-pointer transition-colors"
                      >
                        {t.formSubmit}
                      </button>
                    </form>
                  )}
                </div>

                {/* Panier de demande */}
                <div className="lg:col-span-5 bg-white border-2 border-[#FF6B00] rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-extrabold">{t.cartTitle}</h2>
                    {cart.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setCart([])}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E31E24] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.cartClear}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-zinc-500">{t.cartHint}</p>

                  {cart.length === 0 ? (
                    <p className="text-sm text-zinc-500 py-4">{t.cartEmpty}</p>
                  ) : (
                    <div className="space-y-2.5">
                      {cart.map((item, idx) => (
                        <div
                          key={`${item.id}-${item.size}`}
                          className="flex items-center justify-between gap-3 p-3 rounded-lg bg-zinc-50 border border-zinc-200"
                        >
                          <div>
                            <div className="font-bold text-sm">{item.name}</div>
                            <div className="text-xs text-zinc-500">{item.size}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, -1)}
                              aria-label="Decrease"
                              className="w-8 h-8 rounded border border-zinc-300 bg-white flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono-num text-sm font-bold w-6 text-center">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, 1)}
                              aria-label="Increase"
                              className="w-8 h-8 rounded border border-zinc-300 bg-white flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate('catalogue')}
                    className="w-full py-2.5 min-h-[42px] rounded-lg border border-zinc-300 hover:border-[#FF6B00] text-sm font-semibold cursor-pointer transition-colors"
                  >
                    {t.btnProducts}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 6. QUI SOMMES-NOUS */}
        {view === 'about' && (
          <section className="py-10 md:py-14">
            <div className="max-w-[1200px] mx-auto px-4">
              <div className="mb-8">
                <p className="text-xs font-semibold text-[#FF6B00] mb-1">{t.aboutKicker}</p>
                <h1 className="text-3xl md:text-4xl font-extrabold">{t.aboutTitle}</h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 bg-white border-2 border-[#FF6B00] rounded-xl p-6 md:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold">{t.aboutHeading}</h2>
                    <p className="text-zinc-700 leading-relaxed">{t.aboutP1}</p>
                    <p className="text-zinc-700 leading-relaxed">{t.aboutP2}</p>
                    <ul className="space-y-2 pt-2 text-sm font-semibold text-[#0A0A0A]">
                      <li>01. {t.aboutPoint1}</li>
                      <li>02. {t.aboutPoint2}</li>
                      <li>03. {t.aboutPoint3}</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('catalogue')}
                      className="px-5 py-2.5 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white text-sm font-semibold cursor-pointer transition-colors"
                    >
                      {t.btnProducts}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="px-5 py-2.5 min-h-[44px] rounded-lg border border-zinc-300 hover:border-[#FF6B00] text-sm font-semibold cursor-pointer transition-colors"
                    >
                      {t.navContact}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#0A0A0A] text-white border-2 border-[#FF6B00] rounded-xl p-6 flex flex-col justify-center gap-5">
                  <svg viewBox="0 0 380 200" className="w-full" aria-label="MOTORXIA OIL Agadir">
                    <rect width="380" height="200" rx="10" fill="#141414" />
                    <rect x="26" y="34" width="60" height="118" rx="8" fill="#1E1E22" stroke="#FF6B00" strokeWidth="2" />
                    <rect x="102" y="34" width="60" height="118" rx="8" fill="#1E1E22" stroke="#FF6B00" strokeWidth="2" />
                    <rect x="178" y="34" width="60" height="118" rx="8" fill="#1E1E22" stroke="#FF6B00" strokeWidth="2" />
                    <path d="M24 168 H356" stroke="#E31E24" strokeWidth="4" strokeLinecap="round" />
                    <rect x="264" y="84" width="34" height="68" rx="5" fill="#FF6B00" />
                    <rect x="310" y="84" width="34" height="68" rx="5" fill="#E31E24" />
                    <text x="56" y="98" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono" fontSize="11">
                      TANK 01
                    </text>
                    <text x="132" y="98" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono" fontSize="11">
                      TANK 02
                    </text>
                    <text x="208" y="98" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono" fontSize="11">
                      LINE 01
                    </text>
                  </svg>
                  <p className="text-sm text-zinc-300">
                    MOTORXIA OIL — {t.heroLocation}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7. CONTACT (No WhatsApp or Email until provided by user) */}
        {view === 'contact' && (
          <section className="py-10 md:py-14">
            <div className="max-w-[1200px] mx-auto px-4">
              <div className="mb-8">
                <p className="text-xs font-semibold text-[#FF6B00] mb-1">{t.contactKicker}</p>
                <h1 className="text-3xl md:text-4xl font-extrabold">{t.contactTitle}</h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 bg-white border-2 border-[#FF6B00] rounded-xl p-6 space-y-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-zinc-500">{t.addressLabel}</p>
                      <p className="text-base font-bold text-[#0A0A0A] mt-0.5">
                        {t.addressValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-zinc-500">{t.hoursLabel}</p>
                      <p className="text-base font-bold text-[#0A0A0A] mt-0.5">
                        {t.hoursValue}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-600 pt-2 border-t border-zinc-200">
                    {t.contactNote}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate('demande')}
                    className="w-full py-3 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white text-sm font-semibold cursor-pointer transition-colors"
                  >
                    {t.btnRequest}
                  </button>
                </div>

                <div className="lg:col-span-7 min-h-[340px]">
                  <iframe
                    title="MOTORXIA OIL Tikiouine Agadir"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=Tikiouine,Agadir,Maroc&output=embed"
                    className="w-full h-full min-h-[340px] rounded-xl border-2 border-[#FF6B00]"
                  />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Sleek Dark Obsidian Footer */}
      <footer className="bg-[#0B111E] text-white border-t border-white/10 py-10 mt-12">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
            <div>
              <div className="mb-3">
                <img
                  src="/assets/motorxia/logo-nobg.png"
                  alt="MOTORXIA OIL"
                  referrerPolicy="no-referrer"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-slate-400 max-w-sm">{t.footerDesc}</p>
            </div>

            <div>
              <h3 className="text-base font-bold mb-3">{t.navProducts}</h3>
              <div className="grid gap-1.5 text-sm text-slate-400">
                <button
                  type="button"
                  onClick={() => navigate('accueil')}
                  className="text-start hover:text-white cursor-pointer"
                >
                  {t.navHome}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('catalogue')}
                  className="text-start hover:text-white cursor-pointer"
                >
                  {t.navProducts}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('scanner')}
                  className="text-start hover:text-white cursor-pointer"
                >
                  {t.btnScanner}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('demande')}
                  className="text-start hover:text-white cursor-pointer"
                >
                  {t.btnRequest}
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold mb-3">{t.contactTitle}</h3>
              <p className="text-sm text-slate-400">{t.addressValue}</p>
              <p className="text-sm text-slate-400 mt-1">{t.hoursValue}</p>
            </div>
          </div>

          <div className="pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} MOTORXIA OIL — La puissance qui protège votre moteur</span>
            <div className="flex items-center gap-4 text-slate-400">
              <Cog className="w-4 h-4" />
              <Droplets className="w-4 h-4" />
              <Car className="w-4 h-4" />
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-50 bg-[#0A0A0A] text-white border border-[#FF6B00] px-4 py-3 rounded-lg text-sm font-semibold shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
