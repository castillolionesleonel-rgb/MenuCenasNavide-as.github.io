import React, { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { MenuDish } from '../data/menuData';
import { formatMxn, resolveDishUnitPrice } from '../utils/orderUtils';
import { CulinaryIllustration } from './CulinaryIllustration';

interface DishDetailModalProps {
  dish: MenuDish | null;
  onClose: () => void;
  onAddToOrder: (
    dish: MenuDish,
    selectedOptions: Record<string, string>,
    quantity: number
  ) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  onClose,
  onAddToOrder,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!dish) return;
    const defaults: Record<string, string> = {};
    dish.optionGroups?.forEach((group) => {
      if (group.choices.length > 0) {
        defaults[group.label] = group.choices[0];
      }
    });
    setSelectedOptions(defaults);
    setQuantity(1);
    setImageFailed(false);
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const activeUnitPrice = resolveDishUnitPrice(dish, selectedOptions);

  const handleConfirm = () => {
    onAddToOrder(dish, selectedOptions, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dish-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C49A45]/45 bg-[#FAF7F0] text-[#1C1917] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del platillo"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C49A45]/35 bg-white/95 text-[#1C1917] shadow-sm transition-colors hover:bg-[#0E2A1F] hover:text-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="bg-[#0E2A1F] p-6 md:col-span-5 flex flex-col justify-center">
            <div className="overflow-hidden rounded-xl border border-[#C49A45]/40 shadow-xl">
              {dish.video ? (
                <video
                  src={dish.video}
                  poster={dish.image}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={`Presentación 3D de ${dish.name}`}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : dish.image && !imageFailed ? (
                <img
                  src={dish.image}
                  alt={dish.imageAlt || dish.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <CulinaryIllustration
                  type={dish.illustrationType || 'lasagna'}
                  title={dish.name}
                />
              )}
            </div>
            <p className="mt-4 text-xs text-[#E5C67B]">
              {dish.categoryLabel} · {dish.weightLabel}
            </p>
            {dish.includes && (
              <p className="mt-1 text-xs text-[#FAF7F0]/85">{dish.includes}</p>
            )}
          </div>

          <div className="p-6 sm:p-7 md:col-span-7 flex flex-col">
            <h2
              id="modal-dish-title"
              className="pr-10 font-display text-3xl font-semibold text-[#1C1917]"
            >
              {dish.name}
            </h2>

            <p className="mt-1 font-mono text-xl font-semibold text-[#8B1E24] tabular-nums">
              {activeUnitPrice !== null
                ? formatMxn(activeUnitPrice)
                : dish.priceNote || 'Sobre pedido'}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {dish.description}
            </p>

            {dish.optionGroups && dish.optionGroups.length > 0 && (
              <div className="mt-5 space-y-4 border-t border-[#C49A45]/25 pt-4">
                {dish.optionGroups.map((group) => (
                  <div key={group.label}>
                    <p className="text-xs font-semibold tracking-wide text-[#0E2A1F]">
                      {group.label}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.choices.map((choice) => {
                        const active = selectedOptions[group.label] === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((prev) => ({
                                ...prev,
                                [group.label]: choice,
                              }))
                            }
                            aria-pressed={active}
                            className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[38px] ${
                              active
                                ? 'border-[#8B1E24] bg-[#8B1E24] text-[#FAF7F0]'
                                : 'border-[#C49A45]/35 bg-white text-[#1C1917] hover:border-[#8B1E24]/60'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C49A45]/25 pt-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[#57534E]">Cantidad</span>
                <div className="inline-flex items-center rounded-lg border border-[#C49A45]/40 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir cantidad"
                    className="inline-flex h-10 w-10 items-center justify-center text-[#1C1917] hover:bg-[#FAF7F0]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Aumentar cantidad"
                    className="inline-flex h-10 w-10 items-center justify-center text-[#1C1917] hover:bg-[#FAF7F0]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center justify-center rounded-lg bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-[#FAF7F0] shadow-sm transition-colors hover:bg-[#A3242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] whitespace-nowrap min-h-[44px]"
              >
                {activeUnitPrice !== null
                  ? `Agregar · ${formatMxn(activeUnitPrice * quantity)}`
                  : 'Agregar al pedido'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
