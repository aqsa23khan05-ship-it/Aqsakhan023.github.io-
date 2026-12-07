import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakersData';

interface FallingTreat {
  id: number;
  x: number;
  y: number;
  speed: number;
  kind: 'cake' | 'curry' | 'drink' | 'candy';
}

const KIND_COLORS: Record<FallingTreat['kind'], string> = {
  cake: '#FFD372',
  curry: '#F15B40',
  drink: '#88C1F8',
  candy: '#F9B4C4',
};

const KIND_LABELS: Record<FallingTreat['kind'], string> = {
  cake: 'Cake',
  curry: 'Naan',
  drink: 'Fizz',
  candy: 'Candy',
};

export function PlayfulFooter() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [basketX, setBasketX] = useState(50);
  const [treats, setTreats] = useState<FallingTreat[]>([]);
  const arenaRef = useRef<HTMLDivElement>(null);
  const basketRef = useRef(50);

  useEffect(() => {
    basketRef.current = basketX;
  }, [basketX]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!playing) return;
      if (e.key === 'ArrowLeft') {
        setBasketX((prev) => Math.max(10, prev - 8));
      } else if (e.key === 'ArrowRight') {
        setBasketX((prev) => Math.min(90, prev + 8));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    let nextId = 1;
    const kinds: FallingTreat['kind'][] = ['cake', 'curry', 'drink', 'candy'];

    const spawnTimer = window.setInterval(() => {
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      setTreats((prev) => [
        ...prev.slice(-10),
        {
          id: nextId++,
          x: 10 + Math.random() * 80,
          y: 0,
          speed: 1.8 + Math.random() * 1.4,
          kind,
        },
      ]);
    }, 650);

    const frameTimer = window.setInterval(() => {
      setTreats((prev) => {
        const remaining: FallingTreat[] = [];
        for (const t of prev) {
          const nextY = t.y + t.speed;
          const caught = nextY >= 80 && nextY <= 94 && Math.abs(t.x - basketRef.current) < 13;
          if (caught) {
            setScore((s) => {
              const updated = s + 10;
              setBestScore((b) => Math.max(b, updated));
              return updated;
            });
            continue;
          }
          if (nextY < 100) {
            remaining.push({ ...t, y: nextY });
          }
        }
        return remaining;
      });
    }, 30);

    return () => {
      window.clearInterval(spawnTimer);
      window.clearInterval(frameTimer);
    };
  }, [playing]);

  const handlePointerMove = (clientX: number) => {
    if (!playing || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(10, Math.min(90, pct)));
  };

  return (
    <footer className="bg-[#1B254B] text-[#FFFDF7] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        {/* Mana-inspired Playful Easter Egg Mini-Game */}
        <div className="rounded-3xl bg-[#2B3D73] border border-white/10 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-bold text-[#88C1F8]">
                Bakery Arcade · Catch the Fresh Batch
              </p>
              <h3 className="font-display text-2xl font-extrabold text-[#FFD372]">
                Slide the tray to catch falling treats
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-sm font-semibold tabular-nums">
                Score: <span className="text-[#FFD372]">{score}</span>
                <span className="mx-2 opacity-40">/</span>
                Best: <span className="text-[#88C1F8]">{bestScore}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (playing) {
                    setPlaying(false);
                  } else {
                    setScore(0);
                    setTreats([]);
                    setPlaying(true);
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFD372] text-[#1B254B] text-xs font-bold hover:bg-[#F15B40] hover:text-[#FFFDF7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {playing ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play Mini-Game</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            ref={arenaRef}
            onMouseMove={(e) => handlePointerMove(e.clientX)}
            onTouchMove={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            className="relative h-44 rounded-2xl bg-[#161E3D] border border-white/10 overflow-hidden select-none cursor-crosshair"
          >
            {!playing && treats.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                <p className="text-sm text-[#FFFDF7]/70">
                  Press <span className="font-bold text-[#FFD372]">Play Mini-Game</span> and move your mouse, finger, or arrow keys to catch Cakes, Naans, Fizz &amp; Candies.
                </p>
              </div>
            )}

            {treats.map((t) => (
              <div
                key={t.id}
                style={{
                  left: `${t.x}%`,
                  top: `${t.y}%`,
                  backgroundColor: KIND_COLORS[t.kind],
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-[#1B254B] shadow-md"
              >
                {KIND_LABELS[t.kind]}
              </div>
            ))}

            {/* Catcher Tray */}
            <div
              style={{ left: `${basketX}%` }}
              className="absolute bottom-3 -translate-x-1/2 w-24 h-4 rounded-full bg-[#FFD372] border-2 border-[#FFFDF7] shadow-lg transition-[left] duration-75"
            />
          </div>
        </div>

        {/* Standard Clean Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-display text-2xl font-extrabold text-[#FFD372]">
              {BUSINESS_INFO.name}
            </h2>
            <p className="text-sm text-[#FFFDF7]/75 max-w-sm leading-relaxed">
              {BUSINESS_INFO.address}. Fresh cakes, North Indian meals, chilled soft drinks, and candies served daily.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-bold text-[#FFFDF7]">Explore</p>
            <ul className="space-y-2 text-[#FFFDF7]/75">
              <li><a href="#worlds" className="hover:text-[#FFD372] transition-colors">Flavor Worlds</a></li>
              <li><a href="#menu" className="hover:text-[#FFD372] transition-colors">Full Menu</a></li>
              <li><a href="#story" className="hover:text-[#FFD372] transition-colors">Our Kitchen</a></li>
              <li><a href="#visit" className="hover:text-[#FFD372] transition-colors">Visit &amp; Book</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-bold text-[#FFFDF7]">Hours &amp; Contact</p>
            <p className="text-[#FFFDF7]/75">{BUSINESS_INFO.hours}</p>
            <p className="text-[#FFFDF7]/75 tabular-nums">{BUSINESS_INFO.phone}</p>
            <p className="text-[#88C1F8] font-medium">{BUSINESS_INFO.instagramTag}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFDF7]/60">
          <p>© {new Date().getFullYear()} The Bakers Factory, Jhansi. All rights reserved.</p>
          <p>Station Road, Civil Lines · Jhansi, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
