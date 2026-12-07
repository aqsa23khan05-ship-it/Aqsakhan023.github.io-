import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakersData';

interface NavbarProps {
  cartCount: number;
  onOpenBag: () => void;
  heroDarkText: boolean;
}

const NAV_LINKS = [
  { label: 'Worlds', href: '#worlds' },
  { label: 'Menu', href: '#menu' },
  { label: 'Story', href: '#story' },
  { label: 'Visit Us', href: '#visit' },
];

export function Navbar({ cartCount, onOpenBag, heroDarkText }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useDarkInk = scrolled || heroDarkText;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#1B254B]/10 shadow-sm py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B3D73] ${
            useDarkInk ? 'text-[#1B254B]' : 'text-[#FFFDF7]'
          }`}
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                useDarkInk
                  ? 'text-[#1B254B]/85 hover:text-[#1B254B] after:bg-[#F15B40] focus-visible:outline-[#2B3D73]'
                  : 'text-[#FFFDF7]/90 hover:text-[#FFFDF7] after:bg-[#FFD372] focus-visible:outline-[#FFD372]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B3D73] text-[#FFFDF7] text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#1B254B] active:scale-[0.98] transition-all duration-150 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B40]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Order Bag</span>
            <span className="tabular-nums font-bold text-[#FFD372]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-colors cursor-pointer ${
              useDarkInk
                ? 'border-[#1B254B]/20 text-[#1B254B] hover:bg-[#1B254B]/5'
                : 'border-[#FFFDF7]/30 text-[#FFFDF7] hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFFDF7] border-b border-[#1B254B]/10 px-6 py-5 shadow-lg">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-semibold text-[#1B254B] hover:text-[#F15B40] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
