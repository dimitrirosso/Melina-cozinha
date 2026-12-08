import { useCallback, useState } from 'react';
import type { MenuCategoryId } from './data/menu';
import { AmbienceSection } from './components/AmbienceSection';
import { ContactSection } from './components/ContactSection';
import { EssenceSection } from './components/EssenceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HighlightsSection } from './components/HighlightsSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('files');
  const [showAllMenu, setShowAllMenu] = useState(false);

  const handleSelectCategory = useCallback((categoryId: MenuCategoryId) => {
    setActiveCategory(categoryId);
    setShowAllMenu(false);
  }, []);

  const handleJumpToMenuCategory = useCallback((categoryId: MenuCategoryId) => {
    setActiveCategory(categoryId);
    setShowAllMenu(false);
    const menuElement = document.getElementById('cardapio');
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleShowAll = useCallback(() => {
    setShowAllMenu((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#252B2B] flex flex-col">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#176F78] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F3EFE6]"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <EssenceSection />
        <HighlightsSection onSelectMenuCategory={handleJumpToMenuCategory} />
        <MenuSection
          activeCategory={activeCategory}
          showAll={showAllMenu}
          onSelectCategory={handleSelectCategory}
          onToggleShowAll={handleToggleShowAll}
        />
        <AmbienceSection />
        <ReviewsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
