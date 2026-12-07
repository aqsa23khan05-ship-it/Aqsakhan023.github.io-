/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { FLAVOR_WORLDS, MENU_ITEMS, type MenuItem, type WorldId } from './data/bakersData';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { WorldExplorer } from './components/WorldExplorer';
import { MenuShowcase } from './components/MenuShowcase';
import { CraftStorySection } from './components/CraftStorySection';
import { VisitAndOrderSection } from './components/VisitAndOrderSection';
import { PlayfulFooter } from './components/PlayfulFooter';
import { OrderBagDrawer, type BagLineItem } from './components/OrderBagDrawer';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeWorldId, setActiveWorldId] = useState<WorldId>('cakes');
  const [menuCategory, setMenuCategory] = useState<WorldId | 'all'>('all');
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);

  const activeWorld =
    FLAVOR_WORLDS.find((w) => w.id === activeWorldId) ?? FLAVOR_WORLDS[0];

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const addToBag = useCallback((item: MenuItem) => {
    setBagItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleQuickAddSignature = useCallback(
    (itemId: string) => {
      const found = MENU_ITEMS.find((m) => m.id === itemId);
      if (found) {
        addToBag(found);
        setBagOpen(true);
      }
    },
    [addToBag]
  );

  const handleFilterMenuFromWorld = useCallback((id: WorldId) => {
    setMenuCategory(id);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const updateBagQty = useCallback((id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeBagItem = useCallback((id: string) => {
    setBagItems((prev) => prev.filter((entry) => entry.item.id !== id));
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const totalCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#1B254B]">
        {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

        <Navbar
          cartCount={totalCount}
          onOpenBag={() => setBagOpen(true)}
          heroDarkText={activeWorld.id !== 'north-indian'}
        />

        <main className="flex-1">
          <HeroSection
            activeWorld={activeWorld}
            onSelectWorld={setActiveWorldId}
            onQuickAddSignature={handleQuickAddSignature}
          />

          <MarqueeTicker />

          <WorldExplorer
            activeWorldId={activeWorldId}
            onSelectWorld={setActiveWorldId}
            onFilterMenuCategory={handleFilterMenuFromWorld}
          />

          <MenuShowcase
            selectedCategory={menuCategory}
            onSelectCategory={setMenuCategory}
            onAddToBag={addToBag}
          />

          <CraftStorySection />

          <VisitAndOrderSection />
        </main>

        <PlayfulFooter />

        <OrderBagDrawer
          open={bagOpen}
          onClose={() => setBagOpen(false)}
          items={bagItems}
          onUpdateQty={updateBagQty}
          onRemoveItem={removeBagItem}
          onClearBag={clearBag}
        />
      </div>
    </MotionConfig>
  );
}
