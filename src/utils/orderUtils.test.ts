import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_DISHES, SERVICE_INFO } from '../data/menuData';
import {
  buildLineId,
  buildWhatsAppOrderUrl,
  calculateOrderTotals,
  filterDishesByCategory,
  formatMxn,
  formatOrderMessage,
  resolveDishUnitPrice,
  updateOrderItemQuantity,
  upsertOrderItem,
} from './orderUtils';

test('formatMxn formats Mexican pesos consistently', () => {
  assert.equal(formatMxn(2560), '$2,560 MXN');
  assert.equal(formatMxn(150), '$150 MXN');
});

test('upsertOrderItem merges identical dish+options and separates distinct options', () => {
  const pavo = MENU_DISHES.find((d) => d.id === 'pavo-horneado-tocino')!;
  let items = upsertOrderItem([], pavo, { 'Estilo de preparación': 'Con tocino' }, 1);
  items = upsertOrderItem(items, pavo, { 'Estilo de preparación': 'Con tocino' }, 1);
  items = upsertOrderItem(items, pavo, { 'Estilo de preparación': 'Enchilado' }, 1);

  assert.equal(items.length, 2);
  assert.equal(items[0].quantity, 2);
  assert.equal(items[1].quantity, 1);
});

test('resolveDishUnitPrice handles option-specific pricing for spaghetti and bread', () => {
  const espagueti = MENU_DISHES.find((d) => d.id === 'espagueti-rojo')!;
  assert.equal(resolveDishUnitPrice(espagueti, { Salsa: 'Rojo clásico de tomate' }), 250);
  assert.equal(resolveDishUnitPrice(espagueti, { Salsa: 'Boloñesa con carne molida' }), 270);

  const pan = MENU_DISHES.find((d) => d.id === 'pan-y-bebidas')!;
  assert.equal(resolveDishUnitPrice(pan, { Presentación: 'Pan chico / individual (1 pieza)' }), 12);
  assert.equal(resolveDishUnitPrice(pan, { Presentación: 'Pan grande / especialidad (1 pieza)' }), 20);
  assert.equal(resolveDishUnitPrice(pan, { Presentación: 'Ponche navideño tradicional (litro)' }), null);
});

test('updateOrderItemQuantity removes item when quantity reaches zero', () => {
  const lomo = MENU_DISHES.find((d) => d.id === 'lomo-adobado')!;
  const opts = { 'Opción de sabor': 'Morita' };
  const items = upsertOrderItem([], lomo, opts, 2);
  const lineId = buildLineId(lomo.id, opts);

  const reduced = updateOrderItemQuantity(items, lineId, 1);
  assert.equal(reduced[0].quantity, 1);

  const removed = updateOrderItemQuantity(reduced, lineId, 0);
  assert.equal(removed.length, 0);
});

test('calculateOrderTotals computes subtotal, deposit, and quote flag accurately', () => {
  const pavo = MENU_DISHES.find((d) => d.id === 'pavo-horneado-tocino')!;
  const manzana = MENU_DISHES.find((d) => d.id === 'ensalada-manzana')!;
  const cesar = MENU_DISHES.find((d) => d.id === 'ensalada-cesar')!;
  const pan = MENU_DISHES.find((d) => d.id === 'pan-y-bebidas')!;

  let items = upsertOrderItem([], pavo, { 'Estilo de preparación': 'Con tocino' }, 1);
  items = upsertOrderItem(items, manzana, { 'Toque especial': 'Receta clásica con nuez y pasas' }, 2);
  items = upsertOrderItem(items, cesar, { Presentación: 'Clásica con crutones y parmesano' }, 1);
  items = upsertOrderItem(items, pan, { Presentación: 'Ponche navideño tradicional (litro)' }, 1);

  const totals = calculateOrderTotals(items);
  assert.equal(totals.subtotalMxn, 3050);
  assert.equal(totals.depositMxn, 1525);
  assert.equal(totals.totalUnits, 5);
  assert.equal(totals.hasQuoteItems, true);
});

test('filterDishesByCategory returns matching dishes only', () => {
  const principales = filterDishesByCategory(MENU_DISHES, 'principales');
  assert.ok(principales.length >= 6);
  assert.ok(principales.every((d) => d.category === 'principales'));

  const all = filterDishesByCategory(MENU_DISHES, 'todos');
  assert.equal(all.length, MENU_DISHES.length);
});

test('formatOrderMessage includes customer, event, items, and Santa Cruz Atizapán pickup', () => {
  const lasana = MENU_DISHES.find((d) => d.id === 'lasana')!;
  const items = upsertOrderItem([], lasana, { Estilo: 'Boloñesa tradicional' }, 2);
  const text = formatOrderMessage({
    items,
    fulfillment: 'pickup',
    eventDate: 'navidad',
    customerName: 'Sofía Mendoza',
  });

  assert.match(text, /Banquetes Castillo/);
  assert.match(text, /Sofía Mendoza/);
  assert.match(text, /Cena de Navidad/);
  assert.match(text, /Santa Cruz Atizapán/);
  assert.match(text, /2x Lasaña Artesanal al Horno/);
  assert.match(text, /\$660 MXN/);
});

test('buildWhatsAppOrderUrl encodes order text to wa.me target number', () => {
  const url = buildWhatsAppOrderUrl(SERVICE_INFO.whatsappNumber, 'Hola Banquetes Castillo');
  assert.equal(
    url,
    'https://wa.me/5217221626229?text=Hola%20Banquetes%20Castillo'
  );
});

