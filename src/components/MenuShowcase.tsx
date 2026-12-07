import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { MENU_ITEMS, type MenuItem, type WorldId } from '../data/bakersData';

interface MenuShowcaseProps {
  selectedCategory: WorldId | 'all';
  onSelectCategory: (category: WorldId | 'all') => void;
  onAddToBag: (item: MenuItem) => void;
}

const CATEGORY_TABS: Array<{ id: WorldId | 'all'; label: string }> = [
  { id: 'all', label: 'All Menu' },
  { id: 'cakes', label: 'Cakes & Pastries' },
  { id: 'north-indian', label: 'North Indian' },
  { id: 'drinks', label: 'Soft Drinks & Shakes' },
  { id: 'candies', label: 'Candies & Treats' },
];

export function MenuShowcase({
  selectedCategory,
  onSelectCategory,
  onAddToBag,
}: MenuShowcaseProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const handleAdd = (item: MenuItem) => {
    onAddToBag(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FFF7E6] text-[#1B254B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-bold text-[#D84329]">
              Daily Fresh Menu · Order Online or Dine In
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08]">
              Pick your favorites from the counter.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#FFFDF7] border border-[#1B254B]/10"
            role="tablist"
            aria-label="Filter menu by category"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B3D73] ${
                    active
                      ? 'bg-[#2B3D73] text-[#FFFDF7] shadow-sm'
                      : 'text-[#1B254B]/75 hover:text-[#1B254B] hover:bg-[#FFD372]/25'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visibleItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            const imgBroken = brokenImages[item.id];
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#FFFDF7] rounded-3xl border border-[#1B254B]/10 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  {/* Uniform 4:3 Image Frame with fallback */}
                  <div
                    className="aspect-[4/3] w-full overflow-hidden relative"
                    style={{ backgroundColor: item.accentHex }}
                  >
                    {!imgBroken ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#1B254B]">
                        <span className="font-display text-xl font-extrabold">
                          {item.name}
                        </span>
                        <span className="text-xs font-semibold opacity-80 mt-1">
                          {item.categoryLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body — Zero-Pill Unboxed Metadata */}
                  <div className="p-6 pb-4 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1B254B]/65">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.unit}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dietary}</span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold tracking-tight text-[#1B254B]">
                      {item.name}
                    </h3>

                    <p className="text-sm text-[#1B254B]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Price + Add Action Row */}
                <div className="px-6 py-4 border-t border-[#1B254B]/8 flex items-center justify-between gap-4">
                  <span className="font-display text-xl font-extrabold tabular-nums text-[#1B254B]">
                    ₹{item.price}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B3D73] ${
                      isAdded
                        ? 'bg-[#2B3D73] text-[#FFD372]'
                        : 'bg-[#FFD372] text-[#1B254B] hover:bg-[#F15B40] hover:text-[#FFFDF7]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
