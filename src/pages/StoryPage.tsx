import React from 'react';
import { Lang, PageId } from '../types';
import { UI_COPY } from '../data/translations';
import { ArrowUpRight } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';

interface StoryPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({ lang, onNavigate }) => {
  const t = UI_COPY[lang];

  return (
    <div className="bg-brand-bg">
      <PageBanner
        eyebrow={t.storyPage.eyebrow}
        title={t.storyPage.title}
        subtitle={t.storyPage.subtitle}
      />

      {/* Alternating Editorial Two-Column Blocks */}
      <section className="py-[48px] lg:py-[75px]">
        <div className="site-container space-y-16 lg:space-y-24">
          {t.storyPage.blocks.map((block, idx) => {
            const reversed = idx % 2 === 1;
            const tiltClass = idx % 2 === 0 ? '-rotate-[1.5deg]' : 'rotate-[1.5deg]';
            return (
              <div
                key={block.eyebrow}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <p className="eyebrow-label text-brand-red mb-2">{block.eyebrow}</p>
                  <h2 className="font-heading text-[33px] lg:text-[40px] leading-[1.08] text-brand-text mb-4">
                    {block.heading}
                  </h2>
                  <p className="text-[15px] leading-[1.85] text-brand-muted">
                    {block.body}
                  </p>
                </div>

                <div className={`lg:col-span-6 flex justify-center ${reversed ? 'lg:order-1' : ''}`}>
                  <div
                    className={`p-2.5 bg-white border border-brand-border rounded-[8px] max-w-[480px] w-full transition-transform duration-200 ${tiltClass}`}
                  >
                    <img
                      src={block.image}
                      alt={block.alt}
                      className="w-full h-[280px] lg:h-[320px] object-cover rounded-[6px]"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-heading text-[15px] px-7 h-[48px] rounded-[6px] transition-colors"
            >
              <span>{t.nav.ctaMenu}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
