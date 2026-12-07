import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO, FLAVOR_WORLDS, type FlavorWorld, type WorldId } from '../data/bakersData';

interface HeroSectionProps {
  activeWorld: FlavorWorld;
  onSelectWorld: (id: WorldId) => void;
  onQuickAddSignature: (itemId: string) => void;
}

export function HeroSection({
  activeWorld,
  onSelectWorld,
  onQuickAddSignature,
}: HeroSectionProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const isCoralBg = activeWorld.id === 'north-indian';

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="top"
      className="relative min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center"
      style={{
        backgroundColor: activeWorld.bgHex,
        color: activeWorld.inkHex,
      }}
    >
      {/* Subtle geometric background accents (compositor-friendly, non-distracting) */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeWorld.accentHex }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-20 w-[340px] h-[340px] rounded-full opacity-20 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeWorld.surfaceHex }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 w-full">
        {/* Interactive World Switcher Controls */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {FLAVOR_WORLDS.map((world) => {
            const isActive = world.id === activeWorld.id;
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => onSelectWorld(world.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? 'bg-[#2B3D73] text-[#FFFDF7] shadow-md scale-[1.02]'
                    : isCoralBg
                      ? 'bg-[#FFFDF7]/20 text-[#FFFDF7] hover:bg-[#FFFDF7]/30'
                      : 'bg-[#FFFDF7]/70 text-[#1B254B] hover:bg-[#FFFDF7]'
                }`}
              >
                {world.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typography & CTA Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold opacity-90">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Station Road, Civil Lines, Jhansi</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS_INFO.hours}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeWorld.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <p className="text-sm font-bold tracking-wide opacity-90">
                  {activeWorld.subheadline}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold leading-[1.05] tracking-tight">
                  {activeWorld.headline}
                </h1>
                <p className="text-base sm:text-lg leading-relaxed max-w-xl opacity-95">
                  {activeWorld.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Unboxed metadata highlights */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold opacity-90 pt-1">
              {activeWorld.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {idx < activeWorld.highlights.length - 1 && (
                    <span aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>

            {/* Primary CTA + Secondary Action */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2B3D73] text-[#FFFDF7] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 hover:bg-[#1B254B] hover:-translate-y-0.5 transition-all duration-200 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFDF7]"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onQuickAddSignature(activeWorld.signatureItemId)}
                className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer border-2 ${
                  isCoralBg
                    ? 'border-[#FFFDF7] text-[#FFFDF7] hover:bg-[#FFFDF7] hover:text-[#1B254B]'
                    : 'border-[#2B3D73] text-[#2B3D73] bg-[#FFFDF7]/60 hover:bg-[#FFFDF7]'
                }`}
              >
                <span>Order Signature Pick</span>
              </button>
            </div>
          </div>

          {/* Right 3D Interactive Showcase Image */}
          <div className="lg:col-span-6">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              className="relative mx-auto max-w-xl"
              style={{ perspective: '1000px' }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorld.id}
                  initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.96, rotate: 2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="animate-float-slow rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFFDF7]/85 bg-[#FFFDF7]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF8E6]">
                    <img
                      src={activeWorld.image}
                      alt={activeWorld.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
