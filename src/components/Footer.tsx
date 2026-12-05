import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Facebook, MapPin, Phone } from 'lucide-react';
import { CategoryId, Lang, PageId } from '../types';
import { UI_COPY } from '../data/translations';
import { RESTAURANT_INFO } from '../data/restaurant';

interface FooterProps {
  lang: Lang;
  onNavigate: (page: PageId, category?: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const t = UI_COPY[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-brand-burgundy text-white overflow-hidden pt-14 pb-10 transition-colors duration-200">
      <div className="site-container relative z-10">
        {/* Top Row: CTA + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/15 items-start">
          <div className="lg:col-span-7">
            <p className="eyebrow-label text-brand-yellow mb-3">{t.footer.eyebrow}</p>
            <h2 className="font-heading text-[34px] md:text-[42px] leading-[1.06] text-white mb-6">
              {t.footer.headline}
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-heading text-[14px] px-6 h-[46px] rounded-[6px] transition-colors"
              >
                <span>{t.footer.btnMenu}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-yellow hover:bg-[oklch(0.81_0.17_87)] text-brand-text font-heading text-[14px] px-6 h-[46px] rounded-[6px] transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{t.footer.btnVisit}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-burgundy-dark border border-white/10 rounded-[8px] p-6 transition-colors duration-200">
            <p className="eyebrow-label text-brand-yellow mb-2">{t.footer.newsletterTitle}</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 mt-3">
              <label htmlFor="footer-email" className="sr-only">
                {t.footer.newsletterTitle}
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.newsletterPlaceholder}
                className="flex-1 h-[44px] px-3.5 rounded-[6px] bg-white text-brand-text text-[14px] placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-yellow"
              />
              <button
                type="submit"
                className="h-[44px] px-5 rounded-[6px] bg-brand-yellow hover:bg-[oklch(0.81_0.17_87)] text-brand-text font-heading text-[13px] transition-colors shrink-0"
              >
                {t.footer.newsletterBtn}
              </button>
            </form>
            {subscribed && (
              <p className="text-[13px] text-brand-yellow mt-3">{t.footer.newsletterSuccess}</p>
            )}
          </div>
        </div>

        {/* Middle 4-Column Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/15 text-[14px]">
          <div>
            <h3 className="font-heading text-[15px] text-brand-yellow mb-4">
              {t.footer.cols.restaurant}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {lang === 'ar' ? 'الرئيسية' : lang === 'en' ? 'Home' : 'Accueil'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {t.nav.story}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {t.nav.visit}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[15px] text-brand-yellow mb-4">
              {t.footer.cols.cuisine}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', 'poissons')}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {lang === 'ar' ? 'أسماك طازجة' : lang === 'en' ? 'Fresh Fish' : 'Poissons Vitrine'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', 'mkilat')}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {lang === 'ar' ? 'مقيلات ومقليات' : lang === 'en' ? "M'kilat & Fry" : "M'kilat & Fritures"}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', 'paella')}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {lang === 'ar' ? 'باييلا وباستا' : lang === 'en' ? 'Paella & Pasta' : 'Paellas & Pasta'}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[15px] text-brand-yellow mb-4">
              {t.footer.cols.info}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>{RESTAURANT_INFO.hours[lang]}</li>
              <li>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li>{lang === 'ar' ? 'لا أسماك مجمدة' : lang === 'en' ? 'Zero frozen fish' : 'Aucun poisson congelé'}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[15px] text-brand-yellow mb-4">
              {t.footer.cols.visit}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>{RESTAURANT_INFO.address[lang]}</li>
              <li>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-yellow hover:underline"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Tagline, Social Buttons, Copyright */}
        <div className="pt-8 flex flex-col items-center text-center gap-5">
          <p className="eyebrow-label text-white/80">{t.footer.tagline}</p>

          <div className="flex items-center gap-3">
            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Sirène de l'Atlas"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Sirène de l'Atlas"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps Sirène de l'Atlas"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_INFO.phoneHref}
              aria-label="Appeler Sirène de l'Atlas"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          <p className="text-[13px] text-white/70">{t.footer.copyright}</p>
        </div>
      </div>

      {/* Subtle Large Background Wordmark Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none font-heading text-[11vw] leading-none text-white/[0.04] text-center whitespace-nowrap mt-4"
      >
        SIRÈNE DE L&apos;ATLAS
      </div>
    </footer>
  );
};
