import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2B3D73] text-[#FFD372] px-6 select-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-md"
          >
            <p className="text-sm font-medium tracking-wide text-[#88C1F8] mb-3">
              Station Road · Civil Lines, Jhansi
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#FFD372] mb-6">
              The Bakers Factory
            </h2>
            <div className="w-48 h-1.5 mx-auto bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FFD372] transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <p className="mt-3 text-xs font-semibold tabular-nums text-[#FFFDF7]/80">
              {progress}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
