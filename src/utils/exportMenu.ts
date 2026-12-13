import {
  EXTRACTED_PRICE_ROWS,
  MENU_DISHES,
  MenuDish,
  PriceSummaryRow,
  SERVICE_INFO,
} from '../data/menuData';
import { formatMxn } from './orderUtils';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getDishPriceLabel(dish: MenuDish): string {
  if (dish.priceDisplay) return dish.priceDisplay;
  if (dish.priceMxn !== null) return formatMxn(dish.priceMxn);
  return 'Sobre pedido';
}

export function buildWhatsAppMenuText(
  dishes: MenuDish[] = MENU_DISHES,
  _priceRows: PriceSummaryRow[] = EXTRACTED_PRICE_ROWS,
  serviceInfo = SERVICE_INFO
): string {
  const sections: { key: MenuDish['category']; heading: string }[] = [
    { key: 'entradas', heading: 'ENTRADAS, ENSALADAS Y PASTAS' },
    { key: 'principales', heading: 'PLATOS PRINCIPALES' },
    { key: 'postres', heading: 'POSTRES, PANADERÍA Y BEBIDAS' },
  ];

  const lines: string[] = [
    `*${serviceInfo.brandName.toUpperCase()}*`,
    `_${serviceInfo.seasonTitle}_`,
    '',
  ];

  for (const section of sections) {
    const groupDishes = dishes.filter((d) => d.category === section.key);
    if (groupDishes.length === 0) continue;
    lines.push(`*${section.heading}*`);
    for (const dish of groupDishes) {
      lines.push(`• *${dish.name}* (${dish.weightLabel}) — *${getDishPriceLabel(dish)}*`);
      if (dish.priceNote) {
        lines.push(`  ${dish.priceNote}`);
      }
      if (dish.includes) {
        lines.push(`  _${dish.includes}_`);
      }
      if (dish.optionGroups && dish.optionGroups.length > 0) {
        for (const group of dish.optionGroups) {
          lines.push(`  ${group.label}: ${group.choices.join(', ')}`);
        }
      }
    }
    lines.push('');
  }

  lines.push('*PEDIDOS, ENTREGAS Y PAGOS*');
  lines.push(`• WhatsApp directo: ${serviceInfo.whatsappDisplay} (https://wa.me/${serviceInfo.whatsappNumber})`);
  lines.push(`• ${serviceInfo.deadlines.christmas}`);
  lines.push(`• ${serviceInfo.deadlines.newYear}`);
  lines.push(`• Recolección sin costo: ${serviceInfo.address}`);
  lines.push(`• Envío: ${serviceInfo.deliveryNote}`);
  for (const method of serviceInfo.paymentMethods) {
    lines.push(`• ${method}`);
  }

  return lines.join('\n').trim();
}

export function buildStandaloneMenuHtml(
  dishes: MenuDish[] = MENU_DISHES,
  priceRows: PriceSummaryRow[] = EXTRACTED_PRICE_ROWS,
  serviceInfo = SERVICE_INFO
): string {
  const categories: { key: MenuDish['category']; title: string }[] = [
    { key: 'entradas', title: 'Entradas, Ensaladas y Pastas' },
    { key: 'principales', title: 'Platos Principales' },
    { key: 'postres', title: 'Postres, Panadería y Bebidas' },
  ];

  const sectionsHtml = categories
    .map((cat) => {
      const groupDishes = dishes.filter((d) => d.category === cat.key);
      const cardsHtml = groupDishes
        .map((dish) => {
          const optionsHtml = dish.optionGroups
            ?.map(
              (g) =>
                `<p class="dish-meta"><strong>${escapeHtml(g.label)}:</strong> ${escapeHtml(
                  g.choices.join(', ')
                )}</p>`
            )
            .join('');

          return `<article class="dish-card">
  <div class="dish-top">
    <span class="dish-tag">${escapeHtml(dish.categoryLabel)} · ${escapeHtml(dish.weightLabel)}</span>
    <span class="dish-price">${escapeHtml(getDishPriceLabel(dish))}</span>
  </div>
  <h3>${escapeHtml(dish.name)}</h3>
  ${dish.priceNote ? `<p class="dish-note">${escapeHtml(dish.priceNote)}</p>` : ''}
  <p class="dish-desc">${escapeHtml(dish.description)}</p>
  ${dish.includes ? `<p class="dish-inc">${escapeHtml(dish.includes)}</p>` : ''}
  ${optionsHtml || ''}
</article>`;
        })
        .join('\n');

      return `<section class="menu-section">
  <h2>${escapeHtml(cat.title)}</h2>
  <div class="dish-grid">
    ${cardsHtml}
  </div>
</section>`;
    })
    .join('\n');

  const tableGroups: ('Platos fuertes y pastas' | 'Postres y panadería')[] = [
    'Platos fuertes y pastas',
    'Postres y panadería',
  ];

  const tableBodyHtml = tableGroups
    .map((groupName) => {
      const rows = priceRows
        .filter((r) => r.group === groupName)
        .map(
          (row) => `<tr>
  <td>${escapeHtml(row.dishName)}</td>
  <td>${escapeHtml(row.weight)}</td>
  <td class="num">${escapeHtml(row.priceText)}</td>
</tr>`
        )
        .join('\n');
      return `<tr class="group-row"><th colspan="3">${escapeHtml(groupName)}</th></tr>\n${rows}`;
    })
    .join('\n');

  const paymentsHtml = serviceInfo.paymentMethods
    .map((method) => `<li>${escapeHtml(method)}</li>`)
    .join('');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(serviceInfo.brandName)} — Menú Navideño y Año Nuevo</title>
  <style>
    :root {
      --emerald: #0E2A1F;
      --burgundy: #8B1E24;
      --gold: #C49A45;
      --ivory: #FAF7F0;
      --ink: #1C1917;
      --muted: #57534E;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px 18px 48px;
      background: #0B2219;
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      line-height: 1.5;
    }
    .toolbar {
      max-width: 980px;
      margin: 0 auto 18px;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    .btn-print {
      background: var(--burgundy);
      color: var(--ivory);
      border: 1px solid var(--gold);
      border-radius: 8px;
      padding: 10px 18px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .sheet {
      max-width: 980px;
      margin: 0 auto;
      background: var(--ivory);
      border: 2px solid var(--gold);
      border-radius: 18px;
      padding: 36px 32px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    }
    .header {
      text-align: center;
      border-bottom: 2px solid rgba(196, 154, 69, 0.45);
      padding-bottom: 22px;
      margin-bottom: 28px;
    }
    .eyebrow {
      margin: 0;
      font-size: 12px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--burgundy);
      font-weight: 700;
    }
    h1 {
      margin: 8px 0 6px;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 36px;
      color: var(--emerald);
      line-height: 1.15;
    }
    .subtitle {
      margin: 0;
      color: var(--muted);
      font-size: 15px;
    }
    .menu-section { margin-bottom: 30px; }
    .menu-section h2 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 24px;
      color: var(--emerald);
      border-bottom: 1px solid rgba(196, 154, 69, 0.4);
      padding-bottom: 6px;
      margin: 0 0 16px;
    }
    .dish-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 14px;
    }
    .dish-card {
      background: #FFFFFF;
      border: 1px solid rgba(196, 154, 69, 0.4);
      border-radius: 12px;
      padding: 14px 16px;
      break-inside: avoid;
    }
    .dish-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      font-size: 12px;
      margin-bottom: 6px;
    }
    .dish-tag { color: var(--muted); font-weight: 600; }
    .dish-price { color: var(--burgundy); font-weight: 700; font-size: 14px; white-space: nowrap; }
    .dish-card h3 {
      margin: 0 0 6px;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 20px;
      color: var(--ink);
    }
    .dish-note { margin: 0 0 6px; font-size: 12px; font-weight: 600; color: var(--emerald); }
    .dish-desc { margin: 0 0 6px; font-size: 13px; color: var(--muted); }
    .dish-inc { margin: 0 0 4px; font-size: 12px; font-weight: 600; color: var(--emerald); }
    .dish-meta { margin: 0; font-size: 12px; color: var(--muted); }
    .orders-box {
      margin-top: 28px;
      padding-top: 22px;
      border-top: 2px solid rgba(196, 154, 69, 0.45);
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 20px;
    }
    @media (max-width: 720px) {
      .orders-box { grid-template-columns: 1fr; }
      .sheet { padding: 22px 16px; }
    }
    table { width: 100%; border-collapse: collapse; font-size: 13px; background: #FFF; }
    th, td { padding: 8px 10px; border-bottom: 1px solid rgba(196, 154, 69, 0.25); text-align: left; }
    thead th { background: var(--emerald); color: var(--ivory); font-size: 12px; }
    .group-row th { background: #F1E9D6; color: var(--emerald); font-size: 12px; }
    .num { text-align: right; font-weight: 700; color: var(--burgundy); white-space: nowrap; }
    .logistics-card {
      background: #FFFFFF;
      border: 1px solid rgba(196, 154, 69, 0.4);
      border-radius: 12px;
      padding: 14px 16px;
      font-size: 13px;
    }
    .logistics-card h3 {
      margin: 0 0 8px;
      font-family: Georgia, "Times New Roman", serif;
      color: var(--emerald);
      font-size: 18px;
    }
    .logistics-card ul { margin: 6px 0 12px; padding-left: 18px; }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .toolbar { display: none; }
      .sheet { border: none; box-shadow: none; padding: 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" class="btn-print" onclick="window.print()">Imprimir / Guardar PDF</button>
  </div>
  <main class="sheet">
    <header class="header">
      <p class="eyebrow">${escapeHtml(serviceInfo.brandName)} · Toluca y Santa Cruz Atizapán</p>
      <h1>Menú Navideño y de Año Nuevo</h1>
      <p class="subtitle">${escapeHtml(serviceInfo.seasonTitle)}</p>
    </header>

    ${sectionsHtml}

    <section class="orders-box">
      <div>
        <h2 style="font-family: Georgia, serif; color: #0E2A1F; margin-top: 0;">Lista Oficial de Precios</h2>
        <table>
          <thead>
            <tr>
              <th>Platillo</th>
              <th>Peso / Presentación</th>
              <th style="text-align:right">Precio</th>
            </tr>
          </thead>
          <tbody>
            ${tableBodyHtml}
          </tbody>
        </table>
      </div>
      <div class="logistics-card">
        <h3>Reservas, Entregas y Pagos</h3>
        <p><strong>Pedidos por WhatsApp:</strong><br /><a href="https://wa.me/${escapeHtml(serviceInfo.whatsappNumber)}" target="_blank" rel="noopener noreferrer" style="color:#8B1E24;font-weight:700;">${escapeHtml(serviceInfo.whatsappDisplay)}</a></p>
        <p><strong>Ubicación (Recolección sin costo):</strong><br />${escapeHtml(serviceInfo.address)}</p>
        <p><strong>Envíos:</strong><br />${escapeHtml(serviceInfo.deliveryNote)}</p>
        <p><strong>Fechas límite:</strong></p>
        <ul>
          <li>${escapeHtml(serviceInfo.deadlines.christmas)}</li>
          <li>${escapeHtml(serviceInfo.deadlines.newYear)}</li>
        </ul>
        <p><strong>Formas de pago:</strong></p>
        <ul>${paymentsHtml}</ul>
      </div>
    </section>
  </main>
</body>
</html>`;
}
