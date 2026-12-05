import React from 'react';
import { CategoryId, Lang } from '../types';
import { MENU_CATEGORIES, MENU_DISHES } from '../data/menu';
import { UI_COPY } from '../data/translations';
import { PageBanner } from '../components/PageBanner';

interface MenuPageProps {
  lang: Lang;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  lang,
  selectedCategory,
  onSelectCategory,
}) => {
  const t = UI_COPY[lang];
  const activeGroups = MENU_CATEGORIES.filter(
    (c) => c.id !== 'all' && (selectedCategory === 'all' || selectedCategory === c.id)
  );

  return (
    <div className="bg-brand-bg">
      <PageBanner
        eyebrow={t.menuPage.eyebrow}
        title={t.menuPage.title}
        subtitle={t.menuPage.subtitle}
      />

      {/* Compact Pill Category Filters + Immediate Dish Grid */}
      <section className="py-6 lg:py-8">
        <div className="site-container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div className="flex flex-wrap gap-2" role="tablist">
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-brand-red text-white border border-brand-red'
                        : 'bg-white text-brand-text border border-brand-border hover:border-brand-red hover:text-brand-red'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                );
              })}
            </div>
            <p className="text-[12px] text-brand-muted shrink-0">{t.menuPage.note}</p>
          </div>

          {/* Responsive Horizontal Dish Rows */}
          <div className="space-y-10">
            {activeGroups.map((group) => {
              const dishes = MENU_DISHES.filter((d) => d.category === group.id);
              return (
                <div key={group.id}>
                  <h2 className="font-heading text-[24px] lg:text-[28px] text-brand-red border-b border-brand-border pb-2 mb-5">
                    {group.label[lang]}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dishes.map((dish) => (
                      <article
                        key={dish.id}
                        className="flex items-start gap-4 p-3 rounded-[8px] border border-brand-border bg-white"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name[lang]}
                          className="w-[136px] h-[108px] lg:w-[172px] lg:h-[128px] object-cover rounded-[6px] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-heading text-[19px] lg:text-[22px] text-brand-text leading-tight">
                              {dish.name[lang]}
                            </h3>
                            <span className="font-heading text-[16px] text-brand-red shrink-0">
                              {dish.price}
                            </span>
                          </div>
                          <p className="text-[13px] text-brand-muted leading-[1.55] mt-1">
                            {dish.description[lang]}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
