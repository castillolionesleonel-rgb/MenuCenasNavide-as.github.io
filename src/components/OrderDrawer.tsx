import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { SERVICE_INFO } from '../data/menuData';
import {
  buildWhatsAppOrderUrl,
  calculateOrderTotals,
  formatMxn,
  formatOrderMessage,
  FulfillmentMode,
  OrderItem,
} from '../utils/orderUtils';

interface OrderDrawerProps {
  open: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onClearOrder: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onClearOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [eventDate, setEventDate] = useState<'navidad' | 'anio_nuevo'>('navidad');
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('pickup');
  const [deliveryZone, setDeliveryZone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totals = calculateOrderTotals(items);
  const summaryText = formatOrderMessage({
    items,
    fulfillment,
    eventDate,
    customerName,
    deliveryZone,
    notes,
  });

  const whatsAppUrl = buildWhatsAppOrderUrl(SERVICE_INFO.whatsappNumber, summaryText);

  const handleCopySummary = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = summaryText;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#FAF7F0] text-[#1C1917] shadow-2xl border-l border-[#C49A45]/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#C49A45]/30 bg-[#0E2A1F] px-6 py-4 text-[#FAF7F0]">
          <div>
            <h2 id="order-drawer-title" className="font-display text-2xl font-semibold">
              Tu Pedido Festivo
            </h2>
            <p className="text-xs text-[#E5C67B]">
              {totals.totalUnits}{' '}
              {totals.totalUnits === 1 ? 'platillo seleccionado' : 'platillos seleccionados'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de pedido"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C49A45]/35 text-[#FAF7F0] hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="rounded-xl border border-[#C49A45]/30 bg-white p-8 text-center">
              <p className="font-display text-2xl font-semibold text-[#1C1917]">
                Aún no has agregado platillos
              </p>
              <p className="mt-2 text-sm text-[#57534E]">
                Explora la carta 3D y elige tus entradas, platos principales o postres para armar tu cena.
              </p>
            </div>
          ) : (
            <>
              <ul className="space-y-3" aria-label="Platillos en tu pedido">
                {items.map((item) => {
                  const optionsList = Object.entries(item.selectedOptions)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(' · ');

                  return (
                    <li
                      key={item.lineId}
                      className="rounded-xl border border-[#C49A45]/25 bg-white p-4 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                            {item.dishName}
                          </h3>
                          <p className="text-xs text-[#57534E]">{item.weightLabel}</p>
                          {optionsList && (
                            <p className="mt-1 text-xs text-[#0E2A1F]">{optionsList}</p>
                          )}
                        </div>
                        <span className="font-mono text-sm font-semibold text-[#8B1E24] tabular-nums whitespace-nowrap">
                          {item.unitPriceMxn !== null
                            ? formatMxn(item.unitPriceMxn * item.quantity)
                            : 'Por cotizar'}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#C49A45]/35 bg-[#FAF7F0]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.lineId, item.quantity - 1)}
                            aria-label={`Quitar una unidad de ${item.dishName}`}
                            className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#EFE9DA]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.lineId, item.quantity + 1)}
                            aria-label={`Agregar una unidad de ${item.dishName}`}
                            className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#EFE9DA]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.lineId, 0)}
                          aria-label={`Eliminar ${item.dishName} del pedido`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#8B1E24]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Quitar</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-4 rounded-xl border border-[#C49A45]/30 bg-white p-5">
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  Datos para Tu Reserva
                </h3>

                <div>
                  <label htmlFor="order-customer-name" className="block text-xs font-semibold text-[#57534E]">
                    Nombre completo
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Laura Hernández"
                    className="mt-1.5 w-full rounded-lg border border-[#C49A45]/40 bg-[#FAF7F0] px-3 py-2 text-sm text-[#1C1917] focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#57534E]">Fecha del evento</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEventDate('navidad')}
                      aria-pressed={eventDate === 'navidad'}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                        eventDate === 'navidad'
                          ? 'border-[#8B1E24] bg-[#8B1E24] text-[#FAF7F0]'
                          : 'border-[#C49A45]/35 bg-[#FAF7F0] text-[#1C1917]'
                      }`}
                    >
                      Navidad (24 dic)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEventDate('anio_nuevo')}
                      aria-pressed={eventDate === 'anio_nuevo'}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                        eventDate === 'anio_nuevo'
                          ? 'border-[#8B1E24] bg-[#8B1E24] text-[#FAF7F0]'
                          : 'border-[#C49A45]/35 bg-[#FAF7F0] text-[#1C1917]'
                      }`}
                    >
                      Año Nuevo (31 dic)
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#57534E]">Modalidad de entrega</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      aria-pressed={fulfillment === 'pickup'}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                        fulfillment === 'pickup'
                          ? 'border-[#0E2A1F] bg-[#0E2A1F] text-[#FAF7F0]'
                          : 'border-[#C49A45]/35 bg-[#FAF7F0] text-[#1C1917]'
                      }`}
                    >
                      Recolección (Sin costo)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      aria-pressed={fulfillment === 'delivery'}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                        fulfillment === 'delivery'
                          ? 'border-[#0E2A1F] bg-[#0E2A1F] text-[#FAF7F0]'
                          : 'border-[#C49A45]/35 bg-[#FAF7F0] text-[#1C1917]'
                      }`}
                    >
                      A domicilio (Toluca)
                    </button>
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="order-zone" className="block text-xs font-semibold text-[#57534E]">
                      Colonia / Zona de entrega (Toluca y alrededores)
                    </label>
                    <input
                      id="order-zone"
                      type="text"
                      value={deliveryZone}
                      onChange={(e) => setDeliveryZone(e.target.value)}
                      placeholder="Ej. Metepec, Toluca Centro, Zinacantepec"
                      className="mt-1.5 w-full rounded-lg border border-[#C49A45]/40 bg-[#FAF7F0] px-3 py-2 text-sm text-[#1C1917] focus:border-[#8B1E24] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-semibold text-[#57534E]">
                    Notas de sazón, picor o pan opcional
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Agregar 2 baguettes artesanales, salsa BBQ aparte..."
                    className="mt-1.5 w-full rounded-lg border border-[#C49A45]/40 bg-[#FAF7F0] px-3 py-2 text-sm text-[#1C1917] focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#C49A45]/35 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#57534E]">Subtotal estimado</span>
              <span className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                {formatMxn(totals.subtotalMxn)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span>Anticipo sugerido (50% para apartar)</span>
              <span className="font-mono font-semibold text-[#8B1E24] tabular-nums">
                {formatMxn(totals.depositMxn)}
              </span>
            </div>

            <div className="pt-2 space-y-2.5">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E2A1F] px-4 py-3 text-sm font-semibold text-[#FAF7F0] shadow-sm transition-colors hover:bg-[#174231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] min-h-[44px]"
              >
                <MessageCircle className="h-4 w-4 text-[#E5C67B]" aria-hidden="true" />
                <span>Enviar Pedido por WhatsApp</span>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#8B1E24]/30 bg-[#FAF7F0] px-4 py-2.5 text-xs font-semibold text-[#8B1E24] transition-colors hover:bg-[#EFE9DA] min-h-[40px]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Resumen Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar Resumen</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClearOrder}
                  className="rounded-lg border border-[#C49A45]/40 px-4 py-2.5 text-xs font-semibold text-[#57534E] hover:bg-[#FAF7F0] min-h-[40px]"
                >
                  Vaciar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
