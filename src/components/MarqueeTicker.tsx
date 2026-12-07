import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const MARQUEE_ITEMS = [
  'Freshly Baked Custom Cakes',
  'North Indian Kitchen',
  'Chilled Soft Drinks & Shakes',
  'Nostalgic Candy Jars',
  'Station Road · Civil Lines, Jhansi',
  'Open Daily 10 AM – 10:30 PM',
];

export function MarqueeTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const subtleShift = useTransform(scrollYProgress, [0, 1], [0, -140]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden bg-[#2B3D73] text-[#FFD372] py-4 border-y border-[#1B254B]/20 select-none"
      aria-label="Highlights ticker"
    >
      <motion.div style={{ x: subtleShift }} className="w-full">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="font-display text-base sm:text-lg font-bold tracking-tight px-5 whitespace-nowrap">
                {item}
              </span>
              <span
                className="inline-block w-2 h-2 rounded-full bg-[#F15B40] shrink-0"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
