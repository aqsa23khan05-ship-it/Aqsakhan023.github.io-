import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { FLAVOR_WORLDS, type WorldId } from '../data/bakersData';

interface WorldExplorerProps {
  activeWorldId: WorldId;
  onSelectWorld: (id: WorldId) => void;
  onFilterMenuCategory: (id: WorldId) => void;
}

export function WorldExplorer({
  activeWorldId,
  onSelectWorld,
  onFilterMenuCategory,
}: WorldExplorerProps) {
  return (
    <section
      id="worlds"
      className="py-20 sm:py-28 bg-[#FFFDF7] text-[#1B254B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Story Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="text-sm font-bold text-[#D84329]">
              Four Cravings · One Jhansi Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1B254B]">
              One bakery counter, four vibrant flavor worlds.
            </h2>
            <p className="text-base sm:text-lg text-[#1B254B]/75 leading-relaxed">
              Just off Station Road in Civil Lines, The Bakers Factory brings together celebration cakes, smoky North Indian plates, chilled fizz, and glass candy jars under one lively roof.
            </p>

            <div className="pt-2 space-y-3 border-t border-[#1B254B]/10">
              <p className="text-sm font-semibold text-[#1B254B]">
                Select a world to preview its color mood:
              </p>
              <div className="flex flex-wrap gap-2">
                {FLAVOR_WORLDS.map((world) => {
                  const active = world.id === activeWorldId;
                  return (
                    <button
                      key={world.id}
                      type="button"
                      onClick={() => onSelectWorld(world.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 border ${
                        active
                          ? 'bg-[#1B254B] text-[#FFFDF7] border-[#1B254B]'
                          : 'bg-white text-[#1B254B] border-[#1B254B]/15 hover:border-[#1B254B]/40'
                      }`}
                    >
                      {world.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Staggered 4-World Showcase Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {FLAVOR_WORLDS.map((world, index) => {
              const isSelected = world.id === activeWorldId;
              const isCoral = world.id === 'north-indian';
              return (
                <motion.article
                  key={world.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => onSelectWorld(world.id)}
                  className={`group rounded-3xl p-5 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected ? 'ring-2 ring-[#2B3D73] ring-offset-4 ring-offset-[#FFFDF7]' : ''
                  } hover:-translate-y-1.5 shadow-sm hover:shadow-xl`}
                  style={{
                    backgroundColor: world.bgHex,
                    color: world.inkHex,
                  }}
                >
                  <div>
                    <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden mb-5 bg-[#FFFDF7]">
                      <img
                        src={world.image}
                        alt={world.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    </div>

                    <p className="text-xs font-bold opacity-85 mb-1.5">
                      0{index + 1}. {world.subheadline}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight mb-2">
                      {world.label}
                    </h3>
                    <p className="text-sm leading-relaxed opacity-90 mb-5">
                      {world.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-current/15 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold opacity-85">
                      {world.highlights[0]}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFilterMenuCategory(world.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isCoral
                          ? 'bg-[#FFFDF7] text-[#1B254B] hover:bg-[#FFD372]'
                          : 'bg-[#2B3D73] text-[#FFFDF7] hover:bg-[#1B254B]'
                      }`}
                    >
                      <span>View Menu</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
