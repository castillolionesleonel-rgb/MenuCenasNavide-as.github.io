import React, { useMemo, useState } from 'react';
import { MENU_DISHES, MenuCategory, MenuDish, SERVICE_INFO } from './data/menuData';
import {
  calculateOrderTotals,
  filterDishesByCategory,
  OrderItem,
  updateOrderItemQuantity,
  upsertOrderItem,
} from './utils/orderUtils';
import { Navbar } from './components/Navbar';
import { HeroCover } from './components/HeroCover';
import { DishCard3D } from './components/DishCard3D';
import { DishDetailModal } from './components/DishDetailModal';
import { OrderSection } from './components/OrderSection';
import { VideoAnimatorSection } from './components/VideoAnimatorSection';
import { OrderDrawer } from './components/OrderDrawer';
import christmasBackdrop from './assets/images/christmas_festive_backdrop_1796961757915.jpg';

type CategoryFilter = MenuCategory | 'todos';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: 'Toda la Carta' },
  { id: 'entradas', label: 'Entradas y Pastas' },
  { id: 'principales', label: 'Platos Principales' },
  { id: 'postres', label: 'Postres y Complementos' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('todos');
  const [inspectDish, setInspectDish] = useState<MenuDish | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false);

  const visibleDishes = useMemo(
    () => filterDishesByCategory(MENU_DISHES, activeCategory),
    [activeCategory]
  );

  const totals = useMemo(() => calculateOrderTotals(orderItems), [orderItems]);

  const handleAddToOrder = (
    dish: MenuDish,
    selectedOptions: Record<string, string>,
    quantity: number
  ) => {
    setOrderItems((prev) => upsertOrderItem(prev, dish, selectedOptions, quantity));
  };

  const handleQuickAdd = (dish: MenuDish) => {
    const defaults: Record<string, string> = {};
    dish.optionGroups?.forEach((group) => {
      if (group.choices.length > 0) {
        defaults[group.label] = group.choices[0];
      }
    });
    handleAddToOrder(dish, defaults, 1);
  };

  const handleExploreMenu = () => {
    const el = document.getElementById('carta-festiva');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-[#1C1917]">
      {/* Fixed Festive Decorated Christmas Background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#081A12] print:hidden"
        aria-hidden="true"
      >
        <img
          src={christmasBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07160F]/45 via-[#07160F]/30 to-[#07160F]/65" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          totalUnits={totals.totalUnits}
          onOpenOrder={() => setIsOrderDrawerOpen(true)}
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />

        <main className="flex-1">
          <HeroCover onExploreMenu={handleExploreMenu} />

          {/* Interactive 3D Menu Catalog */}
          <section
            id="carta-festiva"
            aria-labelledby="carta-heading"
            className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
          >
            <div className="relative rounded-3xl border border-[#D4AF37]/45 bg-[#FAF7F0]/95 p-6 shadow-2xl backdrop-blur-md print:border-[#C49A45] print:bg-white print:shadow-none sm:p-10">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#C49A45]/30 pb-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#8B1E24]">
                    MENÚ INTERACTIVO 3D · PRESENTACIÓN FESTIVA
                  </p>
                  <h2
                    id="carta-heading"
                    className="mt-2 font-display text-3xl font-semibold text-[#1C1917] text-balance sm:text-4xl"
                  >
                    Carta de Temporada Navideña y Año Nuevo
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Filtrar platillos por categoría"
                  className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 rounded-xl border border-[#C49A45]/30 bg-white p-1.5 print:hidden"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const active = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(tab.id)}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                          active
                            ? 'bg-[#0E2A1F] text-[#FAF7F0] shadow-xs'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {visibleDishes.map((dish) => (
                  <DishCard3D
                    key={dish.id}
                    dish={dish}
                    onInspect={(d) => setInspectDish(d)}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Separate Order & Logistics Section */}
          <OrderSection
            totalUnits={totals.totalUnits}
            onOpenOrder={() => setIsOrderDrawerOpen(true)}
          />

          {/* Dish Photo to Video Animator Studio */}
          <VideoAnimatorSection />
        </main>

        <footer className="border-t border-[#C49A45]/35 bg-[#0E2A1F]/95 py-8 text-[#FAF7F0]/85 backdrop-blur-md print:border-[#C49A45] print:bg-white print:text-[#1C1917]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
            <p className="font-display text-base font-semibold text-[#E5C67B] print:text-[#0E2A1F]">
              {SERVICE_INFO.brandName} · {SERVICE_INFO.seasonTitle}
            </p>
            <div className="flex flex-col gap-1 sm:items-end">
              <p>{SERVICE_INFO.address}</p>
              <a
                href={`https://wa.me/${SERVICE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E5C67B] hover:underline print:text-[#8B1E24]"
              >
                Pedidos por WhatsApp: {SERVICE_INFO.whatsappDisplay}
              </a>
            </div>
          </div>
        </footer>
      </div>

      <DishDetailModal
        dish={inspectDish}
        onClose={() => setInspectDish(null)}
        onAddToOrder={handleAddToOrder}
      />

      <OrderDrawer
        open={isOrderDrawerOpen}
        items={orderItems}
        onClose={() => setIsOrderDrawerOpen(false)}
        onUpdateQuantity={(lineId, qty) =>
          setOrderItems((prev) => updateOrderItemQuantity(prev, lineId, qty))
        }
        onClearOrder={() => setOrderItems([])}
      />
    </div>
  );
}
