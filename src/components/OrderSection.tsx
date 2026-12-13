import React, { useState } from 'react';
import { Calendar, Check, Copy, CreditCard, Download, MapPin, MessageCircle, Printer, ShoppingBag, Truck } from 'lucide-react';
import { EXTRACTED_PRICE_ROWS, MENU_DISHES, SERVICE_INFO } from '../data/menuData';
import { buildStandaloneMenuHtml, buildWhatsAppMenuText } from '../utils/exportMenu';

interface OrderSectionProps {
  totalUnits: number;
  onOpenOrder: () => void;
}

export const OrderSection: React.FC<OrderSectionProps> = ({
  totalUnits,
  onOpenOrder,
}) => {
  const [copiedMenu, setCopiedMenu] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [showTextFallback, setShowTextFallback] = useState(false);

  const whatsAppText = buildWhatsAppMenuText(MENU_DISHES, EXTRACTED_PRICE_ROWS, SERVICE_INFO);

  const handleCopyWhatsApp = async () => {
    setExportNotice(null);
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(whatsAppText);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const ta = document.createElement('textarea');
        ta.value = whatsAppText;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        success = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopiedMenu(true);
      setShowTextFallback(false);
      setTimeout(() => setCopiedMenu(false), 2600);
    } else {
      setShowTextFallback(true);
    }
  };

  const handleDownloadHtml = () => {
    setExportNotice(null);
    const html = buildStandaloneMenuHtml(MENU_DISHES, EXTRACTED_PRICE_ROWS, SERVICE_INFO);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Menu-Navideno-Banquetes-Castillo.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExportNotice(
      'Carta descargada como archivo HTML. Ábrela en tu navegador para enviarla o guardarla como PDF.'
    );
  };

  const handlePrintPdf = () => {
    setExportNotice(null);
    try {
      window.print();
    } catch {
      setExportNotice(
        'Si la vista previa bloquea la impresión directa, usa "Descargar Menú (HTML)" y ábrelo en tu navegador para guardar en PDF.'
      );
    }
  };

  return (
    <section
      id="pedidos"
      aria-labelledby="pedidos-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#D4AF37]/45 bg-[#0E2A1F]/94 p-6 text-[#FAF7F0] shadow-2xl backdrop-blur-md print:border-[#C49A45] print:bg-white print:text-[#1C1917] print:shadow-none sm:p-10">
          <div className="flex flex-col gap-4 border-b border-[#C49A45]/30 pb-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#E5C67B] print:text-[#8B1E24]">
                  INFORMACIÓN DE PEDIDOS Y RESERVACIONES
                </p>
                <h2
                  id="pedidos-heading"
                  className="mt-2 font-display text-3xl font-semibold text-[#FAF7F0] print:text-[#1C1917] text-balance sm:text-4xl"
                >
                  Precios Oficiales, Entregas y Formas de Pago
                </h2>
              </div>

              <button
                type="button"
                onClick={onOpenOrder}
                className="inline-flex items-center gap-2 self-start rounded-lg bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-[#FAF7F0] shadow-md transition-colors hover:bg-[#A3242B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap min-h-[44px] print:hidden"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Revisar Mi Pedido ({totalUnits})</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
              <button
                type="button"
                onClick={handleCopyWhatsApp}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#15392B] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] transition-colors hover:border-[#E5C67B] hover:bg-[#1B4736] whitespace-nowrap min-h-[40px]"
              >
                {copiedMenu ? (
                  <>
                    <Check className="h-4 w-4 text-[#E5C67B]" aria-hidden="true" />
                    <span>Menú Copiado para WhatsApp</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#E5C67B]" aria-hidden="true" />
                    <span>Copiar Menú para WhatsApp</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#15392B] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] transition-colors hover:border-[#E5C67B] hover:bg-[#1B4736] whitespace-nowrap min-h-[40px]"
              >
                <Download className="h-4 w-4 text-[#E5C67B]" aria-hidden="true" />
                <span>Descargar Menú (HTML)</span>
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#15392B] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] transition-colors hover:border-[#E5C67B] hover:bg-[#1B4736] whitespace-nowrap min-h-[40px]"
              >
                <Printer className="h-4 w-4 text-[#E5C67B]" aria-hidden="true" />
                <span>Imprimir / Guardar PDF</span>
              </button>

              <a
                href={`https://wa.me/${SERVICE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#15392B] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] transition-colors hover:border-[#E5C67B] hover:bg-[#1B4736] whitespace-nowrap min-h-[40px]"
              >
                <MessageCircle className="h-4 w-4 text-[#E5C67B]" aria-hidden="true" />
                <span>WhatsApp: {SERVICE_INFO.whatsappDisplay}</span>
              </a>
            </div>

            {exportNotice && (
              <p className="text-xs text-[#E5C67B] print:hidden" role="status">
                {exportNotice}
              </p>
            )}

            {showTextFallback && (
              <div className="rounded-xl border border-[#C49A45]/40 bg-[#143528] p-4 space-y-2 print:hidden">
                <p className="text-xs text-[#E5C67B]">
                  Copia este texto completo para enviarlo por WhatsApp a tus clientes:
                </p>
                <textarea
                  readOnly
                  rows={6}
                  value={whatsAppText}
                  onFocus={(e) => e.currentTarget.select()}
                  aria-label="Texto del menú para WhatsApp"
                  className="w-full rounded-lg border border-[#C49A45]/35 bg-[#0A1F17] p-3 text-xs text-[#FAF7F0] focus:outline-none"
                />
              </div>
            )}
          </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Price Table */}
          <div className="lg:col-span-7 rounded-2xl border border-[#C49A45]/35 bg-[#143528] p-6 sm:p-7">
            <h3 className="font-display text-2xl font-semibold text-[#E5C67B]">
              Lista de Precios y Presentaciones
            </h3>
            <p className="mt-1 text-xs text-[#FAF7F0]/75">
              Los platos principales incluyen guarnición y salsa extra. Las pastas incluyen porción de queso extra.
            </p>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#C49A45]/30 text-xs text-[#E5C67B]">
                    <th className="py-2.5 pr-4 font-semibold">Platillo</th>
                    <th className="py-2.5 px-3 font-semibold">Peso / Presentación aprox.</th>
                    <th className="py-2.5 pl-3 text-right font-semibold">Precio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C49A45]/15">
                  {(['Platos fuertes y pastas', 'Postres y panadería'] as const).map((group) => (
                    <React.Fragment key={group}>
                      <tr className="bg-[#0E2A1F]/70">
                        <th
                          colSpan={3}
                          scope="colgroup"
                          className="py-2 px-2 text-xs font-semibold tracking-wide text-[#E5C67B]"
                        >
                          {group}
                        </th>
                      </tr>
                      {EXTRACTED_PRICE_ROWS.filter((row) => row.group === group).map((row) => (
                        <tr key={row.dishName} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 pr-4 font-medium text-[#FAF7F0]">
                            {row.dishName}
                          </td>
                          <td className="py-3 px-3 text-[#FAF7F0]/80">
                            {row.weight}
                          </td>
                          <td className="py-3 pl-3 text-right font-mono font-semibold text-[#E5C67B] tabular-nums whitespace-nowrap">
                            {row.priceText}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 border-t border-[#C49A45]/25 pt-4 text-xs leading-relaxed text-[#FAF7F0]/80 space-y-1.5">
              <p>
                <strong className="text-[#E5C67B]">Panadería festiva:</strong> Pan chico / individual ($12 MXN por pieza) y pan grande / especialidad ($20 MXN por pieza).
              </p>
              <p>
                <strong className="text-[#E5C67B]">Personalización:</strong> {SERVICE_INFO.customizationNote}
              </p>
            </div>
          </div>

          {/* Right: Location, Delivery, Deadlines & Payment */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-2xl border border-[#C49A45]/35 bg-[#143528] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C67B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#FAF7F0]">
                    Ubicación y Recolección Sin Costo
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/85">
                    {SERVICE_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C49A45]/35 bg-[#143528] p-6">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C67B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#FAF7F0]">
                    Entrega en Toluca y Alrededores
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/85">
                    {SERVICE_INFO.deliveryNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C49A45]/35 bg-[#143528] p-6">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C67B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#FAF7F0]">
                    Fechas Límite de Reserva
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-[#FAF7F0]/85">
                    <li>{SERVICE_INFO.deadlines.christmas}</li>
                    <li>{SERVICE_INFO.deadlines.newYear}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C49A45]/35 bg-[#143528] p-6">
              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C67B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#FAF7F0]">
                    Formas de Pago
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-[#FAF7F0]/85">
                    {SERVICE_INFO.paymentMethods.map((method) => (
                      <li key={method}>{method}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl border border-[#C49A45]/35 bg-[#0A1F17]">
            <img
              src="./assets/aistudio/1796961008478-06118c58-0de4-4371-9716-6d2fa3d1e068-01a26338-7bdf-744b-99da-034d07f28644_3bc0b610.png"
              alt="Letrero festivo Cenas de Navidad y Año Nuevo con moño dorado y piña navideña"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent p-5 flex flex-col justify-end">
              <p className="text-xs font-medium tracking-wider text-[#E5C67B]">
                TEMPORADA FESTIVA
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-[#FAF7F0]">
                Banquetes Castillo
              </p>
              <p className="mt-1 text-xs text-[#FAF7F0]/85">
                Cenas completas preparadas bajo pedido
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#C49A45]/35 bg-[#0A1F17]">
            <img
              src="./assets/aistudio/images__8_.jpg_caa7d672_2K_e624470b.jpg"
              alt="Chef de Banquetes Castillo junto al árbol de Navidad con saludo Feliz Navidad y Próspero Año Nuevo"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/25 to-transparent p-5 flex flex-col justify-end">
              <p className="text-xs font-medium tracking-wider text-[#E5C67B]">
                NOCHEBUENA · 24 DE DICIEMBRE
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-[#FAF7F0]">
                Sazón Casera de Temporada
              </p>
              <p className="mt-1 text-xs text-[#FAF7F0]/85">
                {SERVICE_INFO.deadlines.christmas}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#C49A45]/35 bg-[#0A1F17]">
            <img
              src="./assets/aistudio/images__12__51a8410e.jpg"
              alt="Ramas nevadas de pino navideño con luces doradas formando el año 2027"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent p-5 flex flex-col justify-end">
              <p className="text-xs font-medium tracking-wider text-[#E5C67B]">
                FIN DE AÑO · 31 DE DICIEMBRE
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-[#FAF7F0]">
                Celebración Año Nuevo 2027
              </p>
              <p className="mt-1 text-xs text-[#FAF7F0]/85">
                {SERVICE_INFO.deadlines.newYear}
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
