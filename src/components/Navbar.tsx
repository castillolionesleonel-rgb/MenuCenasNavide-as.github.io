import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  totalUnits: number;
  onOpenOrder: () => void;
  onSelectCategory: (category: 'todos' | 'entradas' | 'principales' | 'postres') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalUnits,
  onOpenOrder,
  onSelectCategory,
}) => {
  const handleNavCategory = (
    e: React.MouseEvent<HTMLAnchorElement>,
    category: 'entradas' | 'principales' | 'postres'
  ) => {
    e.preventDefault();
    onSelectCategory(category);
    const el = document.getElementById('carta-festiva');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C49A45]/25 bg-[#0E2A1F]/95 text-[#FAF7F0] backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#portada"
          className="font-display text-xl font-semibold tracking-wide text-[#FAF7F0] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          Banquetes Castillo
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FAF7F0]/85"
        >
          <a
            href="#carta-festiva"
            onClick={(e) => handleNavCategory(e, 'entradas')}
            className="hover:text-[#E5C67B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Entradas
          </a>
          <a
            href="#carta-festiva"
            onClick={(e) => handleNavCategory(e, 'principales')}
            className="hover:text-[#E5C67B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Principales
          </a>
          <a
            href="#carta-festiva"
            onClick={(e) => handleNavCategory(e, 'postres')}
            className="hover:text-[#E5C67B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Postres
          </a>
          <a
            href="#pedidos"
            className="hover:text-[#E5C67B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Pedidos
          </a>
          <a
            href="#animar-video"
            className="hover:text-[#E5C67B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Animar Video
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            aria-label={`Abrir resumen de pedido (${totalUnits} artículos)`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-[#FAF7F0] shadow-sm transition-colors hover:bg-[#A3242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Tu Pedido ({totalUnits})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
