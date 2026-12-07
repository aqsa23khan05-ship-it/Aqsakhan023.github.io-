import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/bakersData';

const CRAFT_PILLARS = [
  {
    number: '01',
    title: 'Oven-Fresh Every Morning',
    detail:
      'Sponges, butter cookies, and celebration tiers baked daily in small batches so every slice stays feather-light.',
    accent: '#FFD372',
    textInk: '#1B254B',
  },
  {
    number: '02',
    title: 'Authentic North Indian Spice',
    detail:
      'Whole roasted spices, slow-simmered dal makhani, and hand-stretched tandoor naans cooked hot to order.',
    accent: '#F15B40',
    textInk: '#FFFDF7',
  },
  {
    number: '03',
    title: 'Ice-Cold Fizzy & Velvet Pours',
    detail:
      'Sparkling citrus soft drinks, garden-fresh mint mojitos, and double-blended espresso chocolate frappes.',
    accent: '#88C1F8',
    textInk: '#1B254B',
  },
  {
    number: '04',
    title: 'Jars of Nostalgia & Gifting',
    detail:
      'Colorful fruit jellies, swirling peppermints, chocolate-dipped caramel toffees, and festive Jhansi hampers.',
    accent: '#F9B4C4',
    textInk: '#1B254B',
  },
];

export function CraftStorySection() {
  return (
    <section
      id="story"
      className="py-20 sm:py-28 bg-[#2B3D73] text-[#FFFDF7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-bold text-[#FFD372]">
              Crafted in Civil Lines · Loved Across Jhansi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#FFFDF7]">
              Why Jhansi celebrates at The Bakers Factory.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-1">
            <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums text-[#FFD372]">
              10 AM – 10:30 PM
            </p>
            <p className="text-sm text-[#FFFDF7]/85">
              Baked fresh every morning · {BUSINESS_INFO.landmark}, Civil Lines
            </p>
          </div>
        </div>

        {/* 4-Card Infographic Breakdown inspired by Mana's Educational Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CRAFT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between min-h-[250px] transition-transform duration-200 hover:-translate-y-1"
              style={{
                backgroundColor: pillar.accent,
                color: pillar.textInk,
              }}
            >
              <div>
                <p className="font-display text-3xl font-extrabold tabular-nums opacity-90 mb-4">
                  {pillar.number}.
                </p>
                <h3 className="font-display text-xl font-extrabold tracking-tight mb-2.5">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed opacity-90">{pillar.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
