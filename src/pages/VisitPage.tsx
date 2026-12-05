import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { Lang } from '../types';
import { RESTAURANT_INFO } from '../data/restaurant';
import { UI_COPY } from '../data/translations';
import { PageBanner } from '../components/PageBanner';

interface VisitPageProps {
  lang: Lang;
}

export const VisitPage: React.FC<VisitPageProps> = ({ lang }) => {
  const t = UI_COPY[lang];

  return (
    <div className="bg-brand-bg">
      <PageBanner
        eyebrow={t.visitPage.eyebrow}
        title={t.visitPage.title}
        subtitle={t.visitPage.subtitle}
      />

      {/* Visit Details + Facade Photo */}
      <section className="py-[48px] lg:py-[75px]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-[8px] border border-brand-border bg-white flex items-start gap-4">
              <span className="w-11 h-11 rounded-[6px] bg-brand-red text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-[20px] text-brand-text">
                  {t.visitPage.addressTitle}
                </h2>
                <p className="text-[15px] text-brand-muted mt-1">
                  {RESTAURANT_INFO.address[lang]}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-[8px] border border-brand-border bg-white flex items-start gap-4">
              <span className="w-11 h-11 rounded-[6px] bg-brand-red text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-[20px] text-brand-text">
                  {t.visitPage.hoursTitle}
                </h2>
                <p className="text-[15px] text-brand-muted mt-1">
                  {RESTAURANT_INFO.hours[lang]}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-[8px] border border-brand-border bg-white flex items-start gap-4">
              <span className="w-11 h-11 rounded-[6px] bg-brand-red text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-[20px] text-brand-text">
                  {t.visitPage.phoneTitle}
                </h2>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="text-[16px] font-semibold text-brand-red hover:underline mt-1 inline-block"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-heading text-[14px] px-6 h-[46px] rounded-[6px] transition-colors"
              >
                <span>{t.visitPage.mapsCta}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-brand-yellow hover:bg-[oklch(0.81_0.17_87)] text-brand-text font-heading text-[14px] px-6 h-[46px] rounded-[6px] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t.visitPage.callCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <img
              src="/images/exterior-facade.jpg"
              alt="Façade du restaurant Sirène de l'Atlas à Agdal, Rabat"
              className="w-full h-[260px] object-cover rounded-[8px] border border-brand-border"
            />
            <img
              src="/images/interior-blue-lounge.jpg"
              alt="Intérieur bleu océan de Sirène de l'Atlas"
              className="w-full h-[260px] object-cover rounded-[8px] border border-brand-border"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
