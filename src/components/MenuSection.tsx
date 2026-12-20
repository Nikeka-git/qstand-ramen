import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Flame, Search, Sparkles, X } from 'lucide-react';
import {
  DRINK_ITEMS,
  KITCHEN_ITEMS,
  type DietFilter,
  type Lang,
  type MenuCategory,
  type MenuItem,
} from '../data/menu';
import { BRAND_LINKS, type SiteContent } from '../data/content';

interface MenuSectionProps {
  lang: Lang;
  content: SiteContent['menu'];
  activeCategory: MenuCategory;
  setActiveCategory: (category: MenuCategory) => void;
  onSelectDish: (dish: MenuItem) => void;
  notedIds: string[];
}

const CATEGORY_ORDER: MenuCategory[] = [
  'all-kitchen',
  'ramen-lagman',
  'wok-kazan',
  'manti-guotie',
  'drinks',
];

const FILTER_ORDER: DietFilter[] = ['all', 'signature', 'beef', 'chicken', 'spicy'];

export const MenuSection: React.FC<MenuSectionProps> = ({
  lang,
  content,
  activeCategory,
  setActiveCategory,
  onSelectDish,
  notedIds,
}) => {
  const [query, setQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredKitchen = useMemo(() => {
    return KITCHEN_ITEMS.filter((item) => {
      if (activeCategory !== 'all-kitchen' && activeCategory !== 'drinks') {
        if (item.category !== activeCategory) return false;
      }
      if (dietFilter === 'signature' && !item.tags?.some((t) => t === 'signature' || t === 'chef')) {
        return false;
      }
      if (dietFilter === 'beef' && item.protein !== 'beef') return false;
      if (dietFilter === 'chicken' && item.protein !== 'chicken') return false;
      if (dietFilter === 'spicy' && !item.tags?.includes('spicy')) return false;

      if (normalizedQuery) {
        const haystack = [
          item.name.ru,
          item.name.en,
          item.name.tr,
          item.originalName,
          item.description[lang],
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [activeCategory, dietFilter, lang, normalizedQuery]);

  const filteredDrinks = useMemo(() => {
    return DRINK_ITEMS.filter((item) => {
      if (!normalizedQuery) return true;
      const haystack = [
        item.name.ru,
        item.name.en,
        item.name.tr,
        item.originalName,
        item.description[lang],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [lang, normalizedQuery]);

  const groupedDrinks = useMemo(() => {
    const groups: Array<{ key: 'classic' | 'tea-juice' | 'water-mineral'; items: MenuItem[] }> = [
      { key: 'classic', items: [] },
      { key: 'tea-juice', items: [] },
      { key: 'water-mineral', items: [] },
    ];
    for (const item of filteredDrinks) {
      const target = groups.find((g) => g.key === item.drinkGroup);
      if (target) target.items.push(item);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [filteredDrinks]);

  const handleReset = () => {
    setQuery('');
    setDietFilter('all');
    setActiveCategory('all-kitchen');
  };

  return (
    <section
      id="menu"
      className="relative scroll-mt-[72px] border-t border-[#F5F0E8]/10 bg-[#12100E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[620px]">
            <p className="mb-3 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C6A477]">
              {content.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.5rem,4.6vw,4.1rem)] font-light leading-[1.02] text-[#F5F0E8]">
              {content.title}
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#A89F94]">
              {content.subtitle}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-[340px]">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#A89F94]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={content.searchPlaceholder}
              className="w-full rounded-full border border-[#F5F0E8]/15 bg-[#191714] py-3 pl-11 pr-10 text-[13.5px] text-[#F5F0E8] placeholder:text-[#A89F94]/70 transition-colors focus:border-[#C6A477] focus:outline-none"
              aria-label={content.searchPlaceholder}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#A89F94] hover:text-[#F5F0E8] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#F5F0E8]/12 pb-5">
          {CATEGORY_ORDER.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  if (cat === 'drinks') setDietFilter('all');
                }}
                className={`relative rounded-full px-5 py-2.5 text-[12px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                  active ? 'text-[#0D0C0B]' : 'text-[#A89F94] hover:text-[#F5F0E8]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menuCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#F5F0E8]"
                  />
                )}
                <span className="relative z-10">{content.tabs[cat]}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Filter Chips (hidden for drinks) */}
        {activeCategory !== 'drinks' && (
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {FILTER_ORDER.map((filter) => {
              const active = dietFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDietFilter(filter)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-all cursor-pointer ${
                    active
                      ? 'border-[#C84B31] bg-[#C84B31]/16 text-[#F5F0E8]'
                      : 'border-[#F5F0E8]/12 bg-transparent text-[#A89F94] hover:border-[#F5F0E8]/30 hover:text-[#F5F0E8]'
                  }`}
                >
                  {filter === 'signature' && <Sparkles className="h-3 w-3 text-[#C6A477]" />}
                  {filter === 'spicy' && <Flame className="h-3 w-3 text-[#C84B31]" />}
                  <span>{content.filters[filter]}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Menu Listing */}
        <AnimatePresence mode="wait">
          {activeCategory !== 'drinks' ? (
            <motion.div
              key={`kitchen-${activeCategory}-${dietFilter}-${normalizedQuery}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              {filteredKitchen.length === 0 ? (
                <div className="rounded-[4px] border border-[#F5F0E8]/10 bg-[#161412] px-6 py-16 text-center">
                  <p className="text-[15px] text-[#A89F94]">{content.emptyState}</p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 rounded-full border border-[#C6A477]/50 px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C6A477] hover:bg-[#C6A477] hover:text-[#0D0C0B] transition-colors cursor-pointer"
                  >
                    {content.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
                  {filteredKitchen.map((item) => {
                    const isNoted = notedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectDish(item)}
                        className="group flex w-full gap-4 sm:gap-5 border-b border-[#F5F0E8]/12 py-6 text-left transition-colors hover:border-[#C6A477]/45 cursor-pointer"
                      >
                        {item.image && (
                          <div className="relative h-[88px] w-[88px] sm:h-[112px] sm:w-[112px] shrink-0 overflow-hidden rounded-[6px] border border-[#C6A477]/22 bg-[radial-gradient(circle_at_center,#26211C_0%,#151311_100%)] p-1.5">
                            <img
                              src={item.image}
                              alt={item.name[lang]}
                              className="h-full w-full object-contain object-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.55)] contrast-[1.03] saturate-[1.04] transition-transform duration-700 group-hover:scale-[1.08]"
                            />
                            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F5F0E8]/10 rounded-[6px]" />
                          </div>
                        )}

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-3 sm:gap-4">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-editorial text-[21px] sm:text-[24px] font-normal leading-[1.15] text-[#F5F0E8] transition-colors group-hover:text-[#C6A477]">
                                  {item.name[lang]}
                                </h3>
                                {item.tags?.map((tag) => (
                                  <span
                                    key={tag}
                                    className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase ${
                                      tag === 'spicy'
                                        ? 'bg-[#C84B31]/20 text-[#FF8C73]'
                                        : tag === 'chef'
                                          ? 'bg-[#C6A477]/18 text-[#D8B98E]'
                                          : 'bg-[#F5F0E8]/10 text-[#F5F0E8]/90'
                                    }`}
                                  >
                                    {content.tags[tag]}
                                  </span>
                                ))}
                                {isNoted && (
                                  <span className="h-2 w-2 rounded-full bg-[#C84B31]" title={content.addedToNote} />
                                )}
                              </div>

                              {lang !== 'tr' && (
                                <p className="mt-1 text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#C6A477]/75">
                                  {item.originalName}
                                </p>
                              )}

                              <p className="mt-2 text-[13px] sm:text-[13.5px] leading-[1.58] text-[#A89F94] line-clamp-3">
                                {item.description[lang]}
                              </p>
                            </div>

                            <div className="shrink-0 text-right">
                              <p className="tabular-price font-editorial text-[21px] sm:text-[24px] font-medium text-[#F5F0E8]">
                                {item.price} <span className="text-[16px] sm:text-[18px] text-[#C6A477]">₺</span>
                              </p>
                              {item.calories && (
                                <p className="mt-1 text-[10.5px] text-[#A89F94]/80">
                                  {item.calories} {content.kcalUnit}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A89F94]/75">
                            <div className="flex flex-wrap items-center gap-2">
                              {item.weight && <span>{item.weight[lang]}</span>}
                              {item.allergens && item.allergens.length > 0 && (
                                <span className="text-[#C6A477]/80">
                                  · {item.allergens.map((a) => a[lang]).join(', ')}
                                </span>
                              )}
                            </div>
                            <span className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E8]/45 transition-colors group-hover:text-[#C6A477]">
                              {content.viewDish} →
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`drinks-${normalizedQuery}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-3"
            >
              {groupedDrinks.length === 0 ? (
                <div className="lg:col-span-3 rounded-[4px] border border-[#F5F0E8]/10 bg-[#161412] px-6 py-16 text-center">
                  <p className="text-[15px] text-[#A89F94]">{content.emptyState}</p>
                </div>
              ) : (
                groupedDrinks.map((group) => (
                  <div
                    key={group.key}
                    className="rounded-[4px] border border-[#F5F0E8]/10 bg-[#161412] p-7"
                  >
                    <h3 className="mb-5 border-b border-[#C6A477]/25 pb-3 font-editorial text-2xl font-normal text-[#C6A477]">
                      {content.drinkGroups[group.key]}
                    </h3>
                    <div className="divide-y divide-[#F5F0E8]/10">
                      {group.items.map((drink) => (
                        <div
                          key={drink.id}
                          className="flex items-center justify-between gap-3.5 py-3.5"
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            {drink.image && (
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-[#C6A477]/25 bg-[#F3ECE1] p-1.5">
                                <img
                                  src={drink.image}
                                  alt={drink.name[lang]}
                                  className="h-full w-full object-contain mix-blend-multiply"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="text-[14px] font-medium leading-snug text-[#F5F0E8]">
                                {drink.name[lang]}
                              </p>
                              <p className="mt-0.5 text-[11.5px] text-[#A89F94]">
                                {drink.description[lang]}
                              </p>
                            </div>
                          </div>
                          <span className="tabular-price shrink-0 font-editorial text-[20px] font-medium text-[#F5F0E8]">
                            {drink.price} <span className="text-[15px] text-[#C6A477]">₺</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom VAT & Live QR Menu Footer */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F0E8]/12 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] text-[#A89F94]">{content.vatNote}</p>
          <a
            href={BRAND_LINKS.qrMenu}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#C6A477] transition-colors hover:text-[#F5F0E8]"
          >
            <span>{content.qrLinkLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
