import React, { useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

interface HeroCoverProps {
  onExploreMenu: () => void;
}

export const HeroCover: React.FC<HeroCoverProps> = ({ onExploreMenu }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 10).toFixed(2)),
      ry: Number((px * 10).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="portada"
      className="py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#0B2219]/90 text-[#FAF7F0] shadow-2xl backdrop-blur-sm">
          <img
            src="./assets/aistudio/images__8_.jpg_caa7d672_2K_e624470b.jpg"
            alt="Chef de Banquetes Castillo junto a chimenea y árbol navideño"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-25"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091D15]/96 via-[#0B2219]/88 to-[#0B2219]/75"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-stretch gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="mb-4 w-52 overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-[#07160F] shadow-lg sm:w-60">
                <img
                  src="./assets/aistudio/a_Act_as_an_expert_mas_d2c2f1c9.webp"
                  alt="Emblema dorado Banquetes Castillo"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <p className="text-xs font-medium tracking-[0.18em] text-[#E5C67B]">
                TOLUCA Y SANTA CRUZ ATIZAPÁN · COCINA DE TEMPORADA
              </p>

              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF7F0] text-balance sm:text-5xl lg:text-6xl">
                Menú Navideño y de Año Nuevo
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF7F0]/90 sm:text-lg">
                Cenas festivas de Banquetes Castillo preparadas bajo pedido: pavo horneado,
                pierna casera, lomo adobado, costillas BBQ, pastas artesanales y postres
                navideños con guarnición y salsas a tu medida.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#E5C67B]/90">
                <span>24 de Diciembre · Nochebuena</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span>31 de Diciembre · Fin de Año</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-[#FAF7F0] shadow-md transition-colors hover:bg-[#A3242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap min-h-[44px]"
                >
                  <span>Explorar la Carta 3D</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#pedidos"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#15392B] px-5 py-3 text-sm font-medium text-[#FAF7F0] transition-colors hover:border-[#E5C67B] hover:bg-[#1B4736] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap min-h-[44px]"
                >
                  <span>Precios y Pedidos</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center lg:col-span-6">
              <div
                className="perspective-card w-full max-w-xl"
                onMouseEnter={() => setHovered(true)}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
              >
                <div
                  className="preserve-3d relative rounded-2xl border border-[#C49A45]/45 bg-gradient-to-br from-[#163D2E] via-[#102E22] to-[#0A1F17] p-5 shadow-2xl transition-transform duration-200 ease-out sm:p-6"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <div className="flex items-center justify-between text-xs text-[#E5C67B] mb-3">
                    <span>Platillo Insignia · 8 kg</span>
                    <span className="font-mono tabular-nums font-semibold">$2,560 MXN</span>
                  </div>

                  <div
                    className="relative overflow-hidden rounded-xl border border-[#C49A45]/30 bg-[#0A1F17]"
                    style={{
                      transform: hovered ? 'translateZ(44px) scale(1.04)' : 'translateZ(20px)',
                      transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: hovered
                        ? '0 28px 40px -12px rgba(0, 0, 0, 0.65)'
                        : '0 14px 24px -10px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    <img
                      src="./assets/aistudio/Pavo_rostizado_envuelto_en_tocino_55cdc06e_2K_9e78c67f.jpg"
                      alt="Pavo horneado envuelto en tiras de tocino dorado"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                      <p className="font-display text-2xl font-semibold text-[#FAF7F0]">
                        Pavo Horneado Cubierto de Tocino
                      </p>
                      <p className="mt-1 text-xs text-[#FAF7F0]/85">
                        Con tocino, enchilado, tradicional o finas hierbas · Incluye guarnición y salsa extra
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-[#FAF7F0]/75">
                    <span>Mueve el cursor para efecto 3D en cada platillo</span>
                    <span className="inline-flex items-center gap-1 text-[#E5C67B]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Presentación Premium</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
