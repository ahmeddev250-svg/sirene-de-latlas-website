import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Compass,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react';
import { CategoryId, Lang, PageId } from '../types';
import { FAQ_ITEMS, HERO_SLIDES, REEL_VIDEOS } from '../data/restaurant';
import { MENU_CATEGORIES, MENU_DISHES } from '../data/menu';
import { UI_COPY } from '../data/translations';

interface HomePageProps {
  lang: Lang;
  onNavigate: (page: PageId, category?: CategoryId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  const t = UI_COPY[lang];
  const [slideIdx, setSlideIdx] = useState(0);
  const [showcaseStart, setShowcaseStart] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [groupSubmitted, setGroupSubmitted] = useState(false);

  const currentSlide = HERO_SLIDES[slideIdx];
  const featuredDishes = MENU_DISHES.filter((d) => d.featured);
  const exploreCategories = MENU_CATEGORIES.filter((c) => c.id !== 'all');

  const handlePrevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevShowcase = () => {
    setShowcaseStart((prev) => (prev - 1 + featuredDishes.length) % featuredDishes.length);
  };

  const handleNextShowcase = () => {
    setShowcaseStart((prev) => (prev + 1) % featuredDishes.length);
  };

  const orderedShowcase = Array.from({ length: Math.min(4, featuredDishes.length) }, (_, idx) => {
    const actualIdx = (showcaseStart + idx) % featuredDishes.length;
    return {
      dish: featuredDishes[actualIdx],
      num: String(actualIdx + 1).padStart(2, '0'),
    };
  });

  const quickIcons = [UtensilsCrossed, Compass, MapPin];

  return (
    <div>
      {/* 6. Opening Photograph & 3-State Slideshow */}
      <section className="relative w-full">
        <div className="relative w-full h-[590px] lg:h-[640px] overflow-hidden bg-brand-dark">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt[lang]}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          {/* Left-to-right readability overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                lang === 'ar'
                  ? 'linear-gradient(270deg, rgba(16,14,14,0.88) 0%, rgba(16,14,14,0.68) 48%, rgba(16,14,14,0.18) 100%)'
                  : 'linear-gradient(90deg, rgba(16,14,14,0.88) 0%, rgba(16,14,14,0.68) 48%, rgba(16,14,14,0.18) 100%)',
            }}
          />

          {/* Stacked 4-line Headline + Supporting Text + 2 CTAs */}
          <div className="site-container relative z-10 h-full flex flex-col justify-center pb-10">
            <div key={currentSlide.id} className="max-w-[650px] animate-slide-reveal">
              <h1 className="font-heading hero-headline mb-4">
                <span className="block text-white">{currentSlide.line1[lang]}</span>
                <span className="block text-white">{currentSlide.line2[lang]}</span>
                <span className="block text-brand-yellow">{currentSlide.line3[lang]}</span>
                <span className="block text-brand-yellow">{currentSlide.line4[lang]}</span>
              </h1>

              <p className="text-white/90 text-[15px] leading-[1.7] max-w-[490px] mb-6">
                {currentSlide.subtitle[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-[12px]">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2 bg-brand-yellow hover:bg-[oklch(0.81_0.17_87)] text-brand-text font-heading text-[14px] px-6 h-[46px] rounded-[6px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{t.hero.ctaMenu}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="inline-flex items-center gap-2 border border-white/60 hover:border-white hover:bg-white/10 text-white font-heading text-[14px] px-6 h-[46px] rounded-[6px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{t.hero.ctaVisit}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Counter & Circular Prev/Next Controls */}
          <div className="site-container absolute bottom-4 inset-x-0 z-10 flex items-center justify-between">
            <span className="font-heading text-[13px] tracking-[2px] text-white/85">
              {String(slideIdx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-full bg-brand-dark/80 hover:bg-brand-red text-white border border-white/25 flex items-center justify-center transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next slide"
                className="w-10 h-10 rounded-full bg-brand-dark/80 hover:bg-brand-red text-white border border-white/25 flex items-center justify-center transition-colors duration-200"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Charcoal 3-Tab Strip */}
        <div className="bg-brand-dark border-t border-white/10">
          <div className="site-container grid grid-cols-3">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`h-[52px] lg:h-[57px] text-[12px] lg:text-[13px] font-heading tracking-[0.6px] px-2 transition-colors border-t-[3px] truncate ${
                    active
                      ? 'border-brand-yellow text-brand-yellow bg-white/[0.03]'
                      : 'border-transparent text-white/70 hover:text-white'
                  }`}
                >
                  {slide.tabLabel[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Quick-Link Row & Slim Info Bar */}
      <section className="py-[48px] lg:py-[75px] bg-brand-bg">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
            {t.quickLinks.items.map((item, idx) => {
              const Icon = quickIcons[idx];
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="lift-card text-start bg-white border border-brand-border rounded-[6px] px-[24px] py-[20px] flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-[6px] border border-brand-red/30 text-brand-red flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-heading text-[18px] text-brand-text leading-tight">
                        {item.title}
                      </h2>
                      <p className="text-[13px] text-brand-muted mt-1 leading-snug">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-brand-red shrink-0 mt-1" aria-hidden="true" />
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Category Exploration Grid */}
      <section className="pb-[48px] lg:pb-[75px] bg-brand-bg">
        <div className="site-container">
          <div className="mb-8">
            <p className="eyebrow-label text-brand-red mb-2">{t.categories.eyebrow}</p>
            <h2 className="font-heading text-[33px] lg:text-[40px] leading-[1.08] text-brand-text">
              {t.categories.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
            {exploreCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate('menu', cat.id)}
                className="lift-card group text-start bg-white border border-brand-border rounded-[8px] overflow-hidden flex items-center gap-4 p-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
              >
                <img
                  src={cat.image}
                  alt={cat.label[lang]}
                  className="w-[96px] h-[84px] object-cover rounded-[6px] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="eyebrow-label text-brand-red mb-1">
                    {cat.eyebrow?.[lang]}
                  </p>
                  <h3 className="font-heading text-[20px] text-brand-text leading-tight group-hover:text-brand-red transition-colors">
                    {cat.label[lang]}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-brand-red shrink-0" aria-hidden="true" />
              </button>
            ))}

            {/* Dark Charcoal FULL MENU Card */}
            <button
              type="button"
              onClick={() => onNavigate('menu', 'all')}
              className="lift-card text-start bg-brand-dark border border-brand-dark rounded-[8px] p-6 flex items-center justify-between gap-4 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
            >
              <div>
                <h3 className="font-heading text-[24px] text-brand-yellow leading-tight">
                  {t.categories.fullMenuTitle} →
                </h3>
                <p className="text-[13px] text-white/75 mt-1">{t.categories.fullMenuSub}</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-brand-yellow shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Numbered Dark Showcase Carousel */}
      <section className="py-[48px] lg:py-[75px] bg-brand-dark text-white">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow-label text-brand-yellow mb-2">{t.showcase.eyebrow}</p>
              <h2 className="font-heading text-[33px] lg:text-[40px] leading-[1.08] text-white">
                {t.showcase.title}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrevShowcase}
                aria-label="Previous dish"
                className="w-10 h-10 rounded-full bg-brand-red hover:bg-brand-red-hover text-white flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextShowcase}
                aria-label="Next dish"
                className="w-10 h-10 rounded-full bg-brand-red hover:bg-brand-red-hover text-white flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {orderedShowcase.map(({ dish, num }) => (
              <div
                key={dish.id}
                className="lift-card bg-[oklch(0.21_0.005_40)] border border-white/10 rounded-[8px] overflow-hidden flex flex-col"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name[lang]}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 start-3 font-heading text-[38px] leading-none text-brand-yellow drop-shadow">
                    {num}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="font-heading text-[21px] text-white leading-snug">
                        {dish.name[lang]}
                      </h3>
                      <span className="font-heading text-[15px] text-brand-yellow shrink-0">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-[13px] text-white/75 leading-[1.6] mb-5">
                      {dish.description[lang]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu', dish.category)}
                    className="inline-flex items-center justify-center gap-1.5 w-full h-[40px] rounded-[6px] border border-white/25 hover:border-brand-yellow hover:text-brand-yellow text-white font-heading text-[13px] transition-colors"
                  >
                    <span>{t.showcase.cta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Highlights Row */}
      <section className="py-[48px] lg:py-[75px] bg-brand-subtle border-y border-brand-border">
        <div className="site-container">
          <p className="eyebrow-label text-brand-red mb-6">{t.pillars.eyebrow}</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {t.pillars.items.map((item) => (
              <div key={item.value} className="border-s-2 border-brand-red ps-4">
                <p className="font-heading text-[32px] lg:text-[40px] text-brand-text leading-none">
                  {item.value}
                </p>
                <p className="text-[14px] text-brand-muted mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Groups & Gatherings Inquiry Block */}
      <section className="py-[48px] lg:py-[75px] bg-brand-bg">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow-label text-brand-red mb-2">{t.groups.eyebrow}</p>
            <h2 className="font-heading text-[33px] lg:text-[40px] leading-[1.08] text-brand-text mb-4">
              {t.groups.title}
            </h2>
            <p className="text-[15px] leading-[1.85] text-brand-muted mb-6">
              {t.groups.body}
            </p>
            <img
              src="/images/interior-dining.jpg"
              alt={t.groups.title}
              className="w-full h-[220px] object-cover rounded-[8px] border border-brand-border"
            />
          </div>

          <div className="lg:col-span-7 bg-brand-subtle border border-brand-border rounded-[8px] p-6 lg:p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setGroupSubmitted(true);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <label htmlFor="grp-name" className="block text-[12px] font-semibold uppercase tracking-wide mb-1.5">
                  {t.groups.nameLabel}
                </label>
                <input
                  id="grp-name"
                  type="text"
                  required
                  className="w-full h-[44px] px-3.5 rounded-[6px] border border-brand-border bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-red"
                />
              </div>
              <div>
                <label htmlFor="grp-contact" className="block text-[12px] font-semibold uppercase tracking-wide mb-1.5">
                  {t.groups.contactLabel}
                </label>
                <input
                  id="grp-contact"
                  type="text"
                  required
                  className="w-full h-[44px] px-3.5 rounded-[6px] border border-brand-border bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-red"
                />
              </div>
              <div>
                <label htmlFor="grp-date" className="block text-[12px] font-semibold uppercase tracking-wide mb-1.5">
                  {t.groups.dateLabel}
                </label>
                <input
                  id="grp-date"
                  type="date"
                  required
                  className="w-full h-[44px] px-3.5 rounded-[6px] border border-brand-border bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-red"
                />
              </div>
              <div>
                <label htmlFor="grp-guests" className="block text-[12px] font-semibold uppercase tracking-wide mb-1.5">
                  {t.groups.guestsLabel}
                </label>
                <input
                  id="grp-guests"
                  type="number"
                  min={4}
                  max={80}
                  defaultValue={8}
                  required
                  className="w-full h-[44px] px-3.5 rounded-[6px] border border-brand-border bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-red"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="grp-occasion" className="block text-[12px] font-semibold uppercase tracking-wide mb-1.5">
                  {t.groups.occasionLabel}
                </label>
                <textarea
                  id="grp-occasion"
                  rows={3}
                  className="w-full p-3.5 rounded-[6px] border border-brand-border bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-red"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-heading text-[14px] px-7 h-[46px] rounded-[6px] transition-colors"
                >
                  <span>{t.groups.submitBtn}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {groupSubmitted && (
                <p className="sm:col-span-2 text-[13px] font-medium text-brand-red bg-white border border-brand-red/30 rounded-[6px] px-4 py-3">
                  {t.groups.confirmMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Continuous Horizontal Scrolling Vertical Photo Strip */}
      <section className="py-[48px] lg:py-[64px] bg-brand-subtle overflow-hidden">
        <div className="site-container mb-8">
          <p className="eyebrow-label text-brand-red mb-2">{t.reel.eyebrow}</p>
          <h2 className="font-heading text-[33px] lg:text-[40px] leading-[1.08] text-brand-text">
            {t.reel.title}
          </h2>
        </div>

        <div className="marquee-wrapper overflow-hidden">
          <div className="marquee-track px-4">
            {[...REEL_VIDEOS, ...REEL_VIDEOS].map((item, idx) => (
              <div
                key={`${item.video}-${idx}`}
                className="relative w-[210px] h-[370px] lg:w-[240px] lg:h-[420px] rounded-[8px] overflow-hidden shrink-0 bg-brand-dark"
              >
                <video
                  src={item.video}
                  poster={item.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={item.caption[lang]}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                  <p className="font-heading text-[15px] text-white">
                    {item.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Left-Aligned FAQ Accordion */}
      <section className="py-[48px] lg:py-[75px] bg-brand-bg">
        <div className="site-container">
          <div className="max-w-[820px]">
            <p className="eyebrow-label text-brand-red mb-2">{t.faq.eyebrow}</p>
            <h2 className="font-heading text-[33px] lg:text-[40px] leading-[1.08] text-brand-text mb-8">
              {t.faq.title}
            </h2>

            <div className="border-t border-brand-border">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question.fr} className="border-b border-brand-border">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center gap-3.5 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                    >
                      <ChevronDown
                        className={`w-5 h-5 text-brand-red shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-heading text-[18px] lg:text-[20px] text-brand-text">
                        {item.question[lang]}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-5 ps-9 text-[15px] leading-[1.8] text-brand-muted">
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
