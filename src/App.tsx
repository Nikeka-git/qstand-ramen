import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { SignatureTriptych } from './components/SignatureTriptych';
import { MenuSection } from './components/MenuSection';
import { CoffeeSection } from './components/CoffeeSection';
import { VisitSection } from './components/VisitSection';
import { DishModal } from './components/DishModal';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';
import { SITE_CONTENT } from './data/content';
import type { Lang, MenuCategory, MenuItem } from './data/menu';

export function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all-kitchen');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [notedIds, setNotedIds] = useState<string[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const content = SITE_CONTENT[lang];

  const handleSelectSignatureCategory = (category: MenuCategory) => {
    setActiveCategory(category);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleNote = (id: string) => {
    setNotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0D0C0B] text-[#F5F0E8]">
        {/* Tactile film grain overlay */}
        <div className="film-grain" aria-hidden="true" />

        <Navbar
          lang={lang}
          setLang={setLang}
          content={content.nav}
          onOpenReserve={() => setReserveOpen(true)}
          notedCount={notedIds.length}
        />

        <main>
          <Hero
            content={content.hero}
            onOpenReserve={() => setReserveOpen(true)}
          />

          <StorySection content={content.story} />

          <SignatureTriptych
            content={content.signatures}
            onSelectCategory={handleSelectSignatureCategory}
          />

          <MenuSection
            lang={lang}
            content={content.menu}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            onSelectDish={(dish) => setSelectedDish(dish)}
            notedIds={notedIds}
          />

          <CoffeeSection content={content.cafe} />

          <VisitSection
            content={content.visit}
            onOpenReserve={() => setReserveOpen(true)}
          />
        </main>

        <Footer nav={content.nav} footer={content.footer} />

        <DishModal
          dish={selectedDish}
          lang={lang}
          content={content.menu}
          isNoted={selectedDish ? notedIds.includes(selectedDish.id) : false}
          onToggleNote={handleToggleNote}
          onClose={() => setSelectedDish(null)}
        />

        <ReservationModal
          open={reserveOpen}
          onClose={() => setReserveOpen(false)}
          lang={lang}
          content={content.reservation}
          notedIds={notedIds}
          onRemoveNote={(id) => setNotedIds((prev) => prev.filter((item) => item !== id))}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
