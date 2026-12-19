import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Snowflake,
  Star,
} from 'lucide-react';
import { Language, PRODUCTS, Product } from '../data/motorxiaData';

interface HeroSliderProps {
  lang: Language;
  onViewProduct: (product: Product) => void;
  onRequestQuote: (productName: string) => void;
  onOpenScanner?: () => void;
}

interface SlideItem {
  id: string;
  productId: string;
  badgeFr: string;
  badgeAr: string;
  badgeIcon: 'star' | 'flame' | 'snow';
  titleMain: string;
  descFr: string;
  descAr: string;
  featuresFr: string[];
  featuresAr: string[];
  stockFr: string;
  stockAr: string;
  promoFr: string;
  promoAr: string;
  productTitle: string;
  imageSrc: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'sae40',
    productId: 'sae40',
    badgeFr: 'BEST SELLER',
    badgeAr: 'الأكثر مبيعاً',
    badgeIcon: 'star',
    titleMain: 'SAE 40',
    descFr: 'Protection maximum pour moteur essence et diesel.',
    descAr: 'حماية قصوى لمحركات البنزين والديزل.',
    featuresFr: [
      'Anti-usure renforcée',
      'Pour climat chaud Maroc',
      '1L - 1.8L - 4L - 5L - 200L',
    ],
    featuresAr: [
      'حماية معززة ضد التآكل',
      'مناسب للأجواء الحارة في المغرب',
      '1L - 1.8L - 4L - 5L - 200L',
    ],
    stockFr: 'En Stock',
    stockAr: 'متوفر',
    promoFr: 'PLUS DEMANDÉ',
    promoAr: 'الأكثر طلباً',
    productTitle: 'SAE 40',
    imageSrc: '/assets/motorxia/sae40-cutout.png',
  },
  {
    id: '20w50',
    productId: '20w50',
    badgeFr: 'LE PLUS DEMANDÉ',
    badgeAr: 'الأكثر طلباً',
    badgeIcon: 'flame',
    titleMain: '20W50',
    descFr: 'Performance haute température, idéal longs trajets.',
    descAr: 'أداء عالٍ في الحرارة ومثالي للمسافات الطويلة.',
    featuresFr: [
      'Moteurs anciens & taxis',
      "Ne s'évapore pas",
      '1L - 1.8L - 4L - 5L - 200L',
    ],
    featuresAr: [
      'مناسب للمحركات الكلاسيكية والطاكسيات',
      'ثبات عالٍ ضد التبخر',
      '1L - 1.8L - 4L - 5L - 200L',
    ],
    stockFr: 'En Stock',
    stockAr: 'متوفر',
    promoFr: 'TOP VENTE',
    promoAr: 'الأكثر مبيعاً',
    productTitle: '20W50',
    imageSrc: '/assets/motorxia/20w50-cutout.png',
  },
  {
    id: '10w40',
    productId: '10w40',
    badgeFr: 'TOUTE SAISON',
    badgeAr: 'لجميع الفصول',
    badgeIcon: 'snow',
    titleMain: '10W40',
    descFr: 'Démarrage facile à froid et économie carburant.',
    descAr: 'تشغيل سهل في البرد واقتصاد في استهلاك الوقود.',
    featuresFr: [
      'Démarrage à froid',
      'Économie carburant',
      '1L - 1.8L - 4L - 5L - 200L',
    ],
    featuresAr: [
      'تشغيل فوري في الأجواء الباردة',
      'اقتصاد في استهلاك الوقود',
      '1L - 1.8L - 4L - 5L - 200L',
    ],
    stockFr: 'En Stock',
    stockAr: 'متوفر',
    promoFr: 'POPULAIRE',
    promoAr: 'شائع ومميز',
    productTitle: '10W40',
    imageSrc: '/assets/motorxia/10w40-cutout.png',
  },
];

export const HeroSlider: React.FC<HeroSliderProps> = ({
  lang,
  onViewProduct,
  onRequestQuote,
}) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, current]);

  const activeSlide = SLIDES[current];
  const isAr = lang === 'ar';

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  const handleViewProduct = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
    onViewProduct(found);
  };

  const renderBadgeIcon = (icon: SlideItem['badgeIcon']) => {
    switch (icon) {
      case 'star':
        return <Star className="w-3.5 h-3.5 fill-[#f7b500] text-[#f7b500]" />;
      case 'flame':
        return <Flame className="w-3.5 h-3.5 text-[#f7b500]" />;
      case 'snow':
        return <Snowflake className="w-3.5 h-3.5 text-[#f7b500]" />;
    }
  };

  return (
    <section
      aria-label="MOTORXIA OIL Banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-white border-0 rounded-none min-h-[560px] flex items-center"
    >
      {/* Crisp Real Sunlit Architectural Background with seamless edge dissolve */}
      <img
        src="/assets/motorxia/hero-bg.jpg"
        alt="MOTORXIA OIL"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center select-none hero-bg-mask"
      />

      {/* Smooth Left-to-Right White Frosted Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/92 via-white/65 to-white/15 hero-bg-mask"
      />

      {/* Smooth Bottom White Dissolve Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hero-bottom-fade"
      />

      {/* Slide Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-4 sm:px-6 lg:px-[4%] py-8 md:py-10 pb-16">
        <div
          key={activeSlide.id}
          dir={isAr ? 'rtl' : 'ltr'}
          className="flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-10 transition-all duration-700"
        >
          {/* Left Text Block */}
          <div className="max-w-[540px] w-full text-center md:text-start">
            <span className="inline-flex items-center gap-2 bg-[#111111] text-[#f7b500] px-3.5 py-[7px] rounded-full font-extrabold text-[13px] tracking-wide">
              {renderBadgeIcon(activeSlide.badgeIcon)}
              <span>{isAr ? activeSlide.badgeAr : activeSlide.badgeFr}</span>
            </span>

            <h1 className="font-display text-[42px] sm:text-5xl md:text-[64px] font-extrabold leading-[1.02] text-[#111111] mt-3.5 mb-2.5 tracking-[-1px]">
              {activeSlide.titleMain}
            </h1>

            <p className="text-[17px] text-[#333333] font-medium leading-relaxed m-0">
              {isAr ? activeSlide.descAr : activeSlide.descFr}
            </p>

            <ul className="my-4 inline-flex flex-col gap-2 items-center md:items-start text-[15px] font-semibold text-[#222222]">
              {(isAr ? activeSlide.featuresAr : activeSlide.featuresFr).map(
                (feat) => (
                  <li key={feat} className="inline-flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#c98a00] shrink-0" />
                    <span>{feat}</span>
                  </li>
                )
              )}
            </ul>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 my-4">
              <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#1a9a4a] bg-white/75 px-3.5 py-2 rounded-full shadow-xs">
                <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#1a9a4a] shrink-0" />
                <span>
                  {isAr
                    ? 'متوفر - توصيل سريع بأكادير'
                    : 'En Stock - Livraison Rapide Agadir'}
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-[18px]">
              <button
                type="button"
                onClick={() => handleViewProduct(activeSlide.productId)}
                className="inline-flex items-center gap-2 bg-[#f7b500] hover:bg-[#ffcc1a] text-[#111111] px-6 py-[13px] min-h-[46px] rounded-[12px] font-extrabold text-sm cursor-pointer transition-colors shadow-[0_10px_22px_rgba(247,181,0,0.45)]"
              >
                <span>{isAr ? 'عرض المنتج' : 'Voir Produit'}</span>
                {isAr ? (
                  <ArrowLeft className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onRequestQuote(`MOTORXIA ${activeSlide.productTitle}`)}
                className="inline-flex items-center gap-2 border-2 border-[#111111] bg-white/65 hover:bg-[#111111] hover:text-white text-[#111111] px-[22px] py-[11px] min-h-[46px] rounded-[12px] font-extrabold text-sm cursor-pointer transition-colors"
              >
                <span>{isAr ? 'طلب تسعيرة' : 'Demande Devis'}</span>
              </button>
            </div>
          </div>

          {/* Right Frameless Transparent Bottle Floating Directly Over Banner Background */}
          <div className="relative w-full max-w-[360px] h-[280px] md:h-[420px] flex items-center justify-center shrink-0 mt-2 md:mt-0">
            <span className="absolute top-[18px] end-[18px] z-20 bg-[#111111] text-[#f7b500] px-[13px] py-[7px] rounded-full font-extrabold text-[12px] tracking-wide shadow-[0_6px_15px_rgba(0,0,0,0.2)]">
              {isAr ? activeSlide.promoAr : activeSlide.promoFr}
            </span>

            <button
              type="button"
              onClick={() => handleViewProduct(activeSlide.productId)}
              aria-label={`MOTORXIA ${activeSlide.productTitle}`}
              className="relative flex items-center justify-center w-full h-full cursor-pointer"
            >
              <img
                src={activeSlide.imageSrc}
                alt={`MOTORXIA ${activeSlide.productTitle}`}
                referrerPolicy="no-referrer"
                className="h-[270px] md:h-[400px] w-auto object-contain select-none animate-hero-float drop-shadow-[0_25px_25px_rgba(0,0,0,0.35)]"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Left / Right Arrow Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#111111] shadow-md border border-zinc-200 absolute left-3 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#111111] shadow-md border border-zinc-200 absolute right-3 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Indicator Dots */}
      <div className="absolute bottom-[18px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Slide ${idx + 1}: ${s.titleMain}`}
            className={`h-[10px] rounded-full cursor-pointer transition-all duration-300 border-0 ${
              idx === current
                ? 'w-[30px] bg-[#f7b500] rounded-[10px]'
                : 'w-[10px] bg-black/25 hover:bg-black/45'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
