import React, { useState } from 'react';
import { Eye, Pause, Play, Plus } from 'lucide-react';
import { MenuDish } from '../data/menuData';
import { formatMxn } from '../utils/orderUtils';
import { CulinaryIllustration } from './CulinaryIllustration';

interface DishCard3DProps {
  dish: MenuDish;
  onInspect: (dish: MenuDish) => void;
  onQuickAdd: (dish: MenuDish) => void;
}

export const DishCard3D: React.FC<DishCard3DProps> = ({
  dish,
  onInspect,
  onQuickAdd,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glowX: 50, glowY: 50 });
  const [isPopped, setIsPopped] = useState(false);
  const [manualVideoPlay, setManualVideoPlay] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const showVideo = Boolean(dish.video) && (isPopped || manualVideoPlay);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number((-(py - 0.5) * 11).toFixed(2)),
      ry: Number(((px - 0.5) * 11).toFixed(2)),
      glowX: Math.round(px * 100),
      glowY: Math.round(py * 100),
    });
  };

  const resetTilt = () => {
    setIsPopped(false);
    setTilt({ rx: 0, ry: 0, glowX: 50, glowY: 50 });
  };

  const firstOptionSummary = dish.optionGroups
    ?.map((g) => `${g.label}: ${g.choices.slice(0, 3).join(', ')}${g.choices.length > 3 ? '…' : ''}`)
    .join(' · ');

  return (
    <article
      className={`perspective-card group relative flex flex-col ${isPopped ? 'pop-active' : ''}`}
      onMouseEnter={() => setIsPopped(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div
        className="preserve-3d relative flex flex-1 flex-col rounded-2xl border border-[#C49A45]/30 bg-white p-4 shadow-sm transition-all duration-200 ease-out group-hover:border-[#C49A45]/75 group-hover:shadow-xl sm:p-5"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          backgroundImage: isPopped
            ? `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(212, 175, 55, 0.10), transparent 55%)`
            : undefined,
        }}
      >
        <div className="pop-out-media relative overflow-hidden rounded-xl bg-[#F4EFE4]">
          {showVideo && dish.video ? (
            <video
              src={dish.video}
              poster={dish.image}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={`Vista 3D animada de ${dish.name}`}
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

          {dish.video && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setManualVideoPlay((prev) => !prev);
              }}
              aria-pressed={manualVideoPlay}
              aria-label={
                manualVideoPlay
                  ? `Pausar vista 3D de ${dish.name}`
                  : `Reproducir vista 3D de ${dish.name}`
              }
              className="absolute bottom-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#0E2A1F]/85 text-[#FAF7F0] shadow-md backdrop-blur-xs transition-colors hover:bg-[#8B1E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] print:hidden"
            >
              {manualVideoPlay ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-1 flex-col" style={{ transform: 'translateZ(12px)' }}>
          <div className="flex items-center justify-start gap-2 text-xs font-medium text-[#57534E]">
            <span className="shrink-0">{dish.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{dish.weightLabel}</span>
            {dish.video && (
              <>
                <span aria-hidden="true">·</span>
                <span className="shrink-0 text-[#8B1E24]">Video 3D</span>
              </>
            )}
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold leading-snug text-[#1C1917]">
              {dish.name}
            </h3>
            <span className="font-mono text-base font-semibold text-[#8B1E24] tabular-nums whitespace-nowrap shrink-0">
              {dish.priceDisplay ?? (dish.priceMxn !== null ? formatMxn(dish.priceMxn) : 'Sobre pedido')}
            </span>
          </div>

          {dish.priceNote && (
            <p className="mt-1 text-xs font-medium text-[#0E2A1F]">{dish.priceNote}</p>
          )}

          <p className="mt-2.5 text-sm leading-relaxed text-[#57534E] line-clamp-3">
            {dish.description}
          </p>

          {dish.includes && (
            <p className="mt-2 text-xs font-medium text-[#0E2A1F]">{dish.includes}</p>
          )}

          {firstOptionSummary && (
            <p className="mt-1.5 text-xs text-[#78716C] line-clamp-2">{firstOptionSummary}</p>
          )}

          <div className="mt-auto pt-4 flex items-center gap-2.5 border-t border-[#C49A45]/20">
            <button
              type="button"
              onClick={() => onInspect(dish)}
              aria-label={`Personalizar ${dish.name}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#0E2A1F]/20 bg-[#FAF7F0] px-3 py-2 text-xs font-semibold text-[#0E2A1F] transition-colors hover:border-[#0E2A1F] hover:bg-[#EFE9DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] whitespace-nowrap min-h-[40px]"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Personalizar</span>
            </button>

            <button
              type="button"
              onClick={() => onQuickAdd(dish)}
              aria-label={`Agregar ${dish.name} al pedido`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#8B1E24] px-3 py-2 text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#A3242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] whitespace-nowrap min-h-[40px]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Agregar</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
