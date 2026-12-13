import { MenuCategory, MenuDish } from '../data/menuData';

export interface OrderItem {
  lineId: string;
  dishId: string;
  dishName: string;
  weightLabel: string;
  unitPriceMxn: number | null;
  quantity: number;
  selectedOptions: Record<string, string>;
}

export type FulfillmentMode = 'pickup' | 'delivery';

export interface OrderSummaryTotals {
  subtotalMxn: number;
  totalUnits: number;
  hasQuoteItems: boolean;
  depositMxn: number;
}

export function formatMxn(amount: number): string {
  return `$${amount.toLocaleString('es-MX')} MXN`;
}

export function buildLineId(dishId: string, selectedOptions: Record<string, string>): string {
  const optionKey = Object.entries(selectedOptions)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
  return `${dishId}__${optionKey}`;
}

export function resolveDishUnitPrice(
  dish: MenuDish,
  selectedOptions: Record<string, string>
): number | null {
  if (dish.choicePricesMxn) {
    for (const value of Object.values(selectedOptions)) {
      if (Object.prototype.hasOwnProperty.call(dish.choicePricesMxn, value)) {
        return dish.choicePricesMxn[value];
      }
    }
  }
  return dish.priceMxn;
}

export function upsertOrderItem(
  items: OrderItem[],
  dish: MenuDish,
  selectedOptions: Record<string, string>,
  quantityToAdd: number
): OrderItem[] {
  if (quantityToAdd <= 0) return items;
  const lineId = buildLineId(dish.id, selectedOptions);
  const existing = items.find((item) => item.lineId === lineId);
  if (existing) {
    return items.map((item) =>
      item.lineId === lineId
        ? { ...item, quantity: item.quantity + quantityToAdd }
        : item
    );
  }
  return [
    ...items,
    {
      lineId,
      dishId: dish.id,
      dishName: dish.name,
      weightLabel: dish.weightLabel,
      unitPriceMxn: resolveDishUnitPrice(dish, selectedOptions),
      quantity: quantityToAdd,
      selectedOptions: { ...selectedOptions },
    },
  ];
}

export function updateOrderItemQuantity(
  items: OrderItem[],
  lineId: string,
  nextQuantity: number
): OrderItem[] {
  if (nextQuantity <= 0) {
    return items.filter((item) => item.lineId !== lineId);
  }
  return items.map((item) =>
    item.lineId === lineId ? { ...item, quantity: nextQuantity } : item
  );
}

export function calculateOrderTotals(items: OrderItem[]): OrderSummaryTotals {
  let subtotalMxn = 0;
  let totalUnits = 0;
  let hasQuoteItems = false;

  for (const item of items) {
    totalUnits += item.quantity;
    if (item.unitPriceMxn === null) {
      hasQuoteItems = true;
    } else {
      subtotalMxn += item.unitPriceMxn * item.quantity;
    }
  }

  return {
    subtotalMxn,
    totalUnits,
    hasQuoteItems,
    depositMxn: Math.round(subtotalMxn * 0.5),
  };
}

export function filterDishesByCategory(
  dishes: MenuDish[],
  category: MenuCategory | 'todos'
): MenuDish[] {
  if (category === 'todos') return dishes;
  return dishes.filter((dish) => dish.category === category);
}

export function formatOrderMessage(params: {
  items: OrderItem[];
  fulfillment: FulfillmentMode;
  eventDate: 'navidad' | 'anio_nuevo';
  customerName: string;
  deliveryZone?: string;
  notes?: string;
}): string {
  const { items, fulfillment, eventDate, customerName, deliveryZone, notes } = params;
  const totals = calculateOrderTotals(items);
  const eventLabel = eventDate === 'navidad' ? 'Cena de Navidad (24 dic)' : 'Cena de Año Nuevo (31 dic)';
  const fulfillmentLabel =
    fulfillment === 'pickup'
      ? 'Recolección en punto acordado (Santa Cruz Atizapán — Sin costo)'
      : `Envío a domicilio (${deliveryZone?.trim() || 'Toluca / alrededores — costo según zona'})`;

  const lines: string[] = [
    'Hola Banquetes Castillo, me gustaría apartar el siguiente pedido navideño:',
    `• Evento: ${eventLabel}`,
    customerName.trim() ? `• Nombre: ${customerName.trim()}` : '',
    `• Entrega: ${fulfillmentLabel}`,
    '',
    'Platillos seleccionados:',
  ].filter((line, idx) => idx === 4 || line !== '');

  for (const item of items) {
    const opts = Object.values(item.selectedOptions).filter(Boolean).join(', ');
    const pricePart =
      item.unitPriceMxn !== null
        ? formatMxn(item.unitPriceMxn * item.quantity)
        : 'Cotización por confirmar';
    lines.push(
      `- ${item.quantity}x ${item.dishName} (${item.weightLabel})${opts ? ` [${opts}]` : ''} — ${pricePart}`
    );
  }

  lines.push('');
  lines.push(`Subtotal estimado: ${formatMxn(totals.subtotalMxn)}`);
  if (totals.hasQuoteItems) {
    lines.push('* Incluye artículos sujetos a cotización según tamaño/cantidad.');
  }
  lines.push(`Anticipo sugerido (50%): ${formatMxn(totals.depositMxn)}`);
  if (notes?.trim()) {
    lines.push(`Notas adicionales: ${notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

