import React, { useState } from 'react';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { Lang, PageId } from '../types';
import { UI_COPY } from '../data/translations';
import { RESTAURANT_INFO } from '../data/restaurant';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'ENG' },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  currentPage,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const tickerText = t.tickerItems.join('   ·   ') + '   ·   ';

  return (
    <header className="sticky top-0 z-50 bg-brand-bg border-b border-brand-border">
      {/* 31px Animated Announcement Ticker */}
      <div className="h-[31px] bg-brand-red text-white overflow-hidden flex items-center ticker-wrapper">
        <div className="ticker-track text-[11px] font-medium tracking-[1.8px] uppercase whitespace-nowrap">
          <span className="px-4">{tickerText}</span>
          <span className="px-4" aria-hidden="true">
            {tickerText}
          </span>
        </div>
      </div>

      {/* 94px Desktop / 82px Mobile Sticky Header */}
      <div className="site-container h-[82px] lg:h-[94px] flex items-center justify-between gap-4">
        {/* Real Restaurant Logo + Stacked Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded"
          aria-label="Sirène de l'Atlas - Accueil"
        >
          <img
            src="/images/logo-sirene.jpg"
            alt="Logo Sirène de l'Atlas"
            className="w-11 h-11 lg:w-12 lg:h-12 rounded-full object-cover border border-brand-border bg-white shrink-0"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[18px] lg:text-[21px] text-brand-text tracking-tight">
              {lang === 'ar' ? RESTAURANT_INFO.nameAr : "SIRÈNE DE L'ATLAS"}
            </span>
            <span className="text-[10px] uppercase tracking-[2.4px] text-brand-muted mt-1">
              {lang === 'ar' ? 'مطعم · أكدال الرباط' : 'RESTAURANT · RABAT'}
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {(
            [
              { id: 'menu', label: t.nav.menu },
              { id: 'story', label: t.nav.story },
              { id: 'visit', label: t.nav.visit },
            ] as { id: PageId; label: string }[]
          ).map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-[13px] font-medium uppercase tracking-[0.8px] transition-colors duration-200 hover:text-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded px-1 py-0.5 ${
                  active ? 'text-brand-red' : 'text-brand-text'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Bordered Language Switcher */}
          <div
            className="inline-flex items-center border border-brand-border rounded-[6px] bg-white px-1.5 py-1 gap-1"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="w-3.5 h-3.5 text-brand-red mx-1 shrink-0" aria-hidden="true" />
            {LANG_OPTIONS.map((opt) => {
              const isSelected = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-[4px] transition-colors duration-150 ${
                    isSelected
                      ? 'bg-brand-red text-white'
                      : 'text-brand-text hover:text-brand-red'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => handleNav('menu')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-hover text-white font-heading text-[13px] px-4 h-[40px] rounded-[6px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
          >
            <span>{t.nav.ctaMenu}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-brand-border text-brand-text hover:border-brand-red hover:text-brand-red transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-border bg-brand-bg px-5 py-4 flex flex-col gap-3">
          {(
            [
              { id: 'home', label: lang === 'ar' ? 'الرئيسية' : lang === 'en' ? 'Home' : 'Accueil' },
              { id: 'menu', label: t.nav.menu },
              { id: 'story', label: t.nav.story },
              { id: 'visit', label: t.nav.visit },
            ] as { id: PageId; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`text-start font-heading text-[16px] py-2 border-b border-brand-border/60 transition-colors ${
                currentPage === item.id ? 'text-brand-red' : 'text-brand-text'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('menu')}
            className="mt-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-heading text-[14px] h-[44px] rounded-[6px]"
          >
            <span>{t.nav.ctaMenu}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
};
