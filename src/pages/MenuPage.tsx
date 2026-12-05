import React from 'react';
import { CategoryId, Lang } from '../types';
import { PageBanner } from '../components/PageBanner';
import { MENU_CATEGORIES, MENU_DISHES } from '../data/menu';
import { UI_COPY } from '../data/translations';
import { RESTAURANT_INFO } from '../data/restaurant';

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

      {/* Centered Emblem + Pill Category Filters */}
      <section className="py-12 lg:py-16">
        <div className="site-container">
          <div className="flex flex-col items-center text-center mb-10">
            <img
              src="/images/logo-sirene.jpg"
              alt="Sirène de l'Atlas Logo"
              className="w-24 h-24 rounded-full object-cover border-2 border-brand-red mb-3"
            />
            <h2 className="font-heading text-[24px] text-brand-text">
              {lang === 'ar' ? RESTAURANT_INFO.nameAr : RESTAURANT_INFO.name}
            </h2>
            <p className="text-[13px] text-brand-muted mt-1">{t.menuPage.note}</p>

            {/* Category Pills */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-7" role="tablist">
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors duration-150 ${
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
          </div>

          {/* Responsive Horizontal Dish Rows */}
          <div className="space-y-12">
            {activeGroups.map((group) => {
              const dishes = MENU_DISHES.filter((d) => d.category === group.id);
              return (
                <div key={group.id}>
                  <h3 className="font-heading text-[26px] lg:text-[30px] text-brand-red border-b border-brand-border pb-2.5 mb-6">
                    {group.label[lang]}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {dishes.map((dish) => (
                      <article
                        key={dish.id}
                        className="flex items-start gap-4 p-3.5 rounded-[8px] border border-brand-border bg-white"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name[lang]}
                          className="w-[120px] h-[90px] lg:w-[144px] lg:h-[104px] object-cover rounded-[6px] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="font-heading text-[20px] lg:text-[23px] text-brand-text leading-tight">
                              {dish.name[lang]}
                            </h4>
                            <span className="font-heading text-[17px] text-brand-red shrink-0">
                              {dish.price}
                            </span>
                          </div>
                          <p className="text-[13px] text-brand-muted leading-[1.6] mt-1.5">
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
